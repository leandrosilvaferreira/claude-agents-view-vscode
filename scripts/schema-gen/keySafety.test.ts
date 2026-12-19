import { describe, it, expect } from 'vitest';
import {
  collapsesChildKey,
  hasOpaqueChildren,
  isKnownDynamicKeyContainer,
  isMcpToolUseInputKey,
  isSchemaLikeKey,
  isStructuredOutputPayloadKey,
  isUnknownMcpMetaChild,
  MCP_META_KNOWN_CHILDREN,
} from './keySafety';

describe('isSchemaLikeKey', () => {
  it.each([
    'type',
    'message',
    'toolUseResult',
    'answers',
    '_private',
    '$special',
    'a',
    'A1',
    'firstSeenVersion',
    'a'.repeat(64), // exactly at the length bound
  ])('accepts plain identifier %j', (key) => {
    expect(isSchemaLikeKey(key)).toBe(true);
  });

  it.each([
    'Is this a real question with spaces and a question mark?',
    'a b',
    'a.b',
    'a,b',
    'a?',
    '',
    '1abc', // must not start with a digit
    'a'.repeat(65), // one past the length bound
    'emoji 🔥',
  ])('rejects content-derived key %j', (key) => {
    expect(isSchemaLikeKey(key)).toBe(false);
  });

  // Finding A: every one of these is syntactically a plain identifier (would pass
  // SCHEMA_LIKE_KEY on shape alone), but each is also an inherited Object.prototype member —
  // a downstream `key in obj`/`obj[key]` read or write must never treat one as a real,
  // literal field name. See .claude's transcript-schema-gen review for the exact crash/
  // corruption each of these causes if it slips through.
  it.each([
    'constructor',
    'toString',
    '__proto__',
    'hasOwnProperty',
    'valueOf',
    'isPrototypeOf',
    'toLocaleString',
    'propertyIsEnumerable',
    '__defineGetter__',
    '__defineSetter__',
    '__lookupGetter__',
    '__lookupSetter__',
  ])('rejects Object.prototype member name %j even though it is a plain identifier', (key) => {
    expect(isSchemaLikeKey(key)).toBe(false);
  });
});

// Finding C: an opaque id minted fresh per tool call (Claude Code 2.1.270+'s `wireToolInputs` /
// 2.1.272+'s `wireIngestContext`, both maps keyed by tool_use id) is syntactically a plain
// identifier and not an Object.prototype member, yet must still be rejected — otherwise every
// tool call mints ~3 new schema field paths (quadratic schema:generate). A real field name never
// matches: snake_case has several `_`, and a short tail (e.g. `input_tokens`) both falls below
// the 16-char body floor AND has no digit for the lookahead to find — either guard alone would
// already reject it.
describe('isSchemaLikeKey — opaque per-call ids (Finding C)', () => {
  it.each([
    'toolu_01AbCdEfGhIjKlMnOpQrStUv',
    'srvtoolu_01AbCdEfGhIjKlMnOpQrStUv',
    'msg_01AbCdEfGhIjKlMnOpQrStUv',
    // Bedrock/Vertex-routed variants: same id family, with a lowercase infix before the
    // final `_` + body.
    'toolu_bdrk_01AbCdEfGhIjKlMnOpQrStUv',
    'toolu_vrtx_01AbCdEfGhIjKlMnOpQrStUv',
    'msg_bdrk_01AbCdEfGhIjKlMnOpQrStUv',
  ])('rejects the opaque id %j', (key) => {
    expect(isSchemaLikeKey(key)).toBe(false);
  });

  it.each(['input_tokens', 'cache_read_input_tokens', 'server_tool_use'])(
    'still accepts the real field name %j',
    (key) => {
      expect(isSchemaLikeKey(key)).toBe(true);
    },
  );

  // Guard pins for OPAQUE_ID_KEY's two independent floors — each row trips only one of them,
  // so a future edit that loosens either floor alone gets caught here.
  it('accepts a long, digit-free tail — the digit lookahead alone rejects the id shape', () => {
    expect(isSchemaLikeKey('tool_resultsummarytext')).toBe(true);
  });

  it('accepts a 15-char body one short of the 16-char floor, even though it has a digit', () => {
    expect(isSchemaLikeKey('toolu_01AbCdEfGhIjKlM')).toBe(true);
  });
});

describe('isKnownDynamicKeyContainer', () => {
  it.each([
    'answers',
    'trackedFileBackups',
    'artifacts',
    '_meta',
    'wireToolInputs',
    'wireIngestContext',
    'structuredContent',
    'properties',
  ])('flags the known dynamic-key-map or opaque field %j', (key) => {
    expect(isKnownDynamicKeyContainer(key)).toBe(true);
  });

  it.each(['type', 'message', 'toolUseResult', 'snapshot', 'input'])(
    'does not flag an ordinary schema field %j',
    (key) => {
      expect(isKnownDynamicKeyContainer(key)).toBe(false);
    },
  );
});

