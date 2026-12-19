import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LogParser } from '../logParser';
import { Session } from '../types';

type Entry = Record<string, unknown>;

/**
 * Ten bookkeeping entry kinds added after Claude Code 2.1.306, each taken from the first line of its bucket in the
 * sanitized schema corpus (fixtures/schema-corpus): `api-request-route`, `call-started`, `data-flow-incomplete`,
 * `data-flow-records`, `denial-counts`, `derived-from`, `repl-mode`, `session-owner`, `tools-used` and
 * `system:subagent_file_changes`.
 *
 * They must leave the parsed Session exactly as it was without them, and they do because no reader looks at a
 * top-level key they carry (READER_KEYS pins that, kind by kind):
 * - turnSignals.ts gates the turn signals on `message`. Its `lastEntryIsApiError` latch is set by `system:api_error`
 *   and its `shutdownRecorded` latch by `cost-state`; both are cleared only by a line that has a `message`.
 * - Every other reader keys on specific top-level fields or entry types: `tool_use_id`, `tool_call_id` and
 *   `toolUseResult` (subagentCompletion.ts, subagentLaunchAck.ts), a top-level `content` and `attachment.prompt` (the
 *   notification text, subagentCompletion.ts), `tool_calls` and a top-level `name` on a `type: 'tool_use'` entry
 *   (subagentDetector.ts), `system:agents_killed` and `cost-state` (subagentCompletion.ts), `custom-title` and a
 *   top-level `role` or `prompt` (nameExtractor.ts) and `ai-title` (logParser.ts).
 * The one overlap is `call-started`'s top-level `name` + `input`. Only the `type === 'tool_use'` test in
 * subagentDetector.ts keeps it from becoming a phantom subagent, and the LAUNCH_ECHO case probes exactly that.
 *
 * The hazard is the one logParser.apiRequestBlob.test.ts guards, one step removed: a kind that is ever read as a turn,
 * or as a copy of a launch or completion, replaces `lastEntryType`, stops a running subagent, wipes a finished one's
 * `stoppedAt`, steals the session title or resets a latch.
 *
 * One synthetic transcript (prompt, reply, async Agent launch, its ACK, the completion <task-notification>, final
 * reply) is parsed with and without the lines and the WHOLE Session must match. It leaves every latch neutral, so two
 * more families of cases end it with a `cost-state` / `system:api_error` entry and check that the kinds leave the
 * latch that entry set alone. Two things are held constant so the comparison is fair:
 * - the file mtime, which the parser reports as `lastInteractionTime`;
 * - the per-line stamps (cwd, gitBranch, version, entrypoint). The parser keeps the latest stamp it sees from ANY
 *   entry type, and a real transcript repeats the same stamps on every line, so the corpus lines that carry them
 *   (`system:subagent_file_changes`, `system:api_error`) are re-stamped: their sanitized placeholders would register
 *   as a real change of branch, version, entrypoint and project directory.
 */
const CORPUS = path.join(__dirname, 'fixtures', 'schema-corpus');
const BUCKETS = [
  'api-request-route',
  'call-started',
  'data-flow-incomplete',
  'data-flow-records',
  'denial-counts',
  'derived-from',
  'repl-mode',
  'session-owner',
  'tools-used',
  'system-subagent_file_changes',
];
// Top-level keys some reader looks at (see the header): a line that carries one could be read as a turn, a tool
// result, a notification or a title.
const READER_KEYS = [
  'message',
  'toolUseResult',
  'tool_use_id',
  'tool_call_id',
  'tool_calls',
  'content',
  'prompt',
  'attachment',
  'role',
];

const STAMPS = {
  cwd: '/Users/dev/Projects/acme/acme-app',
  gitBranch: 'feat/sample-branch',
  version: '0.0.0-test',
  entrypoint: 'cli',
};
const MODEL = 'claude-sonnet-5-5';
const LAUNCH_ID = 'toolu_01AuditLaunch';
const AGENT_ID = 'a1b2c3d4e5f6a7b8c';
const AGENT_INPUT = {
  description: 'Audit the parser',
  subagent_type: 'test-engineer',
  model: 'sonnet',
  name: 'auditor',
};
const T0 = Date.parse('2026-12-01T10:00:00.000Z');
const NOTIFIED_AT = T0 + 90_000;
const MTIME = new Date(T0 + 120_000);

const turn = (type: 'user' | 'assistant', at: number, message: Entry): Entry => ({
  ...STAMPS,
  type,
  isSidechain: false,
  timestamp: new Date(at).toISOString(),
  message: { role: type, ...message },
});
const reply = (at: number, text: string): Entry =>
  turn('assistant', at, { model: MODEL, content: [{ type: 'text', text }] });

