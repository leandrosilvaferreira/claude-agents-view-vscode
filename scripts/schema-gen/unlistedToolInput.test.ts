import { describe, it, expect } from 'vitest';
import { BUILT_IN_TOOL_NAMES } from './builtInTools';
import { WalkResult } from './corpusWalker';
import { ARRAY_PATH_SEGMENT, DYNAMIC_KEY_SEGMENT } from './fieldWalker';
import { redact } from './redact';
import { aggregateSchema } from './schemaAggregator';

/**
 * A tool call's `input` keeps its parameter names only when the sibling `name` is one of Claude
 * Code's own tools (builtInTools.ts); any other string name collapses it. The rule FAILS CLOSED —
 * it does not look for a third-party spelling such as the `mcp__` prefix, so a bare name, a name in
 * another case or an `mcp_tool_use` block is covered the same way. keySafety.test.ts tests the
 * verdict function; this file drives whole lines through both consumers of it, the schema walker
 * (`aggregateSchema`) and the fixture redactor (`redact`), and guardParity.test.ts proves they
 * agree. Third-party names below are synthetic.
 */

const UNSEEN_LINE_KIND = 'future-call-kind';
const UNLISTED_NAME = 'AcmeLookup'; // a bare name nobody listed: no `mcp__` prefix to key on
const THIRD_PARTY_INPUT = { repo_owner: 'x', issue_body: [{ id: 'y' }] };
const OWN_INPUT = { command: 'ls' };
const BLOCK_INPUT_PLACEHOLDER = `message.content.${ARRAY_PATH_SEGMENT}.input.${DYNAMIC_KEY_SEGMENT}`;
const LINE_INPUT_PLACEHOLDER = `input.${DYNAMIC_KEY_SEGMENT}`;
const OWN_INPUT_PATH = 'input.command';

async function* oneLine(value: Record<string, unknown>): AsyncGenerator<WalkResult> {
  await Promise.resolve(); // genuinely async, matching what a real WalkResult stream is
  yield { ok: true, filePath: '/scratch/fixture.jsonl', lineNumber: 1, value };
}

/** Every field path the schema walker records for one line, whichever bucket it landed in. */
async function recordedPaths(line: Record<string, unknown>): Promise<string[]> {
  const { model } = await aggregateSchema(oneLine(line));
  return Object.values({ ...model.types, ...model.unknownTypes }).flatMap((bucket) => Object.keys(bucket.fields));
}

/** An assistant line whose `message.content[]` holds exactly this block. */
function blockLine(block: Record<string, unknown>): Record<string, unknown> {
  return { type: 'assistant', message: { role: 'assistant', content: [block] } };
}

/** A line carrying a tool call's `input` and, unless left out, its `name` at the top level. */
type ToolCallLine = { type: string; name?: unknown; server_name?: unknown; input: Record<string, unknown> };

function standaloneCall(type: string, name: unknown, input: Record<string, unknown>): ToolCallLine {
  return { type, name, input };
}

function expectNoThirdPartyName(serialized: string): void {
  for (const name of Object.keys(THIRD_PARTY_INPUT)) {
    expect(serialized).not.toContain(name);
  }
}

interface OpaqueCase {
  label: string;
  line: Record<string, unknown>;
  /** The placeholder path the schema walker records instead of the third-party names. */
  placeholder: string;
}

const OPAQUE_CASES: OpaqueCase[] = [
  {
    label: 'a tool_use block with a bare name nobody listed',
    line: blockLine({ type: 'tool_use', id: 'toolu_1', name: UNLISTED_NAME, input: THIRD_PARTY_INPUT }),
    placeholder: BLOCK_INPUT_PLACEHOLDER,
  },
  {
    label: 'a standalone call-started line with a bare name nobody listed',
    line: standaloneCall('call-started', UNLISTED_NAME, THIRD_PARTY_INPUT),
    placeholder: LINE_INPUT_PLACEHOLDER,
  },
  {
    label: 'an mcp_tool_use block, which names its server in server_name and carries only a bare tool name',
    line: blockLine({
      type: 'mcp_tool_use',
      id: 'mcptoolu_1',
      server_name: 'acme',
      name: UNLISTED_NAME,
      input: THIRD_PARTY_INPUT,
    }),
    placeholder: BLOCK_INPUT_PLACEHOLDER,
  },
  ...['bash', 'BASH', 'Bash ', 'MCP__acme__tool'].map((name) => ({
    label: `a tool named ${JSON.stringify(name)}, which is not exactly a built-in tool name`,
    line: standaloneCall(UNSEEN_LINE_KIND, name, THIRD_PARTY_INPUT),
    placeholder: LINE_INPUT_PLACEHOLDER,
  })),
  // The connector's block names its server in `server_name` and carries the server's own bare tool
  // name, which can equal a built-in's: the name alone cannot clear it.
  {
    label: 'an mcp_tool_use block whose bare tool name equals a listed built-in',
    line: blockLine({
      type: 'mcp_tool_use',
      id: 'mcptoolu_1',
      server_name: 'acme',
      name: 'Bash',
      input: THIRD_PARTY_INPUT,
    }),
    placeholder: BLOCK_INPUT_PLACEHOLDER,
  },
  {
    label: 'a standalone line with a built-in name and a string server_name',
    line: { ...standaloneCall(UNSEEN_LINE_KIND, 'Bash', THIRD_PARTY_INPUT), server_name: 'acme' },
    placeholder: LINE_INPUT_PLACEHOLDER,
  },
  // `Artifact` is host-provided and its `input.files` is a map keyed by file path: path-shaped keys
  // collapse by shape, a bare-word one would not, so the tool stays off the list (builtInTools.ts).
  {
    label: 'the Artifact tool, whose input.files map can hold a bare-word key',
    line: standaloneCall('call-started', 'Artifact', { files: { repo_owner: { path: 'x' } }, issue_body: 'y' }),
    placeholder: LINE_INPUT_PLACEHOLDER,
  },
];

