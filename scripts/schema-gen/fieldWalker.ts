import {
  isKnownDynamicKeyContainer,
  isMcpToolUseInputKey,
  isSchemaLikeKey,
  isStructuredOutputPayloadKey,
  isUnknownMcpMetaChild,
  MCP_META_FIELD,
} from './keySafety';
import { FieldObservation } from './schemaModel';

/**
 * Flattens ONE parsed transcript line into its field-path observations — the per-line half of
 * schemaAggregator.ts, which buckets lines by `type` and folds these observations into a
 * `SchemaObservationModel`. Split out of it so the structural safeguards below live in one place,
 * next to the traversal they guard.
 *
 * Field types are recorded as the literal JS `typeof` result (per the plan's "each field's
 * observed JS-typeof union") — `null` and arrays both report as `"object"`, same as `typeof`
 * itself; `Array.isArray`/`isPlainObject` below only decide *recursion* strategy, never what
 * string gets recorded.
 *
 * Structural safeguards keep one pathological line (e.g. a huge `tool_use` payload) from
 * blowing up the field-path space (transcript-schema-gen.md, "Data Shapes"): recursion stops
 * at MAX_FIELD_DEPTH, every array's contents collapse onto one trailing `[]` path segment
 * instead of exploding into per-index paths, and an object key that isn't a plain identifier
 * (see keySafety.ts — e.g. `toolUseResult.answers`, keyed by literal AskUserQuestion question
 * text) collapses onto one trailing `[dynamic-key]` segment instead of leaking its literal text
 * into the path; recursion also stops there, since nothing under an unsafe key can be assumed to
 * be normal structure. A fourth safeguard covers a key that *looks* safe but isn't: every child
 * of a known dynamic-key-map or opaque container field (keySafety.ts's
 * `KNOWN_DYNAMIC_KEY_CONTAINERS`/`OPAQUE_KEY_CONTAINERS`, both fed through the same
 * `isKnownDynamicKeyContainer` check — `answers`, `trackedFileBackups`, `artifacts`, `_meta`,
 * `wireToolInputs`, `wireIngestContext`, `structuredContent`, `properties`) collapses the same
 * way regardless of its own shape, since a short, punctuation-free real value (a tracked
 * filename, a bare-word answer, a third-party tool's own parameter name) would otherwise pass
 * the identifier check and leak through anyway. A fifth, context-dependent safeguard
 * (`isMcpToolUseInputKey`, plus `isStructuredOutputPayloadKey` for a structured-output payload)
 * covers a tool call's `input` field when its sibling `name` was minted by an MCP server (or is
 * `StructuredOutput`). `input` is an ordinary field name every tool call has — a built-in tool's
 * `input` must keep recording its own parameter names normally — so it can't be judged from the
 * key alone, only from the sibling `name` on the same object, whatever the line's `type`: a
 * `message.content[]` tool_use block, a standalone `call-started` line and a line kind Claude
 * Code has not written yet are all covered, and nothing here needs updating for the next one.
 * Nested keys (`walkValue`) and a line's own top-level keys (`collectFields`) both apply it,
 * through `forcesDynamicChildKeys`. A sixth safeguard covers the top-level `mcpMeta`, a
 * documented field whose children are third-party: only its documented children (keySafety.ts's
 * `MCP_META_KNOWN_CHILDREN`) keep their names; every other child collapses onto `[dynamic-key]`
 * even when it looks like a safe identifier, and its subtree is not walked.
 */

/** Top-level fields are depth 1; nesting stops recording once a path reaches this depth. */
const MAX_FIELD_DEPTH = 5;
/** Exported so a baseline re-sanitize pass (generate.ts's committed-observations merge) can
 * collapse a stale literal path onto the exact same placeholders this file emits, instead of
 * re-spelling its own copy that could drift out of sync. */
export const ARRAY_PATH_SEGMENT = '[]';
/** Placeholder for an object key that fails isSchemaLikeKey — mirrors the ARRAY_PATH_SEGMENT
 * convention above, but for a content-derived key instead of an array index. */
export const DYNAMIC_KEY_SEGMENT = '[dynamic-key]';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function newFieldObservation(value: unknown, version: string): FieldObservation {
  return { types: [typeof value], presentCount: 1, firstSeenVersion: version, lastSeenVersion: version };
}

/** Combines two sightings of the *same field path within the same line* — e.g. two elements
 * of the same collapsed `[]` array path. `presentCount` stays 1: it counts lines where the
 * field appeared, not raw occurrences, so a 3-element array must not inflate it to 3. Distinct
 * from schemaModel.ts's `mergeFieldObservation`, which sums `presentCount` across lines. */
function combineSameLineFieldObservations(a: FieldObservation, b: FieldObservation): FieldObservation {
  return {
    types: Array.from(new Set([...a.types, ...b.types])).sort(),
    presentCount: 1,
    firstSeenVersion: a.firstSeenVersion,
    lastSeenVersion: a.lastSeenVersion,
  };
}

