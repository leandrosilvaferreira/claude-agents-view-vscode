import * as fs from 'fs';
import * as path from 'path';
import { walkCorpus, WalkProgressCallback } from './corpusWalker';
import { redact } from './redact';

/**
 * Builds the redacted fixture corpus under `src/test/fixtures/schema-corpus/` (see
 * transcript-schema-gen.md, T10): one `.jsonl` file per observed `(type[:subtype])` bucket,
 * holding up to MAX_SAMPLES_PER_BUCKET raw sample lines, each run through redact() before
 * being written to disk. Every array in a sample is first trimmed to MAX_FIXTURE_ARRAY_ITEMS
 * entries (capArrayLengths), so one line carrying hundreds of entries can't balloon a fixture.
 *
 * Does its own independent walkCorpus() pass rather than consuming T7's aggregated
 * SchemaObservationModel: that model retains only statistics (field names, type unions,
 * presence counts), never the raw sample lines a fixture file needs to hold. The bucketing
 * rule below is intentionally copied from schemaAggregator.ts's own typeBucketKey, not
 * imported — scripts/schema-gen files stay small and independently testable, mirroring why
 * schemaModel.ts keeps its own local compareVersions instead of reaching elsewhere. The one
 * addition is that a bucket key must be a safe file name (SAFE_BUCKET_KEY), since the fixture's
 * file name is built from it.
 */

/** Mirrors the plan's own decision (transcript-schema-gen.md, Decisions #3): up to 3 raw
 * sample lines per bucket, fewer if the corpus has fewer. Arbitrary but reasonable. */
const MAX_SAMPLES_PER_BUCKET = 3;

/** Max entries kept per array: 3 lines with arrays of hundreds once grew one fixture from 18.5 KB to 545 KB. */
const MAX_FIXTURE_ARRAY_ITEMS = 20;

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value : undefined;
}

/** A bucket key becomes a file name in the committed fixtures directory, so only a short token
 * passes: a letter first, then letters, digits, `_`, `-` and the `:` joining type and subtype,
 * 64 characters at most. No `.`, path separator, whitespace or control character — a line whose
 * `type` is `../x` must never be able to name a file outside that directory. */
const SAFE_BUCKET_KEY = /^[A-Za-z][A-Za-z0-9_:-]{0,63}$/;

/** `type` alone, or `type:subtype` when `subtype` is also a non-empty string — `undefined`
 * when the line has no usable `type` at all, or when the resulting key is not a safe file name
 * (SAFE_BUCKET_KEY), meaning it is out of scope for a fixture. Same bucketing as
 * schemaAggregator.ts's own typeBucketKey, plus that file-name check. */
export function typeBucketKey(value: Record<string, unknown>): string | undefined {
  const type = nonEmptyString(value.type);
  if (type === undefined) {
    return undefined;
  }
  const subtype = nonEmptyString(value.subtype);
  const bucketKey = subtype === undefined ? type : `${type}:${subtype}`;
  return SAFE_BUCKET_KEY.test(bucketKey) ? bucketKey : undefined;
}

// ponytail: swaps every ':' for '-', so a pathological `type`/`subtype` value that already
// contains a literal '-' at the exact same position as another bucket's ':' could in theory
// collide on disk. Real Claude Code type/subtype values are short closed-vocabulary
// identifiers (user, assistant, system, hook_summary, ...), so this never happens in
// practice — upgrade to a hash suffix if a real corpus ever proves otherwise.
function bucketFileName(bucketKey: string): string {
  return `${bucketKey.replace(/:/g, '-')}.jsonl`;
}

/**
 * Where a bucket's fixture goes: `outputDir` plus the bucket's file name, or `undefined` when that
 * path does not resolve strictly inside `outputDir`. typeBucketKey already keeps `..` and path
 * separators out of a key; this is the second, independent barrier, so loosening SAFE_BUCKET_KEY
 * can never turn into a write outside `outputDir`. The trailing separator is what tells a sibling
 * that merely shares the directory's name as a prefix (`<outputDir>-other`) from a file inside it.
 */
