import { describe, it, expect } from 'vitest';
import { WalkResult } from './corpusWalker';
import { ARRAY_PATH_SEGMENT, DYNAMIC_KEY_SEGMENT } from './fieldWalker';
import { KNOWN_DYNAMIC_KEY_CONTAINERS, OPAQUE_KEY_CONTAINERS } from './keySafety';
import { redact } from './redact';
import { aggregateSchema } from './schemaAggregator';

/**
 * The schema walker (fieldWalker.ts, reached through `aggregateSchema`) and the fixture redactor
 * (redact.ts) must reach the SAME verdict on every key of a line: which keys stay literal and
 * which collapse. The 2.1.353 leak came from two sibling code paths drifting apart, and a leak
 * that exists only in the redactor reaches the public fixtures while every per-module test stays
 * green. Both modules now ask keySafety.ts (`hasOpaqueChildren`, `collapsesChildKey`); this matrix
 * feeds the same synthetic lines through both and compares the DECISION per key, not the text
 * each module writes for a collapse (a `[dynamic-key]` path segment versus a `Sample key N`
 * placeholder). Third-party names below are synthetic.
 *
 * Both sides are reduced to one canonical set of key paths: `a.b` for a literal key, `a.<collapsed>`
 * for "at least one child of `a` collapsed" (the root is ''), arrays transparent (the walker's `[]`
 * segment is dropped; the redactor walks into array elements without a path step). Keep the lines
 * within the walker's depth cap (5 levels): the redactor has none, so a deeper key would be a
 * difference of the harness, not of the policy.
 */

const COLLAPSED = '<collapsed>';
const LINE_ROOT = '';
const SAMPLE_KEY = /^Sample key \d+$/;

function joinPath(parent: string, child: string): string {
  return parent === LINE_ROOT ? child : `${parent}.${child}`;
}

async function* oneLine(value: Record<string, unknown>): AsyncGenerator<WalkResult> {
  await Promise.resolve(); // genuinely async, matching what a real WalkResult stream is
  yield { ok: true, filePath: '/scratch/fixture.jsonl', lineNumber: 1, value };
}

/** The walker's verdicts for `line`: every recorded field path, canonicalised. */
async function schemaVerdicts(line: Record<string, unknown>): Promise<string[]> {
  const { model } = await aggregateSchema(oneLine(line));
  const buckets = Object.values({ ...model.types, ...model.unknownTypes });
  const canonical = buckets
    .flatMap((bucket) => Object.keys(bucket.fields))
    .map((path) =>
      path
        .split('.')
        .filter((segment) => segment !== ARRAY_PATH_SEGMENT)
        .map((segment) => (segment === DYNAMIC_KEY_SEGMENT ? COLLAPSED : segment))
        .join('.'),
    );
  return [...new Set(canonical)].sort();
}

/** The redactor's verdicts for `line`: every key it kept literally, or collapsed into a placeholder. */
function redactorVerdicts(line: Record<string, unknown>): string[] {
  const verdicts = new Set<string>();
  const visit = (value: unknown, path: string): void => {
    if (Array.isArray(value)) {
      for (const item of value) {
        visit(item, path);
      }
      return;
    }
    if (typeof value !== 'object' || value === null) {
      return;
    }
    for (const [key, child] of Object.entries(value)) {
      if (SAMPLE_KEY.test(key)) {
        verdicts.add(joinPath(path, COLLAPSED));
        continue;
      }
      verdicts.add(joinPath(path, key));
      visit(child, joinPath(path, key));
    }
  };
  visit(redact(line), LINE_ROOT);
  return [...verdicts].sort();
}

interface ParityCase {
  label: string;
  line: Record<string, unknown>;
  /** Key paths that must stay literal (spot checks: the parity assertion covers every key). */
  literal?: string[];
  /** Parents under which a child key must collapse; `LINE_ROOT` is the line's own top level. */
  collapsedUnder?: string[];
  /** Third-party names that must never survive as a key. */
  neverLiteral?: string[];
}