// Map, not a plain-object accumulator, throughout this file (and for the type-bucket keys in
// schemaAggregator.ts): a field path or type-bucket key is built from a transcript's own
// key/type text (see walkValue/collectFields below and foldBucket in schemaAggregator.ts), so it
// must never be trusted to avoid colliding with an inherited Object.prototype member name
// (`toString`, `constructor`, ...) — a plain `{}` accumulator would misread
// `path in base` as true via the prototype chain even when `path` was never actually
// recorded, and merge the *inherited built-in* as if it were a real FieldObservation. A `Map`
// has no prototype chain, so this class of bug can't happen here regardless of whether
// keySafety.ts's own guard is correct (defense in depth — two independent reviewers flagged
// this exact accumulator and asked that it not rely on the upstream regex gate alone). Mirrors
// diffLogEntry.ts's sumPresentCountsByTopLevelField / generateFixtures.ts's samplesByBucket,
// the same pattern already used elsewhere in this tree. Object.fromEntries (wherever a Map is
// materialized back to a plain object below) uses CreateDataPropertyOrThrow, not `[[Set]]` — a
// `__proto__` entry always lands as a genuine own property instead of repointing the result's
// prototype (verified), so that materialization step is itself safe regardless of the key.

/** Adds one field observation to a single line's own running Map, combining with whatever's
 * already there via `combineSameLineFieldObservations` (presentCount stays 1 — this is
 * intra-line combination, e.g. two elements of the same collapsed `[]` array path; cross-line
 * combination is `foldBucket`'s job, in schemaAggregator.ts, via schemaModel.ts's
 * `mergeFieldObservation`). Mutates `fields` in place — see `aggregateSchema`'s doc comment
 * (schemaAggregator.ts) for why this module mutates a local accumulator instead of following
 * this repo's usual copy-on-write convention. */
function addField(fields: Map<string, FieldObservation>, path: string, observation: FieldObservation): void {
  const existing = fields.get(path);
  fields.set(path, existing === undefined ? observation : combineSameLineFieldObservations(existing, observation));
}

interface WalkContext {
  path: string;
  depth: number;
  version: string;
  /** Set when this value is itself the value of a known dynamic-key-map container field
   * (KNOWN_DYNAMIC_KEY_CONTAINERS, keySafety.ts) — or an array found anywhere inside one: the
   * array branch below forwards its own ctx.forceDynamicKey unchanged onto every element's ctx,
   * so a container's value being an array of maps (`answers: [{ LICENSE: 'x' }]`) doesn't reset
   * this back to unset at the array boundary. When true and the value being walked is a plain
   * object, every one of that object's own keys collapses onto DYNAMIC_KEY_SEGMENT
   * unconditionally, without ever consulting isSchemaLikeKey — a short, punctuation-free real
   * value (a tracked filename, a bare-word answer) would otherwise pass the identifier-shape
   * regex and leak through even though the field itself is known to be keyed by arbitrary
   * content, not a fixed schema (Finding B). Never needs to propagate INTO a collapsed key's own
   * nested value, though: a key that collapses is never recursed into in the first place, exactly
   * like the ordinary `!isSchemaLikeKey(key)` case below already doesn't recurse. */
  forceDynamicKey?: boolean;
  /** Set on the line's top-level `mcpMeta` value (keySafety.ts's MCP_META_FIELD) — and, like
   * forceDynamicKey, on every array found directly inside it, so an array-valued `mcpMeta` doesn't
   * reset it at the array boundary. When true and the value being walked is a plain object, each
   * of its children outside keySafety.ts's MCP_META_KNOWN_CHILDREN collapses onto
   * DYNAMIC_KEY_SEGMENT however plain-identifier-shaped its name looks: whatever sits beside the
   * documented children is the MCP server's own vocabulary. A documented child gets a fresh ctx
   * without it, which is also what keeps a deeper object that merely happens to be called
   * `mcpMeta` out of the rule. */
  isMcpMetaRoot?: boolean;
}

/** True when the value at `key`, read off `container`, is a map whose own keys must all collapse
 * onto DYNAMIC_KEY_SEGMENT: a known dynamic-key/opaque container by name, or — judged from
 * `container`'s sibling `name` alone (keySafety.ts), whatever the line's `type` — a tool call's
 * `input` when the call was minted by an MCP server, or a structured-output payload. One shared
 * check for `walkValue`'s nested keys AND `collectFields`' top-level ones, so the two can't drift
 * apart: a standalone `call-started` line carries its tool call's `input` at the top level of the
 * line, where only `collectFields` sees it. */
