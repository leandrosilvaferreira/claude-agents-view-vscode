import { describe, it, expect } from 'vitest';
import { ParseError, ParsedLine, WalkResult } from './corpusWalker';
import { ARRAY_PATH_SEGMENT, DYNAMIC_KEY_SEGMENT } from './fieldWalker';
import { aggregateSchema } from './schemaAggregator';

function parsedLine(
  value: Record<string, unknown>,
  overrides: Partial<Omit<ParsedLine, 'ok' | 'value'>> = {},
): ParsedLine {
  return { ok: true, filePath: '/scratch/fixture.jsonl', lineNumber: 1, value, ...overrides };
}

function parseError(overrides: Partial<Omit<ParseError, 'ok'>> = {}): ParseError {
  return {
    ok: false,
    filePath: '/scratch/fixture.jsonl',
    lineNumber: 1,
    rawLine: 'not json',
    message: 'bad token',
    ...overrides,
  };
}

async function* toResults(items: WalkResult[]): AsyncGenerator<WalkResult> {
  for (const item of items) {
    await Promise.resolve(); // genuinely async, matching what a real WalkResult stream is
    yield item;
  }
}

describe('aggregateSchema', () => {
  it('reflects presence count and type-union across two lines sharing a type', async () => {
    const lineA = parsedLine(
      { type: 'user', version: '2.1.9', message: { role: 'user', content: 'hello' } },
      { lineNumber: 1 },
    );
    const lineB = parsedLine(
      { type: 'user', version: '2.1.10', message: { role: 'user', content: ['block1', 'block2'] }, isSidechain: true },
      { lineNumber: 2 },
    );

    const { model } = await aggregateSchema(toResults([lineA, lineB]));

    const userType = model.types.user;
    expect(userType.sampleCount).toBe(2);
    expect(userType.firstSeenVersion).toBe('2.1.9');
    expect(userType.lastSeenVersion).toBe('2.1.10');
    // Present on only one of the two lines.
    expect(userType.fields.isSidechain).toEqual({
      types: ['boolean'],
      presentCount: 1,
      firstSeenVersion: '2.1.10',
      lastSeenVersion: '2.1.10',
    });
    // Present on both lines, but with a different JS typeof each time (string vs array).
    expect(userType.fields['message.content'].presentCount).toBe(2);
    expect(userType.fields['message.content'].types).toEqual(['object', 'string']);
  });

  it('routes a line with no `type` at all into unknownTypes instead of dropping it', async () => {
    const untyped = parsedLine({ version: '2.1.9', someField: 'x' });

    const { model } = await aggregateSchema(toResults([untyped]));

    expect(model.types).toEqual({});
    const bucket = model.unknownTypes['(no type)'];
    expect(bucket.sampleCount).toBe(1);
    expect(bucket.fields.someField.presentCount).toBe(1);
  });

  it('buckets by type:subtype rather than by type alone when subtype is present', async () => {
    const line = parsedLine({ type: 'system', subtype: 'init', version: '2.1.9' });

    const { model } = await aggregateSchema(toResults([line]));

    expect(model.types['system:init'].sampleCount).toBe(1);
    expect(model.types.system).toBeUndefined();
  });

  it('collapses array contents onto a single [] path segment instead of per-index paths', async () => {
    const line = parsedLine({
      type: 'array-test',
      items: [{ name: 'first' }, { name: 'second', extra: true }],
    });

    const { model } = await aggregateSchema(toResults([line]));

    const fields = model.types['array-test'].fields;
    expect(fields['items.[].name']).toBeDefined();
    expect(fields['items.[].extra']).toBeDefined();
    expect(fields['items.0.name']).toBeUndefined();
    expect(fields['items.1.name']).toBeUndefined();
    // Two array elements within one line still count as one line, not two.
    expect(fields['items.[].name'].presentCount).toBe(1);
  });

  it('stops recording field paths past the depth cap', async () => {
    const line = parsedLine({
      type: 'deep-test',
      a: { b: { c: { d: { e: { f: 'too-deep' } } } } },
    });

    const { model } = await aggregateSchema(toResults([line]));

    const fields = model.types['deep-test'].fields;
    expect(fields['a.b.c.d.e']).toBeDefined();
    expect(fields['a.b.c.d.e.f']).toBeUndefined();
  });

  it('counts ParseError results separately without letting them contribute fields', async () => {
    const badLine = parseError({ lineNumber: 7, message: 'Unexpected token' });
    const goodLine = parsedLine({ type: 'user', version: '2.1.9' }, { lineNumber: 8 });

    const { model, parseErrors } = await aggregateSchema(toResults([badLine, goodLine]));

    expect(parseErrors).toEqual([badLine]);
    expect(model.types.user.sampleCount).toBe(1);
  });

  it('collapses a content-derived object key (e.g. AskUserQuestion answers) onto [dynamic-key] instead of leaking it into the path', async () => {
    const question = 'Is this a real question with spaces and a question mark?';
    const line = parsedLine({
      type: 'user',
      toolUseResult: { answers: { [question]: 'yes' } },
    });

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.user.fields);
    expect(paths).toContain('toolUseResult.answers.[dynamic-key]');
    expect(paths.some((path) => path.includes(question))).toBe(false);
    expect(paths.some((path) => path.includes('?'))).toBe(false);
    expect(paths.some((path) => path.includes(' '))).toBe(false);
  });

  it('leaves ordinary schema-like field paths exactly as before this fix', async () => {
    const line = parsedLine({
      type: 'user',
      message: { role: 'user', content: { text: 'hello there' } },
    });

    const { model } = await aggregateSchema(toResults([line]));

    const fields = model.types.user.fields;
    expect(Object.keys(fields).sort()).toEqual(
      ['type', 'message', 'message.role', 'message.content', 'message.content.text'].sort(),
    );
    expect(fields['message.content.text']).toEqual({
      types: ['string'],
      presentCount: 1,
      firstSeenVersion: '',
      lastSeenVersion: '',
    });
  });
});