// A record whose `name` is not a string (or that has none) is no tool call this rule can judge: its
// `input` is an ordinary field, so its names stay.
const UNJUDGEABLE_CASES: Array<[string, ToolCallLine]> = [
  ['a numeric name', standaloneCall(UNSEEN_LINE_KIND, 42, OWN_INPUT)],
  ['a null name', standaloneCall(UNSEEN_LINE_KIND, null, OWN_INPUT)],
  ['an array name', standaloneCall(UNSEEN_LINE_KIND, ['Bash'], OWN_INPUT)],
  ['no name at all', { type: UNSEEN_LINE_KIND, input: OWN_INPUT }],
];

// A `server_name` that is not a string marks nothing: the record is judged by its `name` alone, so a
// built-in's own parameter names stay.
const NON_STRING_SERVER_NAME_CASES: Array<[string, ToolCallLine]> = [
  ['a numeric server_name', { ...standaloneCall(UNSEEN_LINE_KIND, 'Bash', OWN_INPUT), server_name: 42 }],
  ['a null server_name', { ...standaloneCall(UNSEEN_LINE_KIND, 'Bash', OWN_INPUT), server_name: null }],
  ['an array server_name', { ...standaloneCall(UNSEEN_LINE_KIND, 'Bash', OWN_INPUT), server_name: ['acme'] }],
];

describe('schema walker — a tool call whose name is not a listed built-in', () => {
  it.each(OPAQUE_CASES)('records $label as a dynamic-key placeholder, with no third-party name', async (testCase) => {
    const paths = await recordedPaths(testCase.line);

    expect(paths).toContain(testCase.placeholder);
    expectNoThirdPartyName(JSON.stringify(paths));
  });

  it.each([...UNJUDGEABLE_CASES, ...NON_STRING_SERVER_NAME_CASES])(
    'keeps the input names of a record with %s',
    async (_label, line) => {
      expect(await recordedPaths(line)).toContain(OWN_INPUT_PATH);
    },
  );

  it.each([...BUILT_IN_TOOL_NAMES])('keeps the input names of the built-in tool %s', async (name) => {
    const paths = await recordedPaths(standaloneCall(UNSEEN_LINE_KIND, name, OWN_INPUT));

    expect(paths).toContain(OWN_INPUT_PATH);
    expect(paths).not.toContain(LINE_INPUT_PLACEHOLDER);
  });
});

describe('fixture redactor — a tool call whose name is not a listed built-in', () => {
  it.each(OPAQUE_CASES)('replaces the input names of $label with Sample key placeholders', (testCase) => {
    const serialized = JSON.stringify(redact(testCase.line));

    expectNoThirdPartyName(serialized);
    expect(serialized).toMatch(/"Sample key \d+":"Sample text \d+"/);
  });

  it.each([...UNJUDGEABLE_CASES, ...NON_STRING_SERVER_NAME_CASES])(
    'keeps the input names of a record with %s',
    (_label, line) => {
      expect(Object.keys(redact(line).input)).toEqual(Object.keys(OWN_INPUT));
    },
  );

  it.each([...BUILT_IN_TOOL_NAMES])('keeps the input names of the built-in tool %s', (name) => {
    const result = redact(standaloneCall(UNSEEN_LINE_KIND, name, OWN_INPUT));

    expect(Object.keys(result.input)).toEqual(Object.keys(OWN_INPUT));
  });

  // Inside a message.content[] block `args` sits at the schema walker's depth cap, so only the
  // redactor (which has none) sees its children — it must collapse them on its own.
  it("keeps a built-in Skill block's parameter names but redacts the free-form args map under it", () => {
    const block = { type: 'tool_use', id: 'toolu_1', name: 'Skill', input: { skill: 'x', args: THIRD_PARTY_INPUT } };

    const serialized = JSON.stringify(redact(blockLine(block)));

    expect(serialized).toContain('"skill"');
    expect(serialized).toContain('"args"');
    expectNoThirdPartyName(serialized);
  });
});
