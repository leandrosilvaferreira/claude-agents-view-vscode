import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LogParser } from '../logParser';
import { adoptRunningSkillForks } from '../carriedOverSubagents';
import { refreshSessionStatuses } from '../sessionStatusRefresh';
import { IDLE_CEILING } from '../sessionActivity';
import { Session } from '../types';

/**
 * A forked skill the model starts through the `Skill` tool and runs synchronously: while it runs the
 * transcript holds only the unanswered tool_use, and the agent's sidecar under `subagents/` names that
 * call. Every value is synthetic.
 */
const SESSION = '77777777-8888-4999-aaaa-bbbbbbbbbbbb';
const CALL = 'toolu_sampleSkill01';
const AGENT = 'a5ample01';
const CHILD = 'a5child01';
const MINUTE = 60 * 1000;

const ago = (ms: number): string => new Date(Date.now() - ms).toISOString();

function turn(type: 'user' | 'assistant', content: unknown, extra: object = {}) {
  return { type, timestamp: ago(0), message: { role: type, content }, ...extra };
}

const prompt = () => turn('user', 'Sample request');
const skillCall = () =>
  turn('assistant', [{ type: 'tool_use', id: CALL, name: 'Skill', input: { skill: 'sample-skill' } }]);
const answer = (extra: object = {}) =>
  turn('user', [{ type: 'tool_result', tool_use_id: CALL, content: 'Sample result' }], extra);
const forkedResult = () =>
  answer({ toolUseResult: { success: true, commandName: 'sample-skill', status: 'forked', agentId: AGENT } });

const running = {
  id: CALL,
  agentId: AGENT,
  name: 'sample-skill',
  task: '/sample-skill',
  model: 'sample-model',
  status: 'working',
};

let projects = '';
let file = '';

beforeEach(() => {
  projects = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-fork-'));
  const dir = path.join(projects, '-Users-dev-sample-app');
  fs.mkdirSync(dir, { recursive: true });
  file = path.join(dir, `${SESSION}.jsonl`);
});

afterEach(() => {
  vi.useRealTimers();
  fs.rmSync(projects, { recursive: true, force: true });
});

/** The agent's sidecar and transcript, as written at launch. */
function writeAgent(meta: object = { toolUseId: CALL }, agent = AGENT): void {
  const dir = path.join(path.dirname(file), SESSION, 'subagents');
  fs.mkdirSync(dir, { recursive: true });
  const sidecar = { agentType: 'general-purpose', model: 'sample-model', ...meta };
  fs.writeFileSync(path.join(dir, `agent-${agent}.meta.json`), JSON.stringify(sidecar));
  const line = { type: 'assistant', isSidechain: true, timestamp: ago(0) };
  fs.writeFileSync(path.join(dir, `agent-${agent}.jsonl`), JSON.stringify(line) + '\n');
}

function write(...lines: object[]): void {
  fs.appendFileSync(file, lines.map((line) => JSON.stringify(line) + '\n').join(''));
}

/** One parse and one refresh; a fresh parser is a cold start. */
function scan(parser = new LogParser(projects)): Session {
  const session = parser.parse(file, 'claude-code');
  refreshSessionStatuses([session]);
  return session;
}

const statuses = (session: Session): string[] => session.subagents.map((sub) => sub.status);