// A tool call is recognised by its own `name` (+ `input`), never by the `type` of the line that
// carries it: Claude Code keeps adding line kinds that mirror a call (a `tool_use` block, a
// standalone `call-started` line, ...) and a `type` allowlist fails open on the first kind it has
// not heard of. So every case below is judged from `name` alone, whatever `type` says.
const MCP_NAME = 'mcp__acme__create_thing';
const STRUCTURED_OUTPUT_NAME = 'StructuredOutput';
const UNSEEN_LINE_KIND = 'future-call-kind';

// Sibling top-level describe (not nested above) so its line count doesn't push that describe
// past this repo's max-lines-per-function limit — same reasoning as the Finding A/B/C blocks.
describe('isMcpToolUseInputKey', () => {
  it.each([
    ['a tool_use block', { type: 'tool_use', name: MCP_NAME }],
    ['a call-started line', { type: 'call-started', name: MCP_NAME }],
    ['a record of a non-tool type', { type: 'text', name: MCP_NAME }],
    ['a record of a line kind nobody has seen yet', { type: UNSEEN_LINE_KIND, name: MCP_NAME }],
    ['a record with no type at all', { name: MCP_NAME }],
  ])('flags `input` under %s whose name was minted by an MCP server', (_label, container) => {
    expect(isMcpToolUseInputKey(container, 'input')).toBe(true);
  });

  it.each(['Bash', 'Read', 'Edit'])('does not flag `input` under the built-in tool %s, whatever the type', (name) => {
    expect(isMcpToolUseInputKey({ type: 'tool_use', name }, 'input')).toBe(false);
    expect(isMcpToolUseInputKey({ type: UNSEEN_LINE_KIND, name }, 'input')).toBe(false);
  });

  it.each(['mcp_server', 'mcp_', 'MCP__acme__tool', 'xmcp__acme__tool', ' mcp__acme__tool', ''])(
    'does not flag `input` when the name %j lacks the exact mcp__ prefix',
    (name) => {
      expect(isMcpToolUseInputKey({ type: 'tool_use', name }, 'input')).toBe(false);
    },
  );

  it.each([[42], [undefined], [null], [['mcp__acme__tool']], [{ startsWith: 'mcp__' }]])(
    'does not flag `input` when the name is not a string (%j)',
    (name) => {
      expect(isMcpToolUseInputKey({ type: 'tool_use', name }, 'input')).toBe(false);
    },
  );

  it.each(['name', 'id', 'toolUseId', 'data'])(
    'does not flag the sibling key %j, even under an MCP-named record',
    (key) => {
      expect(isMcpToolUseInputKey({ type: 'call-started', name: MCP_NAME }, key)).toBe(false);
    },
  );
});

// The result of a structured-output request is a JSON schema someone else wrote, so its field
// names are project vocabulary — judgeable only from a SIBLING field (`name` / `type`), like the
// MCP case above.
describe('isStructuredOutputPayloadKey', () => {
  const structuredOutputAttachment = { type: 'structured_output', toolUseID: 'toolu_1' };

  it.each([
    ['a tool_use block', { type: 'tool_use', name: STRUCTURED_OUTPUT_NAME }],
    ['a call-started line', { type: 'call-started', name: STRUCTURED_OUTPUT_NAME }],
    ['a record of a non-tool type', { type: 'text', name: STRUCTURED_OUTPUT_NAME }],
    ['a record of a line kind nobody has seen yet', { type: UNSEEN_LINE_KIND, name: STRUCTURED_OUTPUT_NAME }],
    ['a record with no type at all', { name: STRUCTURED_OUTPUT_NAME }],
  ])('flags `input` under %s named StructuredOutput', (_label, container) => {
    expect(isStructuredOutputPayloadKey(container, 'input')).toBe(true);
  });

  it('flags `data` under a structured_output attachment', () => {
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'data')).toBe(true);
  });

  it('does not flag `input` under another built-in tool, nor `data` under another attachment type', () => {
    expect(isStructuredOutputPayloadKey({ type: 'tool_use', name: 'Bash' }, 'input')).toBe(false);
    expect(isStructuredOutputPayloadKey({ type: 'hook_success', toolUseID: 'toolu_1' }, 'data')).toBe(false);
  });

  it.each(['structuredoutput', 'StructuredOutputs', MCP_NAME, ''])(
    'does not flag `input` when the name is %j rather than exactly StructuredOutput',
    (name) => {
      expect(isStructuredOutputPayloadKey({ type: 'tool_use', name }, 'input')).toBe(false);
    },
  );

  it.each([[42], [undefined], [null], [[STRUCTURED_OUTPUT_NAME]]])(
    'does not flag `input` when the name is not a string (%j)',
    (name) => {
      expect(isStructuredOutputPayloadKey({ type: 'tool_use', name }, 'input')).toBe(false);
    },
  );

  it('does not flag a sibling key, nor the wrong key for the container', () => {
    const structuredOutputToolUse = { type: 'tool_use', name: STRUCTURED_OUTPUT_NAME };

    expect(isStructuredOutputPayloadKey(structuredOutputToolUse, 'name')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputToolUse, 'data')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'input')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'toolUseID')).toBe(false);
  });
});

