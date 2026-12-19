import { ParseError, WalkResult } from './corpusWalker';
import { collectFields } from './fieldWalker';
import {
  compareVersions,
  mergeFieldObservation,
  mergeTypeHeader,
  FieldObservation,
  SchemaObservationModel,
  TypeObservation,
} from './schemaModel';

// Re-exported so the path placeholders keep the import site sanitizeBaseline.ts has always used.
export { ARRAY_PATH_SEGMENT, DYNAMIC_KEY_SEGMENT } from './fieldWalker';

/**
 * Consumes the corpus walker's per-line stream (see corpusWalker.ts, T6) and groups it into
 * a `SchemaObservationModel` (see schemaModel.ts, T5) for a single run (see
 * transcript-schema-gen.md, T7). The CLI orchestrator (T11) is the one that loads the prior
 * committed `schema-observations.json` and merges this run's result on top via
 * `mergeSchemaObservations` — this module builds its own run's result independently (see
 * `aggregateSchema`'s own doc comment for how) and is never handed a prior model to start from.
 *
 * Bucketing: a line lands under `types["<type>"]` or `types["<type>:<subtype>"]` when its
 * `type` field is a non-empty string; a line with no usable `type` (missing, non-string, or
 * empty) lands under `unknownTypes[UNKNOWN_TYPE_KEY]` instead of being dropped.
 *
 * How one line's fields are recorded — the `typeof` per field path, the depth cap, the `[]` and
 * `[dynamic-key]` collapses and every key-safety guard — lives in fieldWalker.ts; this file only
 * buckets lines and folds their observations together.
 */

/** Bucket key for a line whose `type` isn't a usable non-empty string — parenthesized so it
 * can never collide with a real `type` value (those look like plain identifiers). */
const UNKNOWN_TYPE_KEY = '(no type)';

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function extractVersion(value: Record<string, unknown>): string {
  return nonEmptyString(value.version) ?? '';
}

/** `type` alone, or `type:subtype` when `subtype` is also a non-empty string (e.g. system
 * messages) — `undefined` when the line has no usable `type` at all. */
function typeBucketKey(value: Record<string, unknown>): string | undefined {
  const type = nonEmptyString(value.type);
  if (type === undefined) {
    return undefined;
  }
  const subtype = nonEmptyString(value.subtype);
  return subtype === undefined ? type : `${type}:${subtype}`;
}

/** Builds the single-line `SchemaObservationModel` for one parsed line — exactly one type (or
 * unknownTypes) bucket, `sampleCount: 1`, folded into the running aggregate by `aggregateSchema`
 * below (see its own doc comment for how). `generatedAt` is left `''`: stamping the real run
 * timestamp is the CLI orchestrator's job (T11), not this per-line observation step. */
function observeLine(value: Record<string, unknown>): SchemaObservationModel {
  const version = extractVersion(value);
  const typeObservation: TypeObservation = {
    sampleCount: 1,
    firstSeenVersion: version,
    lastSeenVersion: version,
    fields: collectFields(value, version),
  };
  const bucketKey = typeBucketKey(value);

  return {
    generatedAt: '',
    cliVersionsObserved: version === '' ? [] : [version],
    types: bucketKey === undefined ? {} : { [bucketKey]: typeObservation },
    unknownTypes: bucketKey === undefined ? { [UNKNOWN_TYPE_KEY]: typeObservation } : {},
  };
}

export interface AggregationResult {
  model: SchemaObservationModel;
  /** Malformed lines the walker couldn't parse — counted here so the caller can report them;
   * they contribute no fields to `model`. */
  parseErrors: ParseError[];
}

/** The mutable, per-run counterpart of `TypeObservation` — same fields, except `fields` stays
 * a `Map` kept alive for the whole `aggregateSchema` call instead of a `Record` rebuilt from
 * scratch on every line (see `foldBucket`/`aggregateSchema` below for why). */
interface MutableTypeObservation {
  sampleCount: number;
  firstSeenVersion: string;
  lastSeenVersion: string;
  fields: Map<string, FieldObservation>;
}

function newMutableTypeObservation(observation: TypeObservation): MutableTypeObservation {
  return { ...observation, fields: new Map(Object.entries(observation.fields)) };
}

