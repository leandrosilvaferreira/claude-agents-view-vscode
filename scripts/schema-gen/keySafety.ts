/**
 * Decides whether an object key is safe to keep literally — as a schema field-path segment
 * (fieldWalker.ts) or as a fixture's JSON key (redact.ts) — versus one that must be treated
 * as untrusted, content-derived text.
 *
 * Every currently-known real transcript key is a short, plain JS identifier (`type`, `message`,
 * `toolUseResult`, `cwd`, ...). The one confirmed counterexample is `toolUseResult.answers`
 * (the `AskUserQuestion` tool's answer map), whose keys are the literal question text — real,
 * often sensitive, free-form prose, not a fixed field name. `isSchemaLikeKey` exists to catch
 * that shape (and any future field with the same problem) before a key's own text — not just
 * its value — ends up in a generated artifact.
 *
 * Five known gaps in judging a key by shape alone, all closed by what's below:
 *  - A key can look like a plain identifier (pass `SCHEMA_LIKE_KEY`) yet still be an inherited
 *    `Object.prototype` member name (`constructor`, `toString`, `__proto__`, ...) — dangerous
 *    downstream via `key in obj`/`obj[key]` reads and writes. `isSchemaLikeKey` itself rejects
 *    these; see `isObjectPrototypeMember`.
 *  - A key can look like a plain identifier, and not be an `Object.prototype` member, yet still
 *    be an opaque id minted fresh on every tool call (`toolu_…`, `srvtoolu_…`, `msg_…`) rather
 *    than a fixed field name — e.g. Claude Code 2.1.270+'s `wireToolInputs` and 2.1.272+'s
 *    `wireIngestContext`, both maps keyed by tool_use id, mint ~3 new field paths *per tool
 *    call* (94,004 paths observed on a full corpus pull before this fix — quadratic
 *    schema:generate, since each new path also grows every future merge). `isSchemaLikeKey`
 *    itself rejects these too; see `OPAQUE_ID_KEY`.
 *  - A key can look like a plain identifier yet still be real, untrusted *content* — e.g. a
 *    tracked filename (`LICENSE`) or a bare-word answer label — when it comes from a field
 *    that's known to be a dynamic-key map rather than a fixed schema. `isSchemaLikeKey` can't
 *    detect this by shape at all; callers must additionally check the key's *container*
 *    (`isKnownDynamicKeyContainer`, reached through `hasOpaqueChildren`) before trusting any of
 *    its children. See `KNOWN_DYNAMIC_KEY_CONTAINERS` and `OPAQUE_KEY_CONTAINERS`.
 *  - A key can be a normal, safe, widely-shared field name (`input`) whose value is only
 *    untrusted third-party content *sometimes* — depending on a SIBLING field's value, not on
 *    the key or its container at all. A tool call's `input` holds the tool's own parameter names,
 *    and only Claude Code's own built-in tools (`BUILT_IN_TOOL_NAMES`: Bash's `command`, Read's
 *    `file_path`) have a vocabulary this repo can vouch for. Every other tool chose its own — an
 *    MCP server's `mcp__<server>__<tool>`, a bare MCP-connector tool name, a name the model made
 *    up — so the rule is a positive list on the sibling `name` that FAILS CLOSED: a string `name`
 *    outside the list collapses `input`. Recognising the third-party side instead (the `mcp__`
 *    prefix) failed open on every spelling it did not know. The call is recognised by that `name`
 *    alone, whatever the `type` of the line that carries it — a `message.content[]` tool_use
 *    block, a standalone `call-started` line, or a line kind Claude Code has not written yet. A
 *    `type` allowlist fails open on the first kind it does not list (Claude Code 2.1.353's
 *    `call-started` leaked MCP parameter names exactly that way); a name check does not. Neither
 *    `isSchemaLikeKey` nor `isKnownDynamicKeyContainer` can see a sibling field, so this needs
 *    its own check; see `isUnlistedToolInputKey`.
 *  - A key can name a documented field whose CHILDREN are third-party: the top-level `mcpMeta`
 *    of a `user` line that carries an MCP tool result. Only three children are documented
 *    (`_meta`, `structuredContent`, `structuredContentOmitted`); any other one is a name the MCP
 *    server chose, however much it looks like a plain identifier (`resource_list`), so
 *    `isSchemaLikeKey` accepts it and no container name marks it. Callers judge it against an
 *    allowlist instead; see `MCP_META_KNOWN_CHILDREN` and `isUnknownMcpMetaChild`.
 *
 * These checks are not meant to be combined by hand: `hasOpaqueChildren` and `collapsesChildKey`
 * (bottom of this file) are the ONE composition of them for a parsed line, and fieldWalker.ts and
 * redact.ts both call it. (sanitizeBaseline.ts judges flattened field PATHS, which carry no
 * container, so it composes the name-based checks per segment itself.) The 2.1.353 `call-started`
 * leak came from two sibling code paths drifting apart (`walkValue` knew a guard that
 * `collectFields` did not), and a rule that only the redactor owns would reach the public fixtures
 * while every per-module test stays green — so a new rule is added here, once, and
 * guardParity.test.ts feeds the same lines through both modules to prove they still agree. That
 * matrix is example-based: add a case there for every new rule.
 */