// The top-level `mcpMeta` of a `user` line documents three children; any other child is
// whatever the MCP server returned, however plain-identifier-shaped its name looks.
describe('mcpMeta children allowlist', () => {
  it('lists exactly the three documented children — widening it would un-collapse a third-party name', () => {
    expect([...MCP_META_KNOWN_CHILDREN].sort()).toEqual(['_meta', 'structuredContent', 'structuredContentOmitted']);
  });

  it.each(['_meta', 'structuredContent', 'structuredContentOmitted'])('keeps the documented child %j', (key) => {
    expect(isUnknownMcpMetaChild(key)).toBe(false);
  });

  it.each([
    'resource_list', // a plain identifier: only the allowlist, not the shape check, can reject it
    'structuredcontent', // the allowlist is case-sensitive
    'constructor', // an inherited Object.prototype name is no documented child either
    '__proto__',
    'not an identifier?',
    '',
  ])('treats %j as a third-party child', (key) => {
    expect(isUnknownMcpMetaChild(key)).toBe(true);
  });
});

// The one composition of the guards above that fieldWalker.ts and redact.ts both call — the
// per-module suites test each module's own position tracking, guardParity.test.ts proves the two
// agree through these two functions.
describe('hasOpaqueChildren', () => {
  it.each(['answers', 'wireToolInputs', '_meta', 'properties'])(
    'flags the known container %j by its name alone, with or without a container to read',
    (key) => {
      expect(hasOpaqueChildren(undefined, key)).toBe(true);
      expect(hasOpaqueChildren({ name: 'Bash' }, key)).toBe(true);
    },
  );

  it('flags a tool call `input` by its sibling name and a structured_output attachment `data` by its type', () => {
    expect(hasOpaqueChildren({ name: MCP_NAME }, 'input')).toBe(true);
    expect(hasOpaqueChildren({ name: STRUCTURED_OUTPUT_NAME }, 'input')).toBe(true);
    expect(hasOpaqueChildren({ type: 'structured_output' }, 'data')).toBe(true);
  });

  it('keeps a built-in tool input and an ordinary field literal', () => {
    expect(hasOpaqueChildren({ name: 'Bash' }, 'input')).toBe(false);
    expect(hasOpaqueChildren({ type: 'user' }, 'message')).toBe(false);
  });

  it('applies only the name rule when there is no container to read siblings from', () => {
    expect(hasOpaqueChildren(undefined, 'input')).toBe(false);
  });
});

describe('collapsesChildKey', () => {
  const UNDOCUMENTED_CHILD = 'resource_list';

  it('keeps a plain identifier in a neutral position', () => {
    expect(collapsesChildKey('command', {})).toBe(false);
  });

  it.each(['Is this a question?', 'toolu_01AbCdEfGhIjKlMnOpQrStUv', '__proto__', ''])(
    'collapses %j in every position, since it fails the identifier shape',
    (key) => {
      expect(collapsesChildKey(key, {})).toBe(true);
      expect(collapsesChildKey(key, { isMcpMetaRoot: true })).toBe(true);
    },
  );

  it('collapses even a plain identifier under an opaque container', () => {
    expect(collapsesChildKey('LICENSE', { forceDynamicKey: true })).toBe(true);
  });

  it('collapses an undocumented child of the top-level mcpMeta', () => {
    expect(collapsesChildKey(UNDOCUMENTED_CHILD, { isMcpMetaRoot: true })).toBe(true);
  });

  it.each([...MCP_META_KNOWN_CHILDREN])('keeps the documented mcpMeta child %j', (key) => {
    expect(collapsesChildKey(key, { isMcpMetaRoot: true })).toBe(false);
  });

  it('does not apply the mcpMeta rule anywhere else', () => {
    expect(collapsesChildKey(UNDOCUMENTED_CHILD, { isMcpMetaRoot: false })).toBe(false);
    expect(collapsesChildKey(UNDOCUMENTED_CHILD, {})).toBe(false);
  });
});