const MCP_NAME = 'mcp__acme__create_thing';
const UNLISTED_NAME = 'AcmeLookup'; // a bare name nobody listed: no `mcp__` prefix to key on
const UNSEEN_LINE_KIND = 'future-call-kind';
const PROJECT_FIELD = 'someProjectField';
const BLOCK_INPUT = 'message.content.input';
const THIRD_PARTY_INPUT = { repo_owner: 'x', issue_body: [{ id: 'y' }] };
const THIRD_PARTY_NAMES = ['repo_owner', 'issue_body'];

/** A record carrying a tool call's `name` + `input`; no `type` key at all when `type` is undefined. */
function call(type: string | undefined, name: unknown, input: Record<string, unknown>): Record<string, unknown> {
  return { ...(type === undefined ? {} : { type }), id: 'toolu_1', name, input };
}

/** An assistant line whose `message.content[]` holds exactly this block. */
function blockLine(block: Record<string, unknown>): Record<string, unknown> {
  return { type: 'assistant', message: { role: 'assistant', content: [block] } };
}

function describeType(type: string | undefined): string {
  return type === undefined ? 'no type' : `type ${type}`;
}

const BLOCK_AND_LINE_TYPES = ['tool_use', 'text', UNSEEN_LINE_KIND, undefined];

