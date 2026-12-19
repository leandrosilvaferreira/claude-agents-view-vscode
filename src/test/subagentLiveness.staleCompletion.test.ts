// Synthetic but shape-faithful reproduction of the queued-notification bug (all ids and text are invented).
import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LogParser } from '../logParser';
import { detectCompletions } from '../subagentCompletion';
import { SubAgent } from '../types';

const AGENT = 'a0000000000000001';
const LAUNCH = 'toolu_0000launch';
const SEND = 'toolu_0000send';

const at = (hms: string) => `2026-01-01T${hms}Z`;
const block = (toolUseId: string, summary: string) =>
  `<task-notification>\n<task-id>${AGENT}</task-id>\n<tool-use-id>${toolUseId}</tool-use-id>\n<status>completed</status>\n<summary>${summary}</summary>\n</task-notification>`;
const FIRST = block(LAUNCH, 'Agent "alpha" completed');
const SECOND = block(SEND, 'Agent "alpha" completed again');

const launch = (hms: string) => ({
  type: 'assistant',
  timestamp: at(hms),
  message: {
    role: 'assistant',
    content: [
      {
        type: 'tool_use',
        id: LAUNCH,
        name: 'Agent',
        input: { name: 'alpha', description: 'task', model: 'haiku' },
      },
    ],
  },
});
const launchAck = (hms: string) => ({
  type: 'user',
  timestamp: at(hms),
  message: {
    role: 'user',
    content: [{ type: 'tool_result', tool_use_id: LAUNCH, content: 'ok' }],
  },
  toolUseResult: { status: 'async_launched', isAsync: true, agentId: AGENT },
});
const send = (hms: string) => ({
  type: 'assistant',
  timestamp: at(hms),
  message: {
    role: 'assistant',
    content: [
      {
        type: 'tool_use',
        id: SEND,
        name: 'SendMessage',
        input: { to: AGENT, message: 'continue' },
      },
    ],
  },
});
const sendAck = (hms: string) => ({
  type: 'user',
  timestamp: at(hms),
  message: {
    role: 'user',
    content: [{ type: 'tool_result', tool_use_id: SEND, content: 'ok' }],
  },
  toolUseResult: {
    success: true,
    message: 'resumed',
    resumedAgentId: AGENT,
    pin: { id: AGENT },
  },
});
const enqueue = (hms: string, content: string) => ({
  type: 'queue-operation',
  operation: 'enqueue',
  timestamp: at(hms),
  content,
});
const remove = (hms: string, content: string) => ({
  type: 'queue-operation',
  operation: 'remove',
  timestamp: at(hms),
  content,
  reason: 'absorbed_mid_turn',
});
// The attachment keeps the ORIGINAL enqueue time, both on the line and inside `attachment`.
const attachment = (hms: string, prompt: string) => ({
  type: 'attachment',
  timestamp: at(hms),
  attachment: {
    type: 'queued_command',
    commandMode: 'task-notification',
    prompt,
    timestamp: at(hms),
  },
});
// A notice can also be delivered later as a user turn: `timestamp` is then the DELIVERY time and
// `sentAtMs` (newer CLIs only) the time it was sent.
const delivered = (hms: string, content: string, sentAt?: string) => ({
  type: 'user',
  timestamp: at(hms),
  origin: { kind: 'task-notification' },
  ...(sentAt && { sentAtMs: Date.parse(at(sentAt)) }),
  message: { role: 'user', content },
});