const LAUNCH = turn('assistant', T0 + 2_000, {
  model: MODEL,
  content: [{ type: 'tool_use', id: LAUNCH_ID, name: 'Agent', input: AGENT_INPUT }],
});
// The launch ACK: the agent is only STARTING (`async_launched`); its real completion is the notification below.
const ACK: Entry = {
  ...turn('user', T0 + 2_200, {
    content: [
      { type: 'tool_result', tool_use_id: LAUNCH_ID, content: [{ type: 'text', text: 'Async agent launched.' }] },
    ],
  }),
  toolUseResult: { isAsync: true, status: 'async_launched', agentId: AGENT_ID },
};
const NOTIFICATION = turn('user', NOTIFIED_AT, {
  content: `<task-notification>\n<task-id>${AGENT_ID}</task-id>\n<tool-use-id>${LAUNCH_ID}</tool-use-id>\n<status>completed</status>\n</task-notification>`,
});
const BASE = [
  turn('user', T0, { content: 'Audit the transcript parser' }),
  reply(T0 + 1_000, 'Delegating the audit.'),
  LAUNCH,
  ACK,
  NOTIFICATION,
  reply(T0 + 91_000, 'The audit is done.'),
];

function isEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readFirstLine(bucket: string, file: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8').split('\n')[0]);
  } catch (cause) {
    throw new Error(`schema-corpus bucket "${bucket}": cannot read a JSON line from ${file}`, { cause });
  }
}

function restamp(entry: Entry): Entry {
  return { ...entry, ...Object.fromEntries(Object.entries(STAMPS).filter(([key]) => key in entry)) };
}

// `npm run schema:generate` re-samples the corpus, so the first line of a bucket is checked, not trusted. A bucket
// file is named `<type>.jsonl`, or `system-<subtype>.jsonl` for a `system` entry.
function loadSample(bucket: string): Entry {
  const file = path.join(CORPUS, `${bucket}.jsonl`);
  const expected: Entry = bucket.startsWith('system-')
    ? { type: 'system', subtype: bucket.slice('system-'.length) }
    : { type: bucket };
  const sample = readFirstLine(bucket, file);
  if (!isEntry(sample) || !Object.entries(expected).every(([key, value]) => sample[key] === value)) {
    throw new Error(`schema-corpus bucket "${bucket}": the first line of ${file} is not ${JSON.stringify(expected)}`);
  }
  return restamp(sample);
}

// Derived, not captured: the corpus sample announces a Bash call, but the same row for the Agent call above would
// echo its id, name and input, which is as close to a launch copy as a bookkeeping row can get.
const LAUNCH_ECHO: Entry = { ...loadSample('call-started'), toolUseId: LAUNCH_ID, name: 'Agent', input: AGENT_INPUT };
const KINDS = [
  ...BUCKETS.map((bucket) => ({ label: bucket, entry: loadSample(bucket) })),
  { label: 'call-started echoing the Agent launch', entry: LAUNCH_ECHO },
];
const ALL = KINDS.map(({ entry }) => entry);
// The CLI's shutdown snapshot and an API error: the two entries that set a latch the kinds must not reset.
const COST_STATE = loadSample('cost-state');
const API_ERROR = loadSample('system-api_error');

// Where the bookkeeping goes: each value is the BASE index it is placed in front of. Between the launch ACK and
// its notification the subagent is running and Claude owes a reply; after the final turn nothing real follows.
// Short labels: vitest cuts a `$position` in a test title at 40 characters.
const POSITIONS = {
  'before the first turn': 0,
  'while the subagent runs': BASE.indexOf(NOTIFICATION),
  'after the final turn': BASE.length,
};
const GROUPS = [
  ...KINDS.map(({ label, entry }) => ({ label, entries: [entry] })),
  { label: 'all kinds together', entries: ALL },
];
const CASES = GROUPS.flatMap(({ label, entries }) =>
  Object.entries(POSITIONS).map(([position, slot]) => ({ label, entries, position, slot })),
);

// Inserts `extra` in front of every BASE index in `slots`; descending, so an insert never shifts a later slot.
function insertAt(extra: Entry[], ...slots: number[]): Entry[] {
  const lines = [...BASE];
  for (const slot of [...slots].sort((a, b) => b - a)) lines.splice(slot, 0, ...extra);
  return lines;
}

