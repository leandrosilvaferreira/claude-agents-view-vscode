// Regression: a subagent that keeps writing after its session's shutdown snapshot (`cost-state`)
// used to stay 'stopped' for good. Every value is synthetic.
import { describe, it, expect, vi, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LogParser } from '../logParser';
import { refreshSessionStatuses } from '../sessionStatusRefresh';

const SID = '11111111-2222-4333-8444-555555555555';
const MARK = Date.parse('2026-01-15T10:00:00.000Z'); // the instant the snapshot is written
const at = (deltaSec: number): string => new Date(MARK + deltaSec * 1000).toISOString();

const PARENT = [
  {
    type: 'assistant',
    timestamp: at(-600),
    message: {
      role: 'assistant',
      content: [
        {
          type: 'tool_use',
          id: 'toolu_r1',
          name: 'Agent',
          input: { description: 'Sample task', run_in_background: true },
        },
      ],
    },
  },
  {
    type: 'user',
    timestamp: at(-599),
    message: {
      role: 'user',
      content: [{ type: 'tool_result', tool_use_id: 'toolu_r1', content: 'x' }],
    },
    toolUseResult: { status: 'async_launched', agentId: 'a1' },
  },
  { type: 'system', subtype: 'stop_hook_summary', timestamp: at(-500) },
  {
    type: 'cost-state',
    sessionId: SID,
    startTime: MARK - 700_000,
    totalDuration: 700_000,
  },
];
const agentLine = (deltaSec: number) => ({
  type: 'assistant',
  isSidechain: true,
  timestamp: at(deltaSec),
  message: { role: 'assistant', content: [{ type: 'text', text: 'x' }] },
});
const json = (lines: object[]) => lines.map((l) => JSON.stringify(l)).join('\n') + '\n';

let tmp = '';
afterEach(() => {
  vi.useRealTimers();
  fs.rmSync(tmp, { recursive: true, force: true });
});

function setup() {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bug2-'));
  const dir = path.join(tmp, '-Users-dev-Projects-acme-app');
  const subagents = path.join(dir, SID, 'subagents');
  fs.mkdirSync(subagents, { recursive: true });
  const parent = path.join(dir, `${SID}.jsonl`);
  const agent = path.join(subagents, 'agent-a1.jsonl');
  fs.writeFileSync(
    path.join(subagents, 'agent-a1.meta.json'),
    JSON.stringify({ description: 'Sample task', toolUseId: 'toolu_r1' }),
  );
  const stamp = (file: string, deltaSec: number) => {
    fs.utimesSync(file, (MARK + deltaSec * 1000) / 1000, (MARK + deltaSec * 1000) / 1000);
  };
  const write = (file: string, text: string, mtimeSec: number) => {
    fs.appendFileSync(file, text);
    stamp(file, mtimeSec);
  };
  write(parent, json(PARENT), 0);
  write(agent, json([agentLine(-10)]), -10);
  return { parser: new LogParser(tmp), parent, agent, write, stamp };
}

function tick(parser: LogParser, parent: string, nowSec: number) {
  vi.useFakeTimers();
  vi.setSystemTime(MARK + nowSec * 1000);
  const session = parser.parse(parent, 'claude-code');
  refreshSessionStatuses([session]);
  return { row: session.status, sub: session.subagents[0] };
}

describe('a subagent that keeps writing after the shutdown snapshot', () => {
  it('is stopped at the snapshot, then working again once it writes a later line (live replay)', () => {
    const { parser, parent, agent, write } = setup();
    expect(tick(parser, parent, 1)).toMatchObject({
      row: 'stopped',
      sub: { status: 'stopped' },
    });

    write(agent, json([agentLine(130)]), 130);
    expect(tick(parser, parent, 131)).toMatchObject({
      row: 'working',
      sub: { status: 'working' },
    });
  });

  it('cold parse agrees with the live replay', () => {
    const { parser, parent, agent, write } = setup();
    write(agent, json([agentLine(130)]), 130);
    expect(tick(parser, parent, 131)).toMatchObject({
      row: 'working',
      sub: { status: 'working' },
    });
  });

  it('stays stopped for a dead process (last write within the 30 s slack)', () => {
    const { parser, parent, agent, write } = setup();
    write(agent, json([agentLine(3.3)]), 3.3);
    expect(tick(parser, parent, 45)).toMatchObject({
      row: 'stopped',
      sub: { status: 'stopped' },
    });
  });

  it('stays stopped when only the mtime moves (Claude Code bumps it without appending)', () => {
    const { parser, parent, agent, stamp } = setup();
    stamp(agent, 3600);
    expect(tick(parser, parent, 3601)).toMatchObject({
      row: 'stopped',
      sub: { status: 'stopped' },
    });
  });

  it('finds the newest stamp behind a large timestamp-less api-request-blob', () => {
    const { parser, parent, agent, write } = setup();
    write(agent, json([agentLine(130), { type: 'api-request-blob', blob: 'x'.repeat(300_000) }]), 131);
    expect(tick(parser, parent, 132).sub.status).toBe('working');
  });

  it('is stopped again by its completion notice in the same file', () => {
    const { parser, parent, agent, write } = setup();
    write(agent, json([agentLine(130)]), 130);
    expect(tick(parser, parent, 131).sub.status).toBe('working');
    write(
      parent,
      json([
        {
          type: 'user',
          timestamp: at(140),
          message: {
            role: 'user',
            content: '<task-notification>\n<tool-use-id>toolu_r1</tool-use-id>\n</task-notification>',
          },
        },
      ]),
      140,
    );
    expect(tick(parser, parent, 141).sub.status).toBe('stopped');
  });
});