function withTranscript<T>(run: (file: string, parser: LogParser) => T): T {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'stale-completion-'));
  const file = path.join(root, '-Users-dev-project', '00000000-0000-0000-0000-000000000001.jsonl');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, '');
  try {
    return run(file, new LogParser(root));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

/** Cold parse of all lines, and a live replay (one append + parse per line). Both must agree. */
function parseBothWays(lines: object[]) {
  const cold = withTranscript((file, parser) => {
    fs.writeFileSync(file, lines.map((l) => JSON.stringify(l) + '\n').join(''));
    return parser.parse(file, 'claude-code').subagents[0];
  });
  const live = withTranscript((file, parser) => {
    let sub;
    for (const l of lines) {
      fs.appendFileSync(file, JSON.stringify(l) + '\n');
      sub = parser.parse(file, 'claude-code').subagents[0];
    }
    return sub;
  });
  return [cold, live];
}

const UNTIL_RESUME = [
  launch('10:00:00.000'),
  launchAck('10:00:00.100'),
  enqueue('10:01:00.000', FIRST),
  send('10:01:05.000'),
  sendAck('10:01:05.050'),
];

describe('queued completion notice after a resume', () => {
  it('does not re-stop the resumed agent with the replayed attachment or the later remove', () => {
    for (const sub of parseBothWays([
      ...UNTIL_RESUME,
      attachment('10:01:00.000', FIRST),
      remove('10:01:05.300', FIRST),
    ])) {
      expect(sub?.status).toBe('working');
      expect(sub?.stoppedAt).toBeUndefined();
    }
  });

  it('does not let a remove with no attachment re-stop it either', () => {
    for (const sub of parseBothWays([...UNTIL_RESUME, remove('10:01:05.300', FIRST)])) {
      expect(sub?.status).toBe('working');
    }
  });

  it('still stops on the resumed run own completion, and a re-appended old line cannot move stoppedAt back', () => {
    const lines = [
      ...UNTIL_RESUME,
      attachment('10:01:00.000', FIRST),
      enqueue('10:02:00.000', SECOND),
      attachment('10:01:00.000', FIRST),
    ];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.status).toBe('stopped');
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:02:00.000')));
    }
  });

  it('keeps it stopped when the resumed run completion is appended before the SendMessage line', () => {
    const lines = [
      launch('10:00:00.000'),
      launchAck('10:00:00.100'),
      enqueue('10:01:00.000', FIRST),
      enqueue('10:01:11.000', SECOND), // the resumed run finished before the assistant line was flushed
      send('10:01:05.000'),
      sendAck('10:01:05.040'),
      remove('10:01:15.000', SECOND), // no attachment: nothing else will ever stop it
    ];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.status).toBe('stopped');
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:01:11.000')));
    }
  });

  it('keeps remove as the fallback for a quick agent whose launch line was appended after its completion', () => {
    const lines = [
      enqueue('10:00:03.000', FIRST),
      launch('10:00:00.000'),
      launchAck('10:00:00.100'),
      remove('10:00:04.000', FIRST),
    ];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.status).toBe('stopped');
    }
  });

  it('does not let a late remove restamp a stopped agent', () => {
    const lines = [
      launch('10:00:00.000'),
      launchAck('10:00:00.100'),
      enqueue('10:01:00.000', FIRST),
      remove('10:10:00.000', FIRST),
    ];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:01:00.000')));
    }
  });

  it('does not let a late remove stop an agent that was rewoken after its completion', () => {
    // subagentRewake.ts flips it back to 'working' and keeps stoppedAt.
    const rewoken: SubAgent = {
      id: LAUNCH,
      agentId: AGENT,
      name: 'alpha',
      task: 'task',
      status: 'working',
      stoppedAt: Date.parse(at('10:01:00.000')),
    };
    detectCompletions(remove('10:10:00.000', FIRST), new Map([[LAUNCH, rewoken]]));
    expect(rewoken.status).toBe('working');
  });

  it('never moves stoppedAt back for an agent that was not resumed (re-appended old line)', () => {
    const later = `<task-notification>\n<task-id>${AGENT}</task-id>\n<status>completed</status>\n<summary>again</summary>\n</task-notification>`;
    const lines = [
      launch('10:00:00.000'),
      launchAck('10:00:00.100'),
      enqueue('10:01:00.000', FIRST),
      enqueue('10:05:00.000', later),
      attachment('10:01:00.000', FIRST),
    ];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:05:00.000')));
    }
  });

  it('ignores an old notice delivered as a user turn after the resume (its send time is older)', () => {
    for (const sub of parseBothWays([...UNTIL_RESUME, delivered('10:03:00.000', FIRST, '10:01:00.000')])) {
      expect(sub?.status).toBe('working');
      expect(sub?.stoppedAt).toBeUndefined();
    }
  });

  it('still stops on the resumed run own notice delivered as a user turn, stamped with its send time', () => {
    for (const sub of parseBothWays([...UNTIL_RESUME, delivered('10:03:00.000', SECOND, '10:02:00.000')])) {
      expect(sub?.status).toBe('stopped');
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:02:00.000')));
    }
  });

  it('uses the line time for a user-turn notice without sentAtMs (older CLI)', () => {
    const lines = [launch('10:00:00.000'), launchAck('10:00:00.100'), delivered('10:03:00.000', FIRST)];
    for (const sub of parseBothWays(lines)) {
      expect(sub?.stoppedAt).toBe(Date.parse(at('10:03:00.000')));
    }
  });
});