describe('forked skill started through the Skill tool, while it runs', () => {
  it('is listed from its sidecar on a cold start in the middle of the run', () => {
    writeAgent();
    write(prompt(), skillCall());

    const session = scan();

    expect(session.subagents).toEqual([running]);
    expect(session.status).toBe('working');
  });

  it.each([
    ['a Skill call with no agent on disk (an inline skill)', null],
    ['a sidecar without toolUseId (headless run)', {}],
    ['a sidecar naming another call', { toolUseId: 'toolu_sampleOther' }],
    ['the sidecar of a nested agent', { toolUseId: CALL, parentAgentId: 'a0parent' }],
  ])('lists nothing for %s', (_case, meta) => {
    if (meta) writeAgent(meta);
    write(prompt(), skillCall());

    expect(scan().subagents).toEqual([]);
  });

  it('completes the same row when the result lands', () => {
    writeAgent();
    write(prompt(), skillCall());
    const parser = new LogParser(projects);
    scan(parser);
    const result = forkedResult();

    write(result);

    const stoppedAt = Date.parse(result.timestamp);
    expect(scan(parser).subagents).toEqual([{ ...running, status: 'stopped', stoppedAt, isBackground: false }]);
  });

  it('agrees with a cold parse when replayed one line at a time', () => {
    writeAgent();
    const parser = new LogParser(projects);

    const seen = [prompt(), skillCall(), forkedResult()].map((line) => {
      write(line);
      return statuses(scan(parser));
    });

    expect(seen).toEqual([[], ['working'], ['stopped']]);
    expect(scan(parser).subagents).toEqual(scan().subagents);
  });

  it('is stopped, never working again, when the call is answered without a fork result (interrupted)', () => {
    writeAgent();
    write(prompt(), skillCall());
    const parser = new LogParser(projects);
    scan(parser);

    write(answer({ toolUseResult: 'Sample error' }));

    expect(statuses(scan(parser))).toEqual(['stopped']);
    expect(statuses(scan())).toEqual([]);
  });

  it('does not stay working when a killed parent left the call unanswered', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    writeAgent();
    write(prompt(), skillCall());
    const parser = new LogParser(projects);
    expect(statuses(scan(parser))).toEqual(['working']);

    vi.setSystemTime(Date.now() + IDLE_CEILING + MINUTE);

    expect(statuses(scan(parser))).toEqual(['stopped']);
    expect(statuses(scan())).toEqual(['stopped']);
  });

  it('is not working once its sidecar says it ended', () => {
    writeAgent({ toolUseId: CALL, stoppedByUser: true });
    write(prompt(), skillCall());

    expect(statuses(scan())).toEqual(['stopped']);
  });

  it("forgets the open call at the session's shutdown snapshot, not at a sidechain's", () => {
    writeAgent();
    write(prompt(), skillCall(), { type: 'cost-state', isSidechain: true });
    expect(statuses(scan())).toEqual(['working']);

    write({ type: 'cost-state' });

    expect(statuses(scan())).toEqual([]);
  });

  it('never shows a dead fork running again once the session is resumed', () => {
    writeAgent();
    write(prompt(), skillCall());
    const parser = new LogParser(projects);
    scan(parser);

    write({ type: 'cost-state' }, turn('user', 'Sample follow-up'), turn('assistant', 'Sample reply'));

    expect(statuses(scan(parser))).toEqual(['stopped']);
    expect(statuses(scan())).toEqual([]);
  });

  it('attaches a grandchild of a running fork on the same refresh', () => {
    writeAgent();
    writeAgent({ parentAgentId: AGENT }, CHILD);
    write(prompt(), skillCall());

    const [fork] = scan().subagents;

    expect(fork.children?.map((child) => [child.agentId, child.status])).toEqual([[CHILD, 'working']]);
  });

  it('keeps the launches of a line that also holds a null block', () => {
    const launch = { type: 'tool_use', id: 'toolu_sampleAgent', name: 'Agent', input: { description: 'Sample task' } };
    write(prompt(), turn('assistant', [launch, null]));

    expect(scan().subagents.map((sub) => sub.id)).toEqual(['toolu_sampleAgent']);
  });

  it('adds no second row when a resumed fork has its Skill call re-appended', () => {
    writeAgent();
    write(prompt(), skillCall(), forkedResult());
    const parser = new LogParser(projects);
    scan(parser);
    const send = { type: 'tool_use', id: 'toolu_sampleSend', name: 'SendMessage', input: { to: AGENT } };
    const ack = turn('user', [{ type: 'tool_result', tool_use_id: send.id, content: 'Sample text' }], {
      toolUseResult: { success: true, resumedAgentId: AGENT },
    });

    write(turn('assistant', [send]), ack, skillCall());

    const session = scan(parser);
    expect(session.subagents).toHaveLength(1);
    expect(session.unansweredSkillCalls).toEqual(new Map());
  });

  it.each(['antigravity', 'codex'] as const)('is a no-op for a %s session', (type) => {
    writeAgent();
    write(prompt(), skillCall());
    const session = new LogParser(projects).parse(file, 'claude-code');

    const other: Session = { ...session, type };

    adoptRunningSkillForks(other);

    expect(other.subagents).toEqual([]);
    expect(new LogParser(projects).parse(file, 'antigravity').unansweredSkillCalls).toBeUndefined();
  });
});