// Sibling top-level describes (not nested in the one above) so their line count doesn't push
// that describe past this repo's max-lines-per-function limit.
describe('aggregateSchema — Object.prototype member names as keys (Finding A)', () => {
  // Each of these looks like a plain identifier but is really an inherited Object.prototype
  // member — used as an ordinary object key in an aggregated line, it must collapse onto
  // [dynamic-key] like any other unsafe key, not crash the merge (`path in base` resolving
  // to the inherited built-in) and not get recorded as a literal field path.
  it.each([
    'constructor',
    'toString',
    '__proto__',
    'hasOwnProperty',
    'valueOf',
    'isPrototypeOf',
    'toLocaleString',
    'propertyIsEnumerable',
  ])(
    'collapses an Object.prototype member name (%j) used as a key instead of crashing the aggregator',
    async (protoKey) => {
      const line = parsedLine({ type: 'user', toolUseResult: { status: 'success', [protoKey]: 'x' } });

      const { model } = await aggregateSchema(toResults([line, line]));

      const paths = Object.keys(model.types.user.fields);
      expect(paths).toContain('toolUseResult.[dynamic-key]');
      expect(paths).not.toContain(`toolUseResult.${protoKey}`);
      expect(model.types.user.sampleCount).toBe(2);
    },
  );
});

describe('aggregateSchema — known dynamic-key containers (Finding B)', () => {
  // A bare, punctuation-free real value (e.g. the tracked filename `LICENSE`, observed for
  // real in the committed src/generated/transcriptShapes.ts before this fix) passes
  // isSchemaLikeKey on shape alone, but every child of a known dynamic-key-map container
  // must collapse onto [dynamic-key] regardless of its own shape.
  it.each([
    'answers',
    'trackedFileBackups',
    'artifacts',
    '_meta',
    'wireToolInputs',
    'wireIngestContext',
    'structuredContent',
    'properties',
    'response',
    'args',
  ])(
    'collapses a bare, identifier-shaped child key under the known dynamic-key container %j onto [dynamic-key]',
    async (containerKey) => {
      const line = parsedLine({ type: 'user', [containerKey]: { LICENSE: 'real tracked content' } });

      const { model } = await aggregateSchema(toResults([line]));

      const paths = Object.keys(model.types.user.fields);
      expect(paths).toContain(`${containerKey}.[dynamic-key]`);
      expect(paths).not.toContain(`${containerKey}.LICENSE`);
    },
  );

  // Finding C, end-to-end: Claude Code 2.1.270+ mints a fresh toolu_ id key under
  // wireToolInputs on every tool call. Without this fix that would mint ~3 new field paths
  // per call (quadratic schema:generate) instead of collapsing onto one shared path.
  it('collapses an opaque per-call id under wireToolInputs instead of minting a new field path per tool call', async () => {
    const line = parsedLine({
      type: 'assistant',
      wireToolInputs: { toolu_01AbCdEfGhIjKlMnOpQrStUv: { command: 'ls', description: 'list files' } },
    });

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.assistant.fields);
    expect(paths).toContain('wireToolInputs.[dynamic-key]');
    expect(paths.some((path) => path.includes('toolu_'))).toBe(false);
  });

  // The array branch used to drop ctx.forceDynamicKey when recursing into elements, so a
  // container whose value is an array of maps leaked its real keys — the array boundary itself
  // (walkValue's Array.isArray branch, reached before the object-key loop that checks
  // forceDynamicKey) never carried the flag onto each element's own context.
  it('collapses a dynamic-key container child even when the container value is an array of maps', async () => {
    const line = parsedLine({ type: 'user', answers: [{ LICENSE: 'real tracked content' }] });

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.user.fields);
    expect(paths).toContain('answers.[].[dynamic-key]');
    expect(paths).not.toContain('answers.[].LICENSE');
  });
});