import { BUILT_IN_TOOL_NAMES } from './builtInTools';

/**
 * Matches a plain JS identifier: starts with a letter, `_`, or `$`, followed by up to 63 more
 * word characters (64 total — comfortably above every real field name in this codebase, e.g.
 * `firstSeenVersion`, while still bounding the pathological case of an arbitrarily long string
 * being used as a key). A space, `?`, `.`, `,`, or any punctuation beyond `_`/`$` fails
 * immediately — exactly the shape of a free-text question used as a key.
 */
const SCHEMA_LIKE_KEY = /^[A-Za-z_$][A-Za-z0-9_$]{0,63}$/;

/**
 * `Object.prototype`'s own member names (`constructor`, `toString`, `__proto__`,
 * `hasOwnProperty`, ...) are themselves plain JS identifiers, so `SCHEMA_LIKE_KEY` alone
 * accepts them — but every plain `{}` inherits them, so a downstream `key in obj` /
 * `obj[key]` read (schemaModel.ts, fieldWalker.ts) silently resolves to the *inherited*
 * built-in instead of "not present", and `obj[key] = ...` for `key === '__proto__'`
 * specifically repoints the object's own prototype instead of creating a property (redact.ts).
 * Checked dynamically against the real `Object.prototype` (not a hardcoded name list) so it
 * automatically covers every current member — verified: `constructor`, `__defineGetter__`,
 * `__defineSetter__`, `hasOwnProperty`, `__lookupGetter__`, `__lookupSetter__`,
 * `isPrototypeOf`, `propertyIsEnumerable`, `toString`, `valueOf`, `__proto__`,
 * `toLocaleString` — and any the engine adds later.
 */
function isObjectPrototypeMember(key: string): boolean {
  return Object.hasOwn(Object.prototype, key);
}

/**
 * Opaque per-call ids used as map keys — the Anthropic API id family (`toolu_01…`, `srvtoolu_01…`,
 * `msg_01…`, `req_01…`) and its Bedrock/Vertex-routed variants (`toolu_bdrk_01…`, `toolu_vrtx_01…`,
 * `msg_bdrk_01…`): lowercase prefix, an optional lowercase infix (`bdrk`/`vrtx`), one final `_`,
 * ≥16-char base62 body with a digit. Passes SCHEMA_LIKE_KEY yet is minted per tool call: Claude
 * Code 2.1.270+ `wireToolInputs` / 2.1.272+ `wireIngestContext` are maps keyed by tool_use id
 * (~3 new paths per call → quadratic schema:generate). Judged by shape, so the next map keyed by
 * this id family — Bedrock/Vertex included — is caught without first being listed. Validated
 * against 20,460 real committed keys: still matches only wireToolInputs/wireIngestContext
 * children. Real field names never match: snake_case has several `_` or a short tail.
 */
const OPAQUE_ID_KEY = /^[a-z]{2,16}(?:_[a-z]{2,8})?_(?=[A-Za-z0-9]*[0-9])[A-Za-z0-9]{16,}$/;

export function isSchemaLikeKey(key: string): boolean {
  return SCHEMA_LIKE_KEY.test(key) && !isObjectPrototypeMember(key) && !OPAQUE_ID_KEY.test(key);
}