export function fixtureFilePath(outputDir: string, bucketKey: string): string | undefined {
  const filePath = path.join(outputDir, bucketFileName(bucketKey));
  // shortcut: a filesystem-root outputDir never matches (its resolved form already ends in a
  // separator), so nothing is written for it; upgrade if a root output directory is ever a real use.
  return path.resolve(filePath).startsWith(`${path.resolve(outputDir)}${path.sep}`) ? filePath : undefined;
}

/**
 * Returns a copy of `value` in which every array longer than `maxItems` (a non-negative integer)
 * keeps only its first `maxItems` entries, at any depth — arrays inside arrays and inside objects
 * included. Never mutates `value`; object key order is preserved, and primitives and `null` come
 * back as they are.
 */
export function capArrayLengths(value: unknown, maxItems: number): unknown {
  if (Array.isArray(value)) {
    return value.slice(0, maxItems).map((item) => capArrayLengths(item, maxItems));
  }
  if (typeof value === 'object' && value !== null) {
    // fromEntries, not a `result[key] = ...` loop: JSON.parse yields `__proto__` as an own key,
    // and assigning it would fire Object.prototype's setter instead of keeping the entry.
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, capArrayLengths(item, maxItems)]));
  }
  return value;
}

export interface FixtureBucketResult {
  bucketKey: string;
  filePath: string;
  sampleCount: number;
}

/** Caps, redacts and writes one bucket's samples; `undefined` (nothing written) when its file
 * would not land inside `outputDir`. Split out of generateFixtures for the max-statements limit. */
function writeBucketFixture(
  outputDir: string,
  bucketKey: string,
  samples: Record<string, unknown>[],
): FixtureBucketResult | undefined {
  const filePath = fixtureFilePath(outputDir, bucketKey);
  // Unreachable while typeBucketKey only yields safe keys; kept as the independent second barrier.
  if (filePath === undefined) {
    return undefined;
  }
  const lines = samples.map((sample) => JSON.stringify(redact(capArrayLengths(sample, MAX_FIXTURE_ARRAY_ITEMS))));
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
  return { bucketKey, filePath, sampleCount: samples.length };
}

/**
 * Walks `corpusRoot` (see corpusWalker.ts), groups successfully parsed lines by
 * `typeBucketKey`, keeps up to MAX_SAMPLES_PER_BUCKET raw lines per bucket in encounter
 * order, caps every array in each one at MAX_FIXTURE_ARRAY_ITEMS entries, redacts it
 * (redact.ts), and writes one compact-JSON-per-line `.jsonl` file per bucket into
 * `outputDir`. Lines with no usable `type` or with a bucket key that is not a safe file name
 * (SAFE_BUCKET_KEY) are skipped, and so are parse errors from the walk — this generator only
 * cares about lines it can actually turn into a fixture sample.
 *
 * `onProgress`, when given, is forwarded as-is to this function's own independent walkCorpus()
 * pass (see this file's header comment for why it's a second walk rather than reusing T7's
 * aggregated model) — so a caller can report on this pass exactly like the corpus's first
 * walk. Omitted by default, so every existing caller/test is unaffected.
 */
export async function generateFixtures(
  corpusRoot: string,
  outputDir: string,
  onProgress?: WalkProgressCallback,
): Promise<FixtureBucketResult[]> {
  const samplesByBucket = new Map<string, Record<string, unknown>[]>();

  for await (const result of walkCorpus(corpusRoot, onProgress)) {
    if (!result.ok) {
      continue;
    }
    const bucketKey = typeBucketKey(result.value);
    if (bucketKey === undefined) {
      continue;
    }
    const samples = samplesByBucket.get(bucketKey) ?? [];
    if (samples.length >= MAX_SAMPLES_PER_BUCKET) {
      continue;
    }
    samples.push(result.value);
    samplesByBucket.set(bucketKey, samples);
  }

  fs.mkdirSync(outputDir, { recursive: true });

  const results: FixtureBucketResult[] = [];
  for (const [bucketKey, samples] of samplesByBucket) {
    const written = writeBucketFixture(outputDir, bucketKey, samples);
    if (written !== undefined) {
      results.push(written);
    }
  }

  return results;
}