// Sibling top-level describe (not nested above) so its line count doesn't push that describe
// past this repo's max-lines-per-function limit — same reasoning as the Finding A/B/C blocks.
describe('aggregateSchema — Object.prototype member name as a top-level `type` value', () => {
  // The old incident (schemaModel.test.ts's "Object.prototype member names as type-bucket/field
  // keys" describe) was a bare `{"type":"__proto__"}` line crashing a plain-object accumulator
  // keyed directly by `type`. That accumulation now lives in this file's own `foldBucket`
  // (folded straight into a per-run Map, not merged in via mergeSchemaObservations per line) —
  // pin the same guarantee here, on the code path that actually owns it today.
  it.each(['__proto__', 'constructor', 'toString'])(
    'aggregates two lines whose `type` is the Object.prototype member name %j without crashing or corrupting `types`',
    async (protoType) => {
      const firstLine = parsedLine({ type: protoType, version: '2.1.9' }, { lineNumber: 1 });
      const secondLine = parsedLine({ type: protoType, version: '2.1.10' }, { lineNumber: 2 });

      // Two lines sharing the bucket: the first adopts it as-is (foldBucket's `undefined`
      // branch), the second must hit the existing-bucket merge branch instead of silently
      // reading the inherited Object.prototype member as if it were a real bucket.
      const { model } = await aggregateSchema(toResults([firstLine, secondLine]));

      expect(model.types[protoType].sampleCount).toBe(2);
      expect(Object.getPrototypeOf(model.types)).toBe(Object.prototype);
    },
  );
});

// Sibling top-level describe (not nested above) so its line count doesn't push that describe
// past this repo's max-lines-per-function limit — item 2: a third-party tool's own tool_use `input`
// (an MCP server's, here) must collapse onto [dynamic-key], but a built-in tool's `input` (Bash,
// Read, ...) must keep recording its own parameter names, since that can only be judged from the
// sibling `name` field, not from the `input` key itself.
describe('aggregateSchema — MCP tool_use input is opaque, built-in tool input is not', () => {
  function toolUseLine(name: string, input: Record<string, unknown>): Record<string, unknown> {
    return {
      type: 'assistant',
      version: '2.1.11',
      message: { role: 'assistant', content: [{ type: 'tool_use', id: 'toolu_1', name, input }] },
    };
  }

  it('collapses an MCP-minted tool_use block onto message.content.[].input.[dynamic-key]', async () => {
    const line = parsedLine(toolUseLine('mcp__github__create_issue', { repo_owner: 'acme', repo_name: 'widgets' }));

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.assistant.fields);
    expect(paths).toContain('message.content.[].input.[dynamic-key]');
    expect(paths).not.toContain('message.content.[].input.repo_owner');
    expect(paths).not.toContain('message.content.[].input.repo_name');
  });

  it("collapses a StructuredOutput tool_use block — its input is a caller-defined schema, not the tool's own parameters", async () => {
    const line = parsedLine(toolUseLine('StructuredOutput', { someProjectField: 'x', anotherProjectField: 'y' }));

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.assistant.fields);
    expect(paths).toContain('message.content.[].input.[dynamic-key]');
    expect(JSON.stringify(paths)).not.toContain('someProjectField');
  });

  it('collapses the data of a structured_output attachment onto attachment.data.[dynamic-key]', async () => {
    const line = parsedLine({
      type: 'attachment',
      version: '2.1.11',
      attachment: { type: 'structured_output', toolUseID: 'toolu_1', data: { someProjectField: 'x' } },
    });

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.attachment.fields);
    expect(paths).toContain('attachment.data.[dynamic-key]');
    expect(JSON.stringify(paths)).not.toContain('someProjectField');
  });

  it("keeps a built-in tool_use block's own parameter names as literal field paths", async () => {
    const line = parsedLine(toolUseLine('Bash', { command: 'ls', description: 'list files' }));

    const { model } = await aggregateSchema(toResults([line]));

    const paths = Object.keys(model.types.assistant.fields);
    expect(paths).toContain('message.content.[].input.command');
    expect(paths).toContain('message.content.[].input.description');
    expect(paths).not.toContain('message.content.[].input.[dynamic-key]');
  });
});