/**
 * Field names whose *value* is known to be a map keyed by arbitrary CONTENT — a literal
 * question, a tracked filename, an artifact id/name — not a fixed set of schema field names,
 * even though an individual key inside it can still look like a plain identifier and pass
 * `isSchemaLikeKey` above (a short, punctuation-free real value: a tracked filename like
 * `LICENSE`, a bare-word answer label, ...). `isSchemaLikeKey` only judges a key's *shape*; it
 * has no way to know a key came from one of these containers, so the walker/redactor must check
 * this (via `isKnownDynamicKeyContainer`, which also covers `OPAQUE_KEY_CONTAINERS` below, and
 * which `hasOpaqueChildren` at the bottom of this file starts from) before trusting any child
 * key of one of these fields. Deliberately a small,
 * explicit, easy-to-extend list, not a claim of completeness — grow it as new dynamic-key-map
 * fields are found in the real corpus.
 */
export const KNOWN_DYNAMIC_KEY_CONTAINERS: ReadonlySet<string> = new Set([
  'answers', // toolUseResult.answers — AskUserQuestion's answer map, keyed by question text
  'annotations', // toolUseResult.annotations — AskUserQuestion's map, keyed by question text like answers
  'trackedFileBackups', // snapshot.trackedFileBackups — keyed by the real tracked filename
  'artifacts', // keyed by an artifact id/name
  '_meta', // mcpMeta._meta — MCP metadata map, keyed by arbitrary MCP-defined keys
  // `input.args` of the built-in Skill / Workflow tools — a free-form map of the caller's own
  // argument names (a Workflow run's `args` is an object keyed by whatever its author declared;
  // a Skill's is a plain string today). The built-in's `input` keeps its own parameter names
  // literal, so without this entry the children of `args` would be recorded one by one.
  'args',
]);

/**
 * Field names whose value is OPAQUE at every depth, not just its own direct children — an
 * id-keyed or third-party-schema-keyed subtree where everything nested inside is untrusted,
 * arbitrarily deep content the caller must never assume any structure for:
 *  - `wireToolInputs` / `wireIngestContext` — maps keyed by tool_use id, whose value is that
 *    tool's own, arbitrarily shaped input object (Claude Code 2.1.270+/2.1.272+).
 *  - `structuredContent` — an MCP server's own result shape (`user.mcpMeta.structuredContent`).
 *  - `properties` — a JSON-Schema properties map (`attachment.tools[].schema.input_schema.
 *    properties`, `attachment.entries[].input_schema.properties`): keyed by a tool's own
 *    parameter names, which can nest ANOTHER `properties` map for an object-typed parameter.
 *    Verified against the real corpus (5,874 files / ~1.67M lines, 2026-09-21): every
 *    `properties` object found lives at one of those two paths and is either empty or matches a
 *    JSON-Schema property-definition shape (`type`/`description`/`enum`/`items`/`anyOf`/
 *    `oneOf`) — no other use of a `properties` key exists in the scanned corpus.
 *  - `response` — `attachment.response`, which pairs with `attachment.toolName`: an object, empty
 *    in every real line so far, whose nested `hookSpecificOutput.updatedMCPToolOutput` would
 *    carry an MCP tool's own result shape. Left literal, it would record
 *    `attachment.response.hookSpecificOutput.updatedMCPToolOutput.<key>` on the first line that
 *    fills it.
 *
 * Mechanically this feeds the exact same `isKnownDynamicKeyContainer` check as
 * `KNOWN_DYNAMIC_KEY_CONTAINERS` above (the walker never recurses past a collapsed key either
 * way, so both already fully collapse in practice) — kept as its own, explicitly-named set so
 * the "opaque at every depth" guarantee for third-party-schema fields is documented and
 * reviewable on its own, not an incidental side effect of the walker's non-recursion.
 */
export const OPAQUE_KEY_CONTAINERS: ReadonlySet<string> = new Set([
  'wireToolInputs',
  'wireIngestContext',
  'structuredContent',
  'properties',
  'response',
]);

export function isKnownDynamicKeyContainer(key: string): boolean {
  return KNOWN_DYNAMIC_KEY_CONTAINERS.has(key) || OPAQUE_KEY_CONTAINERS.has(key);
}

