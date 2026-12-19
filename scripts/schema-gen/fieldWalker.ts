import { ChildKeyPosition, collapsesChildKey, hasOpaqueChildren, MCP_META_FIELD } from './keySafety';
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
 * `isKnownDynamicKeyContainer` check — `answers`, `annotations`, `trackedFileBackups`,
 * `artifacts`, `_meta`, `args`, `wireToolInputs`, `wireIngestContext`, `structuredContent`,
 * `properties`, `response`)
 * collapses the same way regardless of its own shape, since a short, punctuation-free real value
 * (a tracked filename, a bare-word answer, a third-party tool's own parameter name) would
 * otherwise pass the identifier check and leak through anyway. A fifth, context-dependent
 * safeguard (`isUnlistedToolInputKey`, plus `isStructuredOutputPayloadKey` for a structured-output
 * payload) covers a tool call's `input` field unless its sibling `name` is one of Claude Code's own
 * built-in tools (`BUILT_IN_TOOL_NAMES`, builtInTools.ts) — any other string name, `mcp__`-prefixed
 * or bare, fails closed. `input` is an ordinary field name every tool call has — a built-in tool's
 * `input` must keep recording its own parameter names normally — so it can't be judged from the
 * key alone, only from the sibling `name` on the same object, whatever the line's `type`: a
 * `message.content[]` tool_use block, a standalone `call-started` line and any future line kind
 * that carries the same `name` + `input` pair are all covered without a code change. The one
 * guard still keyed on a `type` is a `structured_output` attachment's `data`, which has no
 * sibling `name`. A sixth safeguard covers the top-level `mcpMeta`, a documented field whose
 * children are third-party: only its documented children (keySafety.ts's
 * `MCP_META_KNOWN_CHILDREN`) keep their names; every other child collapses onto `[dynamic-key]`
 * even when it looks like a safe identifier, and its subtree is not walked.
 *
 * Which keys collapse is NOT decided in this file: nested keys (`walkValue`) and a line's own
 * top-level keys (`collectFields`) both ask keySafety.ts's `hasOpaqueChildren` (do this value's
 * own children collapse?) and `collapsesChildKey` (does this child key collapse?) — the same two
 * functions redact.ts calls, so the schema and the public fixtures can't disagree about a key
 * (guardParity.test.ts pins that). This file only tracks where the walk is (`WalkContext`).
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
// (`toString`, `constructor`, ...) — a plain `{}` accumulator would misread `path in base` as
// true via the prototype chain even when `path` was never actually recorded, and merge the
// *inherited built-in* as if it were a real FieldObservation. A `Map` has no prototype chain, so
// this class of bug can't happen here regardless of whether keySafety.ts's own guard is correct
// (defense in depth: this accumulator must not rely on the upstream regex gate alone). Mirrors
// diffLogEntry.ts's sumPresentCountsByTopLevelField / generateFixtures.ts's samplesByBucket, the
// same pattern already used elsewhere in this tree. Object.fromEntries (wherever a Map is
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

/**
 * Where `walkValue` stands: the value at `path`, `depth` levels down, plus the two
 * `ChildKeyPosition` flags (keySafety.ts) that tell `collapsesChildKey` which of this value's own
 * keys may stay literal. A plain object's keys are judged by those flags alone — never by a rule
 * of this file's own.
 *
 * Both flags are forwarded unchanged onto every element of an array found directly inside the
 * value: a container's value can itself be an array of maps (`answers: [{ LICENSE: 'x' }]`, or an
 * `mcpMeta` that is an array), and resetting the flags at the array boundary would let the map's
 * own keys leak. They never travel INTO a child's own nested value: a key that collapses is never
 * recursed into, and a documented `mcpMeta` child gets a fresh position — which is also what
 * keeps a deeper object that merely happens to be called `mcpMeta` out of the rule.
 */
interface WalkContext extends ChildKeyPosition {
  path: string;
  depth: number;
  version: string;
}

/** The line's own root object: not an opaque container and not `mcpMeta`, so only the
 * identifier-shape rule applies to its keys. */
const LINE_ROOT: ChildKeyPosition = {};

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
      // `...ctx` forwards both ChildKeyPosition flags onto the element (see WalkContext).
      walkValue(element, { ...ctx, path: childPath, depth: ctx.depth + 1 }, fields);
    }
    return;
  }
  if (isPlainObject(value)) {
    for (const [key, nested] of Object.entries(value)) {
      if (collapsesChildKey(key, ctx)) {
        // Content-derived key (see collapsesChildKey): collapse it onto a fixed placeholder and
        // record only that a field was present, without recursing into whatever's underneath it.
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
          // static name check, and the tool call record for the sibling-`name` check (see
          // hasOpaqueChildren / isUnlistedToolInputKey in keySafety.ts for why that one needs it).
          forceDynamicKey: hasOpaqueChildren(value, key),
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
    if (collapsesChildKey(key, LINE_ROOT)) {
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
        forceDynamicKey: hasOpaqueChildren(value, key),
        isMcpMetaRoot: key === MCP_META_FIELD,
      },
      fields,
    );
  }
  return Object.fromEntries(fields);
}