// Sibling top-level describe (not nested above): Claude Code also writes a standalone
// `call-started` line when a tool call begins, with the call's `name` and `input` at the TOP LEVEL
// of the line — no `message.content[]` wrapper. Those keys go through collectFields' own loop, not
// walkValue's nested one, so that loop needs the same sibling-context guards as walkValue.
describe('aggregateSchema — call-started tool input at the top level of the line', () => {
  /** Field paths recorded for one call-started line. */
  async function callStartedPaths(name: string, input: Record<string, unknown>): Promise<string[]> {
    const line = parsedLine({ type: 'call-started', toolUseId: 'toolu_1', name, input });

    const { model } = await aggregateSchema(toResults([line]));

    return Object.keys(model.types['call-started'].fields);
  }

  it('collapses an MCP-minted call-started line onto input.[dynamic-key]', async () => {
    const paths = await callStartedPaths('mcp__demo__create_thing', { repo_owner: 'x', issue_body: [{ id: 'y' }] });

    expect(paths).toContain('input.[dynamic-key]');
    expect(paths).not.toContain('input.repo_owner');
    expect(paths.some((path) => path.startsWith('input.issue_body'))).toBe(false);
  });

  it("collapses a StructuredOutput call-started line — its input is a caller-defined schema, not the tool's own parameters", async () => {
    const paths = await callStartedPaths('StructuredOutput', { someProjectField: 'x' });

    expect(paths).toContain('input.[dynamic-key]');
    expect(JSON.stringify(paths)).not.toContain('someProjectField');
  });

  it("keeps a built-in tool's call-started parameter names as literal field paths", async () => {
    const paths = await callStartedPaths('Bash', { command: 'ls' });

    expect(paths).toContain('input.command');
    expect(paths).not.toContain('input.[dynamic-key]');
  });
});

const MCP_TOOL_NAME = 'mcp__acme__create_thing';
const UNSEEN_LINE_KIND = 'future-call-kind';
const INPUT_DYNAMIC_PATH = `input.${DYNAMIC_KEY_SEGMENT}`;

/** Every field path recorded for one line, whichever bucket (typed or not) it landed in. */
async function recordedPaths(line: Record<string, unknown>): Promise<string[]> {
  const { model } = await aggregateSchema(toResults([parsedLine(line)]));
  return Object.values({ ...model.types, ...model.unknownTypes }).flatMap((bucket) => Object.keys(bucket.fields));
}

