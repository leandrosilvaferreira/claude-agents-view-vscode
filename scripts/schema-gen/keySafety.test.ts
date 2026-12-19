import { describe, it, expect } from 'vitest';
import {
  isKnownDynamicKeyContainer,
  isMcpToolUseInputKey,
  isSchemaLikeKey,
  isStructuredOutputPayloadKey,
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

// Sibling top-level describe (not nested above) so its line count doesn't push that describe
// past this repo's max-lines-per-function limit — same reasoning as the Finding A/B/C blocks.
describe('isMcpToolUseInputKey', () => {
  const mcpToolUse = { type: 'tool_use', name: 'mcp__github__create_issue' };
  const builtinToolUse = { type: 'tool_use', name: 'Bash' };

  it('flags `input` under an MCP-minted tool_use block', () => {
    expect(isMcpToolUseInputKey(mcpToolUse, 'input')).toBe(true);
  });

  it('does not flag `input` under a built-in tool_use block', () => {
    expect(isMcpToolUseInputKey(builtinToolUse, 'input')).toBe(false);
  });

  it('does not flag a sibling key other than `input`, even under an MCP tool_use block', () => {
    expect(isMcpToolUseInputKey(mcpToolUse, 'name')).toBe(false);
    expect(isMcpToolUseInputKey(mcpToolUse, 'id')).toBe(false);
  });

  it('does not flag `input` when the container is not a tool_use block at all', () => {
    expect(isMcpToolUseInputKey({ type: 'text', name: 'mcp__github__create_issue' }, 'input')).toBe(false);
    expect(isMcpToolUseInputKey({ name: 'mcp__github__create_issue' }, 'input')).toBe(false);
  });

  // Claude Code also writes a standalone `call-started` line when a tool call begins: the same
  // `name` + `input` pair sits at the TOP LEVEL of the line instead of inside a
  // `message.content[]` block, and `input` holds the same untrusted parameter names.
  const mcpCallStarted = { ...mcpToolUse, type: 'call-started' };

  it('flags `input` under an MCP-minted call-started line', () => {
    expect(isMcpToolUseInputKey(mcpCallStarted, 'input')).toBe(true);
  });

  it('does not flag `input` under a built-in call-started line', () => {
    expect(isMcpToolUseInputKey({ ...builtinToolUse, type: 'call-started' }, 'input')).toBe(false);
  });

  it('does not flag a sibling key other than `input`, even under an MCP call-started line', () => {
    expect(isMcpToolUseInputKey(mcpCallStarted, 'name')).toBe(false);
    expect(isMcpToolUseInputKey(mcpCallStarted, 'toolUseId')).toBe(false);
  });
});

// The result of a structured-output request is a JSON schema someone else wrote, so its field
// names are project vocabulary — judgeable only from a SIBLING field (`name` / `type`), like the
// MCP case above.
describe('isStructuredOutputPayloadKey', () => {
  const structuredOutputToolUse = { type: 'tool_use', name: 'StructuredOutput' };
  const structuredOutputAttachment = { type: 'structured_output', toolUseID: 'toolu_1' };

  it('flags `input` under a StructuredOutput tool_use block', () => {
    expect(isStructuredOutputPayloadKey(structuredOutputToolUse, 'input')).toBe(true);
  });

  it('flags `data` under a structured_output attachment', () => {
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'data')).toBe(true);
  });

  it('does not flag `input` under another built-in tool_use, nor `data` under another attachment type', () => {
    expect(isStructuredOutputPayloadKey({ type: 'tool_use', name: 'Bash' }, 'input')).toBe(false);
    expect(isStructuredOutputPayloadKey({ type: 'hook_success', toolUseID: 'toolu_1' }, 'data')).toBe(false);
  });

  it('does not flag `input` unless the container really is a tool_use block named StructuredOutput', () => {
    expect(isStructuredOutputPayloadKey({ name: 'StructuredOutput' }, 'input')).toBe(false);
    expect(isStructuredOutputPayloadKey({ type: 'text', name: 'StructuredOutput' }, 'input')).toBe(false);
  });

  it('does not flag a sibling key, nor the wrong key for the container', () => {
    expect(isStructuredOutputPayloadKey(structuredOutputToolUse, 'name')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputToolUse, 'data')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'input')).toBe(false);
    expect(isStructuredOutputPayloadKey(structuredOutputAttachment, 'toolUseID')).toBe(false);
  });

  // A standalone `call-started` line (see isMcpToolUseInputKey's tests above) carries the same
  // StructuredOutput payload at the top level of the line.
  const structuredOutputCallStarted = { ...structuredOutputToolUse, type: 'call-started' };

  it('flags `input` under a StructuredOutput call-started line', () => {
    expect(isStructuredOutputPayloadKey(structuredOutputCallStarted, 'input')).toBe(true);
  });

  it('does not flag `input` under another built-in tool on a call-started line', () => {
    expect(isStructuredOutputPayloadKey({ ...structuredOutputCallStarted, name: 'Bash' }, 'input')).toBe(false);
  });
});