describe('bookkeeping entries from newer Claude Code versions', () => {
  let tmp = '';

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bookkeeping-entries-'));
  });

  afterEach(() => {
    // Guarded, so a beforeEach that failed is reported as itself and not as an rmSync of a path that was never set.
    if (tmp) {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
    tmp = '';
  });

  // `<tmp>/<name>/proj/session.jsonl`: the same relative path under every name, so two transcripts differ only
  // in logFilePath, which is blanked before comparing. `parse` keeps one LogParser (the incremental path),
  // `coldParse` starts a fresh one. Both hand back a deep copy: parse() returns the Session the parser caches, and
  // the subagent objects inside it are mutated in place by that parser's next parse.
  function transcriptUnder(name: string) {
    const root = path.join(tmp, name);
    const file = path.join(root, 'proj', 'session.jsonl');
    const parser = new LogParser(root);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const parseWith = (logParser: LogParser): Session =>
      structuredClone({ ...logParser.parse(file, 'claude-code'), logFilePath: '' });
    return {
      append(entries: Entry[]): void {
        fs.appendFileSync(file, entries.map((entry) => JSON.stringify(entry) + '\n').join(''));
        fs.utimesSync(file, MTIME, MTIME);
      },
      parse: (): Session => parseWith(parser),
      coldParse: (): Session => parseWith(new LogParser(root)),
    };
  }

  // The Session of two transcripts of one conversation, each written in one go and parsed by its own LogParser.
  function sessionsOf(plainLines: Entry[], noisyLines: Entry[]): { plain: Session; noisy: Session } {
    const plain = transcriptUnder('plain');
    const noisy = transcriptUnder('noisy');
    plain.append(plainLines);
    noisy.append(noisyLines);
    return { plain: plain.parse(), noisy: noisy.parse() };
  }

  it('gives the plain transcript every signal the bookkeeping could corrupt', () => {
    const plain = transcriptUnder('plain');
    plain.append(BASE);

    // Without this, the equalities in the tests below could hold between two sessions that both parsed nothing.
    expect(plain.parse()).toMatchObject({
      sessionTitle: 'Audit the transcript parser',
      model: MODEL,
      gitBranch: STAMPS.gitBranch,
      claudeVersion: STAMPS.version,
      entrypoint: STAMPS.entrypoint,
      projectPath: STAMPS.cwd,
      lastEntryType: 'assistant',
      lastEntryIsApiError: false,
      shutdownRecorded: false,
      subagents: [{ id: LAUNCH_ID, status: 'stopped', isBackground: true, agentId: AGENT_ID, stoppedAt: NOTIFIED_AT }],
    });
  });

  // Never calls the parser: it pins the shape of the fixture lines themselves, so a re-sampled corpus that gives a
  // kind one of these keys fails here, by kind and key, before the Session comparisons fail with a bare diff.
  it.each(KINDS)('$label carries none of the top-level keys a reader looks at', ({ entry }) => {
    expect(READER_KEYS.filter((key) => key in entry)).toEqual([]);
  });

  it.each(CASES)('leaves the Session unchanged: $label, $position', ({ entries, slot }) => {
    const { plain, noisy } = sessionsOf(BASE, insertAt(entries, slot));

    expect(noisy).toEqual(plain);
  });

  it('keeps the subagent working and the user turn awaiting its reply while only bookkeeping follows its launch ACK', () => {
    // The state a live session spends most of its time in. The full transcript cannot show a premature stop or a
    // replaced lastEntryType here: the notification and the final turn that follow would overwrite both.
    const live = BASE.slice(0, BASE.indexOf(NOTIFICATION));
    const { plain, noisy } = sessionsOf(live, [...live, ...ALL]);

    expect(noisy).toEqual(plain);
    expect(noisy).toMatchObject({ lastEntryType: 'user', subagents: [{ id: LAUNCH_ID, status: 'working' }] });
  });

  it('matches a cold parse after every line appended to a file already parsed, and the plain transcript at the end', () => {
    const plain = transcriptUnder('plain');
    const noisy = transcriptUnder('noisy');
    plain.append(BASE);

    // One line at a time, as Claude Code writes them: the same LogParser reads only the new bytes each time.
    insertAt(ALL, ...Object.values(POSITIONS)).forEach((line, index) => {
      noisy.append([line]);
      expect(noisy.parse(), `after line ${index + 1}, a ${String(line.type)} entry`).toEqual(noisy.coldParse());
    });

    expect(noisy.parse()).toEqual(plain.parse());
  });

  // The base transcript leaves every latch neutral, so a kind that reset one would pass the cases above. These end
  // it with the entry that sets the latch, then add the kinds.
  it.each(GROUPS)('keeps shutdownRecorded set when the `cost-state` snapshot is followed by $label', ({ entries }) => {
    const { plain, noisy } = sessionsOf([...BASE, COST_STATE], [...BASE, COST_STATE, ...entries]);

    expect(noisy).toEqual(plain);
    expect(noisy.shutdownRecorded).toBe(true);
  });

  it.each(GROUPS)('keeps lastEntryIsApiError set when a `system:api_error` is followed by $label', ({ entries }) => {
    const { plain, noisy } = sessionsOf([...BASE, API_ERROR], [...BASE, API_ERROR, ...entries]);

    expect(noisy).toEqual(plain);
    expect(noisy.lastEntryIsApiError).toBe(true);
  });
});