// Sibling top-level describe (not nested above): a tool call is recognised by its own `name`, never
// by the `type` of the line that carries it. Claude Code keeps adding line kinds that mirror a call
// (`tool_use` block, `call-started`, ...) and a `type` allowlist fails open on the first kind it has
// not heard of — so none of these cases may depend on `type`. (How an unlisted name of any spelling
// fails closed, and what a non-string name does, is unlistedToolInput.test.ts.)
describe('aggregateSchema — tool-call guards are judged from `name`, whatever the line type', () => {
  /** A standalone line carrying a tool call's `name` + `input` at the top level; no `type` key at all when undefined. */
  function standaloneCall(type: string | undefined, name: string, input: Record<string, unknown>) {
    return { ...(type === undefined ? {} : { type }), name, input };
  }

  it.each(['text', UNSEEN_LINE_KIND, undefined])(
    'collapses the input of a standalone MCP-named line of type %j onto input.[dynamic-key]',
    async (type) => {
      const input = { repo_owner: 'x', issue_body: [{ id: 'y' }] };

      const paths = await recordedPaths(standaloneCall(type, MCP_TOOL_NAME, input));

      expect(paths).toContain(INPUT_DYNAMIC_PATH);
      expect(paths.some((path) => path.includes('repo_owner') || path.includes('issue_body'))).toBe(false);
    },
  );

  it('collapses the input of a nested message.content[] block whatever its type', async () => {
    const block = { type: 'text', id: 'toolu_1', name: MCP_TOOL_NAME, input: { repo_owner: 'x' } };

    const paths = await recordedPaths({ type: 'assistant', message: { role: 'assistant', content: [block] } });

    expect(paths).toContain(`message.content.${ARRAY_PATH_SEGMENT}.input.${DYNAMIC_KEY_SEGMENT}`);
    expect(paths).not.toContain('message.content.[].input.repo_owner');
  });

  it('collapses the input of a StructuredOutput line of a type nobody has seen yet', async () => {
    const paths = await recordedPaths(standaloneCall(UNSEEN_LINE_KIND, 'StructuredOutput', { someProjectField: 'x' }));

    expect(paths).toContain(INPUT_DYNAMIC_PATH);
    expect(JSON.stringify(paths)).not.toContain('someProjectField');
  });

  it("keeps a built-in tool's parameter names whatever the line type", async () => {
    const paths = await recordedPaths(standaloneCall(UNSEEN_LINE_KIND, 'Bash', { command: 'ls' }));

    expect(paths).toContain('input.command');
    expect(paths).not.toContain(INPUT_DYNAMIC_PATH);
  });

  it.each(['mcp_server', 'MCP__acme__tool'])(
    'collapses the input names of a record whose name %j is not exactly a built-in tool name',
    async (name) => {
      const paths = await recordedPaths(standaloneCall(UNSEEN_LINE_KIND, name, { command: 'ls' }));

      expect(paths).toContain(INPUT_DYNAMIC_PATH);
      expect(paths).not.toContain('input.command');
    },
  );
});

// Sibling top-level describe (not nested above): `mcpMeta` is a top-level field of a `user` line
// carrying an MCP tool result. Three children are documented (`_meta`, `structuredContent`,
// `structuredContentOmitted`); any other child is whatever the MCP server returned, so its name
// must never reach the schema — even when it looks like a safe identifier.
describe('aggregateSchema — the top-level mcpMeta only keeps its documented children', () => {
  const userPaths = (extra: Record<string, unknown>) => recordedPaths({ type: 'user', ...extra });

  it('collapses a child that looks like a safe identifier and never walks its subtree', async () => {
    const paths = await userPaths({ mcpMeta: { resource_list: { items: [{ repo_owner: 'acme' }] } } });

    expect(paths.filter((path) => path.startsWith('mcpMeta.'))).toEqual(['mcpMeta.[dynamic-key]']);
  });

  it('keeps all three documented children under their own names', async () => {
    const mcpMeta = { _meta: { traceId: 'x' }, structuredContent: { field: 1 }, structuredContentOmitted: true };

    const paths = await userPaths({ mcpMeta });

    expect(paths.filter((path) => path.startsWith('mcpMeta.')).sort()).toEqual([
      'mcpMeta._meta',
      'mcpMeta._meta.[dynamic-key]',
      'mcpMeta.structuredContent',
      'mcpMeta.structuredContent.[dynamic-key]',
      'mcpMeta.structuredContentOmitted',
    ]);
  });

  it('does not touch a nested object that merely happens to be called mcpMeta', async () => {
    const paths = await userPaths({ message: { mcpMeta: { resource_list: 'x' } } });

    expect(paths).toContain('message.mcpMeta.resource_list');
  });

  it('applies the same rule to the elements of an array-valued mcpMeta', async () => {
    const paths = await userPaths({ mcpMeta: [{ resource_list: 1, structuredContentOmitted: false }] });

    expect(paths.filter((path) => path.startsWith('mcpMeta.[].')).sort()).toEqual([
      'mcpMeta.[].[dynamic-key]',
      'mcpMeta.[].structuredContentOmitted',
    ]);
  });
});