const TOOL_CALL_CASES: ParityCase[] = [
  {
    label: 'a built-in tool_use block (Bash) keeps its parameter names',
    line: blockLine(call('tool_use', 'Bash', { command: 'ls', description: 'list files' })),
    literal: [`${BLOCK_INPUT}.command`, `${BLOCK_INPUT}.description`],
  },
  ...BLOCK_AND_LINE_TYPES.map((type) => ({
    label: `an mcp__ block with ${describeType(type)} collapses its input`,
    line: blockLine(call(type, MCP_NAME, THIRD_PARTY_INPUT)),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: THIRD_PARTY_NAMES,
  })),
  ...BLOCK_AND_LINE_TYPES.map((type) => ({
    label: `a standalone mcp__ line with ${describeType(type)} collapses its input`,
    line: call(type, MCP_NAME, THIRD_PARTY_INPUT),
    collapsedUnder: ['input'],
    neverLiteral: THIRD_PARTY_NAMES,
  })),
  {
    label: 'a standalone built-in line of an unseen type keeps its parameter names',
    line: call(UNSEEN_LINE_KIND, 'Bash', { command: 'ls' }),
    literal: ['input.command'],
  },
  {
    label: 'a StructuredOutput block collapses its input',
    line: blockLine(call('tool_use', 'StructuredOutput', { [PROJECT_FIELD]: 'x' })),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: [PROJECT_FIELD],
  },
  {
    label: 'a standalone StructuredOutput line of an unseen type collapses its input',
    line: call(UNSEEN_LINE_KIND, 'StructuredOutput', { [PROJECT_FIELD]: 'x' }),
    collapsedUnder: ['input'],
    neverLiteral: [PROJECT_FIELD],
  },
  {
    label: 'the data of a structured_output attachment collapses',
    line: {
      type: 'attachment',
      attachment: { type: 'structured_output', toolUseID: 'toolu_1', data: { [PROJECT_FIELD]: 'x' } },
    },
    literal: ['attachment.type', 'attachment.toolUseID'],
    collapsedUnder: ['attachment.data'],
    neverLiteral: [PROJECT_FIELD],
  },
  {
    label: 'the data of any other attachment keeps its field names',
    line: { type: 'attachment', attachment: { type: 'hook_success', data: { command: 'x' } } },
    literal: ['attachment.data.command'],
  },
  {
    label: 'a bare tool_use block nobody listed collapses its input — no mcp__ prefix to key on',
    line: blockLine(call('tool_use', UNLISTED_NAME, THIRD_PARTY_INPUT)),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: THIRD_PARTY_NAMES,
  },
  ...BLOCK_AND_LINE_TYPES.map((type) => ({
    label: `a standalone line with a bare unlisted name and ${describeType(type)} collapses its input`,
    line: call(type, UNLISTED_NAME, THIRD_PARTY_INPUT),
    collapsedUnder: ['input'],
    neverLiteral: THIRD_PARTY_NAMES,
  })),
  {
    label: 'an mcp_tool_use block with a server_name and a bare tool name collapses its input',
    line: blockLine({ ...call('mcp_tool_use', UNLISTED_NAME, THIRD_PARTY_INPUT), server_name: 'acme' }),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: THIRD_PARTY_NAMES,
  },
  {
    label: 'an mcp_tool_use block whose bare name equals a built-in still collapses its input — server_name marks it',
    line: blockLine({ ...call('mcp_tool_use', 'Bash', THIRD_PARTY_INPUT), server_name: 'acme' }),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: THIRD_PARTY_NAMES,
  },
  {
    label: 'a standalone built-in-named line with a string server_name collapses its input',
    line: { ...call(UNSEEN_LINE_KIND, 'Bash', THIRD_PARTY_INPUT), server_name: 'acme' },
    collapsedUnder: ['input'],
    neverLiteral: THIRD_PARTY_NAMES,
  },
  {
    label: 'a built-in tool_use block with a server_name that is not a string keeps its input names',
    line: blockLine({ ...call('tool_use', 'Bash', { command: 'ls' }), server_name: 42 }),
    literal: [`${BLOCK_INPUT}.command`],
  },
  ...['bash', 'BASH', 'Bash ', 'MCP__acme__tool'].map((name) => ({
    label: `the name ${JSON.stringify(name)} is not exactly a built-in tool name, so its input collapses`,
    line: blockLine(call('tool_use', name, THIRD_PARTY_INPUT)),
    collapsedUnder: [BLOCK_INPUT],
    neverLiteral: THIRD_PARTY_NAMES,
  })),
  {
    // Standalone, not a message.content[] block: inside a block `args` sits at the walker's depth cap,
    // so its children are never recorded there (the redactor has no cap — see redact.test.ts).
    label: 'a built-in Skill keeps its parameter names but collapses its free-form args map',
    line: call(UNSEEN_LINE_KIND, 'Skill', { skill: 'x', args: THIRD_PARTY_INPUT }),
    literal: ['input.skill', 'input.args'],
    collapsedUnder: ['input.args'],
    neverLiteral: THIRD_PARTY_NAMES,
  },
  {
    label: 'a name that is not a string keeps its input names',
    line: call('tool_use', 42, { command: 'ls' }),
    literal: ['input.command'],
  },
  {
    label: 'a record without a name keeps its input names',
    line: { type: UNSEEN_LINE_KIND, input: { command: 'ls' } },
    literal: ['input.command'],
  },
  {
    label: 'an mcp__ record nested anywhere else collapses its input too',
    line: { type: 'user', toolUseResult: call(undefined, MCP_NAME, THIRD_PARTY_INPUT) },
    collapsedUnder: ['toolUseResult.input'],
    neverLiteral: THIRD_PARTY_NAMES,
  },
];