/**
 * True when `key` is the `input` of a tool call whose `name` is a string outside
 * `BUILT_IN_TOOL_NAMES` (builtInTools.ts) or that names an MCP `server_name` — an MCP server's
 * `mcp__<server>__<tool>`, a bare MCP-connector tool name, a name the model made up, a built-in
 * nobody has listed yet. Such a tool
 * defines its own parameter names — exactly as untrusted/third-party as `structuredContent`'s
 * fields — but `input` is an ordinary field name every tool call has, including a BUILT-IN
 * tool's (Bash's `command`, Read's `file_path`), whose own parameter names must keep recording
 * normally. That makes this judgeable only from a SIBLING field's value (`name`), never from
 * `key`'s own name or shape the way `isKnownDynamicKeyContainer`/`isSchemaLikeKey` above can — so
 * callers pass the object `key` was read from as `container` alongside `key` itself.
 *
 * FAILS CLOSED: the list names the vouched-for side, so a spelling nobody has met collapses
 * instead of leaking (a check on the third-party side, the `mcp__` prefix, would miss every bare
 * name). The match is exact and case-sensitive. A record whose `name` is not a string (or that
 * has none) is no tool call this rule can judge: its `input` is an ordinary field.
 *
 * One more sibling overrides the list: a string `server_name`. The API's MCP connector writes an
 * `mcp_tool_use` block with the server in `server_name` and only the server's own BARE tool name
 * in `name`, and that name can equal a built-in's (`Bash`); the name alone cannot clear it, so a
 * string `server_name` collapses `input` whatever `name` says (even a missing one). A
 * `server_name` that is not a string marks nothing.
 *
 * Judged from the siblings alone, whatever the line's `type`: a `message.content[]` tool_use
 * block, a standalone `call-started` line, an `mcp_tool_use` block and a line kind Claude Code
 * has not written yet all carry the same `name` + `input` pair, and a `type` allowlist fails open
 * on the first kind it does not list.
 */
export function isUnlistedToolInputKey(container: Record<string, unknown>, key: string): boolean {
  if (key !== 'input') {
    return false;
  }
  if (typeof container.server_name === 'string') {
    return true;
  }
  return typeof container.name === 'string' && !BUILT_IN_TOOL_NAMES.has(container.name);
}

const STRUCTURED_OUTPUT_TOOL_NAME = 'StructuredOutput';
const STRUCTURED_OUTPUT_ATTACHMENT_TYPE = 'structured_output';

/**
 * True when `key` holds the caller-defined result of a structured-output request: the `input` of
 * the built-in `StructuredOutput` tool call (recognised by its sibling `name`, whatever the line's
 * `type` — see `isUnlistedToolInputKey`), or the `data` of the `structured_output` attachment that
 * echoes it (workflow and subagent runs; both shapes predate 2.1.280). Both are a JSON
 * schema someone else wrote, so their field names are project vocabulary — a real run added about
 * 25 business-domain names of a private project to the committed observations and
 * TypeScript reference, though every value was redacted. Like isUnlistedToolInputKey above, `input`
 * and `data` are ordinary field names elsewhere (Bash's own parameters, other attachments), so
 * this is judgeable only from a SIBLING field (`name` for `input`, `type` for the attachment's
 * `data`), never from `key` alone.
 *
 * `StructuredOutput` is not in `BUILT_IN_TOOL_NAMES`, so `isUnlistedToolInputKey` already collapses
 * its `input`; the `input` branch stays anyway, so that listing the name some day (it IS a Claude
 * Code tool) could not un-collapse a caller-defined schema.
 *
 * The `data` branch is the one guard in this file that is still keyed on a `type`: that attachment
 * has no sibling `name` to key on, so a different attachment type that carried the same payload
 * would need its own entry here.
 */
export function isStructuredOutputPayloadKey(container: Record<string, unknown>, key: string): boolean {
  if (key === 'input') {
    return container.name === STRUCTURED_OUTPUT_TOOL_NAME;
  }
  return key === 'data' && container.type === STRUCTURED_OUTPUT_ATTACHMENT_TYPE;
}

/** The top-level line field that carries an MCP tool result's metadata (`user` lines). */
export const MCP_META_FIELD = 'mcpMeta';

