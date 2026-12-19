import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LogParser } from '../logParser';
import { adoptCarriedOverSubagents } from '../carriedOverSubagents';
import { refreshSessionStatuses } from '../sessionStatusRefresh';
import { Session } from '../types';

/**
 * `/clear` with a background agent in flight: the agent goes on writing under the NEW session's
 * `subagents/` directory, and the new transcript has no launch line for it. Every value is synthetic.
 */
const OLD = '11111111-2222-4333-8444-555555555555';
const NEW = '66666666-7777-4888-9999-000000000000';
const AGENT = 'a1';
const LAUNCH = 'toolu_c1';
const MINUTE = 60 * 1000;

const ago = (ms: number): string => new Date(Date.now() - ms).toISOString();
const jsonLines = (lines: object[]): string => lines.map((l) => JSON.stringify(l)).join('\n') + '\n';
const userTurn = (content: string, ageMs: number) => ({
  type: 'user',
  timestamp: ago(ageMs),
  message: { role: 'user', content },
});

const taskNotice = (launchId: string, agentId: string, status: string) =>
  userTurn(
    `<task-notification>\n<task-id>${agentId}</task-id>\n<tool-use-id>${launchId}</tool-use-id>\n<status>${status}</status>\n</task-notification>`,
    0,
  );

let projects = '';
let projectDir = '';

beforeEach(() => {
  projects = fs.mkdtempSync(path.join(os.tmpdir(), 'carried-over-'));
  projectDir = path.join(projects, '-Users-dev-Projects-acme-app');
});

afterEach(() => {
  fs.rmSync(projects, { recursive: true, force: true });
});

/** Writes one agent's sidecar and transcript (last line `ageMs` old) under a session's directory. */
function writeAgent(sessionId: string, meta: object = {}, { ageMs = 5000, agentId = AGENT } = {}): void {
  const dir = path.join(projectDir, sessionId, 'subagents');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, `agent-${agentId}.meta.json`),
    JSON.stringify({ agentType: 'Explore', description: 'Sample task', toolUseId: LAUNCH, ...meta }),
  );
  const line = { type: 'assistant', isSidechain: true, timestamp: ago(ageMs) };
  fs.writeFileSync(path.join(dir, `agent-${agentId}.jsonl`), jsonLines([line]));
}

/** The new session's transcript, by default one turn old enough to fall outside the activity window. */
function newSession(lines: object[] = [userTurn('Sample text', 2 * MINUTE)]) {
  fs.mkdirSync(projectDir, { recursive: true });
  const file = path.join(projectDir, `${NEW}.jsonl`);
  fs.writeFileSync(file, jsonLines(lines));
  const parser = new LogParser(projects);
  const parse = (): Session => parser.parse(file, 'claude-code');
  const append = (...more: object[]): void => {
    fs.appendFileSync(file, jsonLines(more));
  };
  return { session: parse(), parse, append, file };
}

function adopted(): Session {
  const { session } = newSession();
  adoptCarriedOverSubagents(session);
  return session;
}