function forcesDynamicChildKeys(container: Record<string, unknown>, key: string): boolean {
  return (
    isKnownDynamicKeyContainer(key) ||
    isMcpToolUseInputKey(container, key) ||
    isStructuredOutputPayloadKey(container, key)
  );
}

/** True when `key`, read off the plain object being walked at `ctx`, must collapse onto
 * DYNAMIC_KEY_SEGMENT instead of recording its own name: the object is a known dynamic-key
 * container (`forceDynamicKey`) whose keys are never trustworthy no matter their shape
 * (Finding B), the key fails the identifier-shape check outright (e.g. AskUserQuestion's
 * `answers`, keyed by the literal question text), or the object is the top-level `mcpMeta` and the
 * key is not one of its documented children (`isMcpMetaRoot`). */
function collapsesChildKey(ctx: WalkContext, key: string): boolean {
  return (
    ctx.forceDynamicKey === true || !isSchemaLikeKey(key) || (ctx.isMcpMetaRoot === true && isUnknownMcpMetaChild(key))
  );
}

/** One value at `ctx.path`, plus (below MAX_FIELD_DEPTH) everything nested inside it — adds
 * directly into `fields` (mutated in place) instead of returning a fresh Record merged by the
 * caller at every recursive step, so a wide/deep single line no longer re-copies its own
 * already-collected fields on every child (see `aggregateSchema`'s doc comment in
 * schemaAggregator.ts). Traversal order (parent path added before its children, in
 * `Object.entries` order) is unchanged from before — schemaAggregator.equivalence.test.ts pins
 * the resulting path order. */
function walkValue(value: unknown, ctx: WalkContext, fields: Map<string, FieldObservation>): void {
  addField(fields, ctx.path, newFieldObservation(value, ctx.version));
  if (ctx.depth >= MAX_FIELD_DEPTH) {
    return;
  }
  if (Array.isArray(value)) {
    const childPath = `${ctx.path}.${ARRAY_PATH_SEGMENT}`;
    for (const element of value) {
      // Forward forceDynamicKey and isMcpMetaRoot unchanged — a known dynamic-key container's
      // value can itself be an array of maps (`answers: [{ LICENSE: 'x' }]`); without this, the
      // array boundary reset them to unset and the map's own keys leaked through this branch (see
      // WalkContext's own doc comment above).
      walkValue(
        element,
        {
          path: childPath,
          depth: ctx.depth + 1,
          version: ctx.version,
          forceDynamicKey: ctx.forceDynamicKey,
          isMcpMetaRoot: ctx.isMcpMetaRoot,
        },
        fields,
      );
    }
    return;
  }
  if (isPlainObject(value)) {
    for (const [key, nested] of Object.entries(value)) {
      if (collapsesChildKey(ctx, key)) {
        // Key is content-derived — it fails the identifier-shape check outright (e.g.
        // AskUserQuestion's `answers`, keyed by the literal question text), or this whole
        // object is a known dynamic-key container (ctx.forceDynamicKey) whose keys are never
        // trustworthy no matter their shape (Finding B), or it is a child of the top-level
        // `mcpMeta` outside its documented set. Either way: collapse it onto a fixed
        // placeholder and record only that a field was present, without recursing into
        // whatever's underneath it.
        addField(fields, `${ctx.path}.${DYNAMIC_KEY_SEGMENT}`, newFieldObservation(nested, ctx.version));
        continue;
      }
      walkValue(
        nested,
        {
          path: `${ctx.path}.${key}`,
          depth: ctx.depth + 1,
          version: ctx.version,
          // `value` here is the CURRENT object being iterated — the container itself for the
          // static name check, and the tool call record for the MCP sibling-context check (see
          // isMcpToolUseInputKey's own doc comment for why that one needs the container).
          forceDynamicKey: forcesDynamicChildKeys(value, key),
        },
        fields,
      );
    }
  }
}

/** Every field path one parsed line records, keyed by its dotted path — the line's own keys are
 * depth 1. Each path folds in everything seen at it on this line (see `addField`). */
export function collectFields(value: Record<string, unknown>, version: string): Record<string, FieldObservation> {
  const fields = new Map<string, FieldObservation>();
  for (const [key, fieldValue] of Object.entries(value)) {
    if (!isSchemaLikeKey(key)) {
      addField(fields, DYNAMIC_KEY_SEGMENT, newFieldObservation(fieldValue, version));
      continue;
    }
    // `value` is the line's own root object, so a top-level `input` is judged against its sibling
    // `name` here exactly as walkValue judges a nested one, and only the line's own top-level
    // `mcpMeta` (not a deeper one) opens the documented-children rule.
    walkValue(
      fieldValue,
      {
        path: key,
        depth: 1,
        version,
        forceDynamicKey: forcesDynamicChildKeys(value, key),
        isMcpMetaRoot: key === MCP_META_FIELD,
      },
      fields,
    );
  }
  return Object.fromEntries(fields);
}