/**
 * The only children of the top-level `MCP_META_FIELD` object that are documented. `_meta` and
 * `structuredContent` are also opaque containers (`KNOWN_DYNAMIC_KEY_CONTAINERS` /
 * `OPAQUE_KEY_CONTAINERS`), so their own children collapse by name; `structuredContentOmitted` is
 * a plain flag. Every other child is a name the MCP server chose, and shape alone cannot tell it
 * from a field name (`resource_list` passes `isSchemaLikeKey`), so this is an allowlist, not a
 * denylist: an unknown child collapses, and growing the set is a reviewed decision —
 * keySafety.test.ts pins the exact members.
 */
export const MCP_META_KNOWN_CHILDREN: ReadonlySet<string> = new Set([
  '_meta',
  'structuredContent',
  'structuredContentOmitted',
]);

/**
 * True when `key`, read off the top-level `MCP_META_FIELD` object, is not one of its documented
 * children (`MCP_META_KNOWN_CHILDREN`) and must be treated like a dynamic-key map's key. Only the
 * child name is judged here; whether the object being walked IS the top-level `mcpMeta` is each
 * caller's own call, since each one tracks its position differently (fieldWalker.ts via a
 * walk flag, redact.ts via key + depth, sanitizeBaseline.ts via the first path segment) — a nested
 * object that merely happens to be called `mcpMeta` is none of this rule's business.
 * fieldWalker.ts and redact.ts hand that position to `collapsesChildKey` below instead of calling
 * this directly; sanitizeBaseline.ts, which only has flattened paths, calls it itself.
 */
export function isUnknownMcpMetaChild(key: string): boolean {
  return !MCP_META_KNOWN_CHILDREN.has(key);
}

/**
 * True when the value at `key`, read off `container`, is a map whose OWN child keys are all
 * untrusted content: a known dynamic-key/opaque container by NAME (`isKnownDynamicKeyContainer`),
 * or — judged from `container`'s sibling fields, whatever the line's `type` — the `input` of a
 * tool call that is not a listed built-in (`isUnlistedToolInputKey`) or a structured-output
 * payload (`isStructuredOutputPayloadKey`). `container` is the object `key` was read from; with
 * none, only the name rule can apply. The result becomes the `forceDynamicKey` of the walker's
 * next `ChildKeyPosition`.
 */
export function hasOpaqueChildren(container: Record<string, unknown> | undefined, key: string): boolean {
  return (
    isKnownDynamicKeyContainer(key) ||
    (container !== undefined &&
      (isUnlistedToolInputKey(container, key) || isStructuredOutputPayloadKey(container, key)))
  );
}

/**
 * Where a walker stands when it judges the child keys of ONE plain object: the two facts, besides
 * the child key itself, that decide whether a key may stay literal. fieldWalker.ts (a walk
 * context) and redact.ts (key + depth + parent) each track them their own way and hand them to
 * `collapsesChildKey`, so neither can grow its own variant of the rule.
 */
export interface ChildKeyPosition {
  /** The object being iterated is an opaque container (`hasOpaqueChildren` says so about its own
   * key): ALL of its keys collapse however plain-identifier-shaped they look — a tracked filename
   * (`LICENSE`), a bare-word answer or a third-party parameter name would otherwise pass
   * `isSchemaLikeKey`. */
  forceDynamicKey?: boolean;
  /** The object being iterated is the line's own top-level `mcpMeta` (not a deeper object that
   * merely shares the name): only its documented children (`MCP_META_KNOWN_CHILDREN`) may stay
   * literal. */
  isMcpMetaRoot?: boolean;
}

/**
 * The one per-child verdict: true when `childKey`, read off the plain object described by
 * `position`, must be treated as untrusted content — recorded as `[dynamic-key]` (fieldWalker.ts)
 * or replaced by a `Sample key N` placeholder (redact.ts) — instead of kept literally. That is the
 * case when the object is an opaque container, when the key fails the identifier-shape check
 * outright (`isSchemaLikeKey`: free text, opaque ids, Object.prototype names), or when it is an
 * undocumented child of the top-level `mcpMeta`.
 */
export function collapsesChildKey(childKey: string, position: ChildKeyPosition): boolean {
  return (
    position.forceDynamicKey === true ||
    !isSchemaLikeKey(childKey) ||
    (position.isMcpMetaRoot === true && isUnknownMcpMetaChild(childKey))
  );
}