const MCP_META_CASES: ParityCase[] = [
  {
    label: 'mcpMeta keeps each documented child; the opaque ones collapse their own children',
    line: {
      type: 'user',
      mcpMeta: { _meta: { traceId: 'x' }, structuredContent: { field: 1 }, structuredContentOmitted: true },
    },
    literal: ['mcpMeta._meta', 'mcpMeta.structuredContent', 'mcpMeta.structuredContentOmitted'],
    collapsedUnder: ['mcpMeta._meta', 'mcpMeta.structuredContent'],
    neverLiteral: ['traceId', 'field'],
  },
  {
    label: 'mcpMeta collapses an undocumented child that looks like a safe identifier',
    line: {
      type: 'user',
      mcpMeta: { resource_list: { items: [{ repo_owner: 'x' }] }, structuredContentOmitted: false },
    },
    literal: ['mcpMeta.structuredContentOmitted'],
    collapsedUnder: ['mcpMeta'],
    neverLiteral: ['resource_list', 'items', 'repo_owner'],
  },
  {
    label: 'a deeper object named mcpMeta is not affected',
    line: { type: 'user', message: { mcpMeta: { resource_list: 'x' } } },
    literal: ['message.mcpMeta.resource_list'],
  },
  {
    label: 'an array-valued mcpMeta follows the same rule',
    line: { type: 'user', mcpMeta: [{ resource_list: 1, structuredContentOmitted: false }] },
    literal: ['mcpMeta.structuredContentOmitted'],
    collapsedUnder: ['mcpMeta'],
    neverLiteral: ['resource_list'],
  },
];

const CONTAINER_CASES: ParityCase[] = [
  ...[...KNOWN_DYNAMIC_KEY_CONTAINERS, ...OPAQUE_KEY_CONTAINERS].map((name) => ({
    label: `the known container ${name} collapses a plain-identifier child`,
    line: { type: 'user', [name]: { LICENSE: 'x', bareWord: 1 } },
    literal: [name],
    collapsedUnder: [name],
    neverLiteral: ['LICENSE', 'bareWord'],
  })),
  {
    label: 'attachment.response, the reply paired with attachment.toolName, collapses whatever it nests',
    line: {
      type: 'attachment',
      attachment: {
        toolName: 'x',
        response: { hookSpecificOutput: { updatedMCPToolOutput: { resource_list: 1 } } },
      },
    },
    literal: ['attachment.toolName', 'attachment.response'],
    collapsedUnder: ['attachment.response'],
    neverLiteral: ['hookSpecificOutput', 'updatedMCPToolOutput', 'resource_list'],
  },
  {
    label: 'toolUseResult.annotations, the AskUserQuestion map keyed by question text, collapses a one-word question',
    line: { type: 'user', toolUseResult: { annotations: { Proceed: { notes: 'x' } } } },
    literal: ['toolUseResult.annotations'],
    collapsedUnder: ['toolUseResult.annotations'],
    neverLiteral: ['Proceed'],
  },
  {
    label: 'a container whose value is an array of maps collapses the maps keys',
    line: { type: 'user', toolUseResult: { answers: [{ LICENSE: 'x' }] } },
    collapsedUnder: ['toolUseResult.answers'],
    neverLiteral: ['LICENSE'],
  },
  {
    label: 'keys that fail the identifier shape collapse at the root and when nested',
    line: JSON.parse(
      '{"type":"x","free text key?":1,"nested":{"__proto__":{"a":1},"constructor":2,"toolu_01AbCdEfGhIjKlMnOpQrStUv":3,"plain":4}}',
    ) as Record<string, unknown>,
    literal: ['nested', 'nested.plain'],
    collapsedUnder: [LINE_ROOT, 'nested'],
    neverLiteral: ['free text', 'constructor', 'toolu_01'],
  },
];

describe('guard parity — the schema walker and the fixture redactor reach the same verdict on every key', () => {
  it.each([...TOOL_CALL_CASES, ...MCP_META_CASES, ...CONTAINER_CASES])(
    '$label',
    async ({ line, literal = [], collapsedUnder = [], neverLiteral = [] }) => {
      const bySchema = await schemaVerdicts(line);
      const byRedactor = redactorVerdicts(line);

      expect(byRedactor).toEqual(bySchema);
      expect(bySchema).toEqual(expect.arrayContaining(literal));
      expect(bySchema).toEqual(expect.arrayContaining(collapsedUnder.map((parent) => joinPath(parent, COLLAPSED))));
      for (const name of neverLiteral) {
        expect(JSON.stringify(bySchema)).not.toContain(name);
      }
    },
  );
});