/** Folds one line's single-bucket observation into a `types`/`unknownTypes` section's running
 * Map. A bucket seen for the first time is adopted as-is (mirrors the old code's
 * `existing === undefined` branch in `mergeTypeBuckets`); otherwise its header merges via the
 * shared `mergeTypeHeader` (schemaModel.ts — also used by `mergeTypeObservation`) and its fields
 * combine via the same `mergeFieldObservation` schemaModel.ts's own field merge uses — just
 * without rebuilding the whole accumulated bucket from scratch on every line. That per-line
 * `new Map(Object.entries(base))` full copy (the old approach, still used for the CLI's
 * committed-file merge) redoes O(bucket size) work on every one of that bucket's future lines,
 * so a bucket that keeps growing (e.g. every `assistant` line) makes the whole run O(lines²)
 * instead of O(lines) — see `aggregateSchema`'s own doc comment below for the full comparison.
 * Maps, not plain objects, because `key` is transcript text — see fieldWalker.ts `addField`. */
function foldBucket(section: Map<string, MutableTypeObservation>, key: string, observation: TypeObservation): void {
  const bucket = section.get(key);
  if (bucket === undefined) {
    section.set(key, newMutableTypeObservation(observation));
    return;
  }
  Object.assign(bucket, mergeTypeHeader(bucket, observation));
  for (const [fieldPath, field] of Object.entries(observation.fields)) {
    const existing = bucket.fields.get(fieldPath);
    bucket.fields.set(fieldPath, existing === undefined ? field : mergeFieldObservation(existing, field));
  }
}

function materializeTypeBuckets(section: Map<string, MutableTypeObservation>): Record<string, TypeObservation> {
  const materialized = new Map<string, TypeObservation>();
  for (const [key, bucket] of section) {
    materialized.set(key, { ...bucket, fields: Object.fromEntries(bucket.fields) });
  }
  return Object.fromEntries(materialized);
}

/**
 * Aggregates one full pass over `results` (typically `walkCorpus()`'s output) into a single
 * `SchemaObservationModel` — value-for-value additive, the same as folding every line through
 * `mergeSchemaObservations` one at a time, just without that approach's cost: `mergeFields`
 * rebuilds a bucket's *entire* field map (`new Map(Object.entries(base))` then
 * `Object.fromEntries`) on every single line that touches it, so a bucket that keeps growing
 * (e.g. every `assistant` line) makes the whole run O(lines²) instead of O(lines). Here, each
 * `types`/`unknownTypes` bucket is instead a `Map` kept alive for the whole run and mutated in
 * place by `foldBucket` — this is the one place in scripts/schema-gen that deliberately mutates
 * a local accumulator instead of following this repo's usual copy-on-write convention, and it's
 * safe to: the `Map`s never escape this function (nothing outside `aggregateSchema` ever holds
 * a reference to them), and the `SchemaObservationModel` actually returned is freshly
 * materialized into plain, immutable `Record`s only once, at the very end, via
 * `materializeTypeBuckets`. Equivalence with the old per-line-merge approach — same resulting
 * model, key order included — is pinned by schemaAggregator.equivalence.test.ts.
 */
export async function aggregateSchema(results: AsyncIterable<WalkResult>): Promise<AggregationResult> {
  const parseErrors: ParseError[] = [];
  const types = new Map<string, MutableTypeObservation>();
  const unknownTypes = new Map<string, MutableTypeObservation>();
  const cliVersionsObserved = new Set<string>();

  for await (const result of results) {
    if (!result.ok) {
      parseErrors.push(result);
      continue;
    }
    const line = observeLine(result.value);
    for (const version of line.cliVersionsObserved) {
      cliVersionsObserved.add(version);
    }
    for (const [key, observation] of Object.entries(line.types)) {
      foldBucket(types, key, observation);
    }
    for (const [key, observation] of Object.entries(line.unknownTypes)) {
      foldBucket(unknownTypes, key, observation);
    }
  }

  const model: SchemaObservationModel = {
    generatedAt: '',
    cliVersionsObserved: Array.from(cliVersionsObserved).sort(compareVersions),
    types: materializeTypeBuckets(types),
    unknownTypes: materializeTypeBuckets(unknownTypes),
  };
  return { model, parseErrors };
}