describe('adopting an agent `/clear` moved into a new session', () => {
  it('lists it as working while it keeps writing', () => {
    writeAgent(OLD);
    writeAgent(NEW, { name: 'sample-agent', model: 'sample-model' });

    expect(adopted().subagents).toEqual([
      {
        id: LAUNCH,
        agentId: AGENT,
        name: 'sample-agent',
        task: 'Sample task',
        model: 'sample-model',
        status: 'working',
        isBackground: true,
        carriedOver: true,
      },
    ]);
  });

  it.each([{ finished: true }, { stoppedByUser: true }])('is stopped once its sidecar says %o', (flag) => {
    writeAgent(OLD);
    writeAgent(NEW, flag);

    expect(adopted().subagents.map((s) => s.status)).toEqual(['stopped']);
  });

  it('is stopped when its newest line is older than the ceiling, however fresh the file', () => {
    writeAgent(OLD);
    writeAgent(NEW, {}, { ageMs: 40 * MINUTE });

    expect(adopted().subagents.map((s) => s.status)).toEqual(['stopped']);
  });

  it('is not duplicated by a second call', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    const session = adopted();

    adoptCarriedOverSubagents(session);

    expect(session.subagents).toHaveLength(1);
  });

  it('is not listed twice when this transcript launched it', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    const launch = { type: 'tool_use', id: LAUNCH, name: 'Agent', input: { description: 'Sample task' } };
    const { session } = newSession([
      { type: 'assistant', timestamp: ago(MINUTE), message: { role: 'assistant', content: [launch] } },
    ]);

    adoptCarriedOverSubagents(session);

    expect(session.subagents.map((s) => [s.id, s.carriedOver])).toEqual([[LAUNCH, undefined]]);
  });

  it('leaves alone a sidecar no other session holds a transcript of', () => {
    writeAgent(NEW);

    expect(adopted().subagents).toEqual([]);
  });

  it('leaves alone a copied sidecar until the agent writes a transcript beside it', () => {
    writeAgent(OLD);
    writeAgent(NEW, { finished: true });
    const transcript = path.join(projectDir, NEW, 'subagents', `agent-${AGENT}.jsonl`);
    fs.rmSync(transcript); // Claude Code also copies the sidecar of an agent that already finished
    const session = adopted();
    expect(session.subagents).toEqual([]);

    fs.writeFileSync(transcript, jsonLines([{ type: 'assistant', timestamp: ago(0) }]));
    adoptCarriedOverSubagents(session);
    expect(session.subagents).toHaveLength(1);
  });

  it.each([
    ['a nested agent', { parentAgentId: 'a0' }],
    ['a sidecar with no launch id', { toolUseId: undefined }],
  ])('leaves alone %s', (_label, meta) => {
    writeAgent(OLD, meta);
    writeAgent(NEW, meta);

    expect(adopted().subagents).toEqual([]);
  });

  it('looks at a long-idle session once: a cold start lists the agent, later ticks skip the disk', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    const [listed, empty] = [newSession().session, newSession().session];
    listed.lastInteractionTime = empty.lastInteractionTime = Date.now() - 25 * 60 * MINUTE;

    adoptCarriedOverSubagents(listed);
    expect(listed.subagents).toHaveLength(1);

    fs.rmSync(path.join(projectDir, OLD), { recursive: true });
    fs.rmSync(path.join(projectDir, NEW), { recursive: true });
    adoptCarriedOverSubagents(empty); // first look: nothing left to find
    writeAgent(OLD, {}, { agentId: 'a3' });
    writeAgent(NEW, {}, { agentId: 'a3' });
    adoptCarriedOverSubagents(empty);
    expect(empty.subagents).toEqual([]);
  });

  it('is a no-op for Antigravity', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    const { session } = newSession();
    session.type = 'antigravity';
    session.subagents = []; // the parse above read it as Claude Code, and adopted

    adoptCarriedOverSubagents(session);

    expect(session.subagents).toEqual([]);
  });
});

describe('a carried-over agent on the refresh tick', () => {
  it('is listed before the status is computed, in a session with no launch of its own', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    const reply = { role: 'assistant', content: [{ type: 'text', text: 'Sample text' }] };
    const { session } = newSession([{ type: 'assistant', timestamp: ago(2 * MINUTE), message: reply }]);
    session.lastInteractionTime = Date.now() - 2 * MINUTE; // quiet: only the agent can say 'working'

    refreshSessionStatuses([session]);

    expect(session.status).toBe('working');
  });

  it('is stopped, with its own agents, when the session has shut down', () => {
    writeAgent(OLD);
    writeAgent(NEW);
    writeAgent(NEW, { parentAgentId: AGENT, toolUseId: 'toolu_c2' }, { agentId: 'a2' });
    const { session } = newSession([userTurn('Sample text', 2 * MINUTE), { type: 'cost-state' }]);

    refreshSessionStatuses([session]);

    expect(session.status).toBe('stopped');
    expect(session.subagents[0].status).toBe('stopped');
    expect(session.subagents[0].children?.map((c) => c.status)).toEqual(['stopped']);
  });

  it('stays stopped after its completion notice, then works again on a SendMessage resume', () => {
    writeAgent(OLD);
    writeAgent(NEW); // no end flag to lean on, and a line young enough to read as running
    const { session, parse, append } = newSession();
    refreshSessionStatuses([session]);
    expect(session.subagents.map((s) => s.status)).toEqual(['working']);

    append(
      userTurn(
        `<task-notification>\n<tool-use-id>${LAUNCH}</tool-use-id>\n<task-id>${AGENT}</task-id>\n</task-notification>`,
        0,
      ),
    );
    refreshSessionStatuses([parse()]);
    refreshSessionStatuses([parse()]);
    expect(session.subagents.map((s) => s.status)).toEqual(['stopped']);

    const send = { type: 'tool_use', id: 'toolu_c3', name: 'SendMessage', input: { to: AGENT, message: 'x' } };
    append({ type: 'assistant', timestamp: ago(0), message: { role: 'assistant', content: [send] } });
    refreshSessionStatuses([parse()]);
    expect(session.subagents.map((s) => [s.id, s.status])).toEqual([['toolu_c3', 'working']]);
  });

  it('stays working when it outlives the shutdown snapshot', () => {
    writeAgent(OLD);
    writeAgent(NEW); // its last line is seconds old
    const { session, file } = newSession([userTurn('Sample text', 10 * MINUTE), { type: 'cost-state' }]);
    const snapshot = new Date(Date.now() - 5 * MINUTE);
    fs.utimesSync(file, snapshot, snapshot); // the re-wake check dates the snapshot by this

    refreshSessionStatuses([session]);
    refreshSessionStatuses([session]);

    expect(session.subagents.map((s) => [s.status, s.endedWithSession])).toEqual([['working', false]]);
  });

  it.each([
    ['still running', {}],
    ['finished', { finished: true }],
  ])('lets a SendMessage by name reach the newer agent launched here (carried-over one %s)', (_label, flag) => {
    writeAgent(OLD, { name: 'reviewer' });
    writeAgent(NEW, { name: 'reviewer', ...flag });
    const { session, parse, append } = newSession();
    const tick = (): void => {
      refreshSessionStatuses([parse()]);
    };
    tick();
    const launch = { type: 'tool_use', id: 'toolu_c2', name: 'Agent', input: { name: 'reviewer' } };
    const ack = { type: 'tool_result', tool_use_id: 'toolu_c2', content: 'x' };
    append(
      { type: 'assistant', timestamp: ago(0), message: { role: 'assistant', content: [launch] } },
      {
        type: 'user',
        timestamp: ago(0),
        message: { role: 'user', content: [ack] },
        toolUseResult: { status: 'async_launched', agentId: 'a2' },
      },
      taskNotice('toolu_c2', 'a2', 'completed'),
    );
    tick();
    const send = { type: 'tool_use', id: 'toolu_c3', name: 'SendMessage', input: { to: 'reviewer', message: 'x' } };
    append({ type: 'assistant', timestamp: ago(0), message: { role: 'assistant', content: [send] } });
    tick();

    expect(session.subagents.map((s) => [s.id, s.agentId])).toEqual([
      [LAUNCH, AGENT],
      ['toolu_c3', 'a2'],
    ]);
  });
});

describe('a cold start on a session with a carried-over agent', () => {
  const statuses = (session: Session) => session.subagents.map((s) => s.status);

  it.each([
    ['a `killed` notice', () => [taskNotice(LAUNCH, AGENT, 'killed')]],
    ['agents_killed', () => [{ type: 'system', subtype: 'agents_killed', timestamp: ago(0) }]],
    ['a shutdown and a resumed turn', () => [{ type: 'cost-state' }, userTurn('Sample text again', 0)]],
  ])('reads %s as a live replay does', (_label, events) => {
    writeAgent(OLD);
    writeAgent(NEW); // no end flag, and a line young enough to read as running
    const live = newSession();
    refreshSessionStatuses([live.session]);
    expect(statuses(live.session)).toEqual(['working']);
    live.append(...events());
    refreshSessionStatuses([live.parse()]);

    const cold = newSession([userTurn('Sample text', 2 * MINUTE), ...events()]);
    refreshSessionStatuses([cold.session]);

    expect(statuses(live.session)).toEqual(['stopped']);
    expect(statuses(cold.session)).toEqual(['stopped']);
  });

  const send = { type: 'tool_use', id: 'toolu_c3', name: 'SendMessage', input: { to: AGENT, message: 'x' } };

  it.each([
    ['a `killed` notice', 5000, () => [taskNotice(LAUNCH, AGENT, 'killed')]],
    [
      'a mid-run SendMessage once it went quiet',
      40 * MINUTE,
      () => [{ type: 'assistant', timestamp: ago(0), message: { role: 'assistant', content: [send] } }],
    ],
  ])('reads %s the same when the agent writes its first line along with it', (_label, ageMs, events) => {
    writeAgent(OLD);
    writeAgent(NEW, {}, { ageMs });
    const transcript = path.join(projectDir, NEW, 'subagents', `agent-${AGENT}.jsonl`);
    const firstWrite = fs.readFileSync(transcript);
    fs.rmSync(transcript); // busy in a tool call since `/clear`: nothing written here yet
    const live = newSession();
    refreshSessionStatuses([live.session]);
    expect(live.session.subagents).toEqual([]);

    fs.writeFileSync(transcript, firstWrite);
    live.append(...events());
    refreshSessionStatuses([live.parse()]);

    const cold = newSession([userTurn('Sample text', 2 * MINUTE), ...events()]);
    refreshSessionStatuses([cold.session]);

    for (const { session } of [live, cold]) {
      expect(session.subagents.map((s) => [s.id, s.status])).toEqual([[LAUNCH, 'stopped']]);
    }
  });

  it('does not take a mid-run SendMessage for a resume of an agent that went quiet since', () => {
    writeAgent(OLD);
    writeAgent(NEW, {}, { ageMs: 40 * MINUTE }); // no end flag: a killed agent gets none
    const { session } = newSession([
      userTurn('Sample text', 50 * MINUTE),
      { type: 'assistant', timestamp: ago(45 * MINUTE), message: { role: 'assistant', content: [send] } },
    ]);

    refreshSessionStatuses([session]);

    expect(session.subagents.map((s) => [s.id, s.status])).toEqual([[LAUNCH, 'stopped']]);
  });
});
