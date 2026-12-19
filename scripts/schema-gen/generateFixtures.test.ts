import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { capArrayLengths, fixtureFilePath, generateFixtures, typeBucketKey } from './generateFixtures';
import { WalkProgress } from './corpusWalker';

const CORPUS_FILE = 'session.jsonl';

function writeLines(filePath: string, lines: string[]): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
}

function readFixtureLines(filePath: string): string[] {
  return fs
    .readFileSync(filePath, 'utf8')
    .split('\n')
    .filter((line) => line.trim() !== '');
}

describe('generateFixtures', () => {
  // Real files on disk, via walkCorpus's own file-reading (never mocked) — transcript-schema-gen.md,
  // T10 VERIFY.
  let scratchRoot: string;
  let corpusRoot: string;
  let outputDir: string;

  beforeEach(() => {
    scratchRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'generate-fixtures-test-'));
    corpusRoot = path.join(scratchRoot, 'corpus');
    outputDir = path.join(scratchRoot, 'out');
  });

  afterEach(() => {
    fs.rmSync(scratchRoot, { recursive: true, force: true });
  });

  it('writes exactly 3 sample lines, in encounter order, when the corpus has 5 lines of the same type', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), [
      '{"type":"user","status":"first"}',
      '{"type":"user","status":"second"}',
      '{"type":"user","status":"third"}',
      '{"type":"user","status":"fourth"}',
      '{"type":"user","status":"fifth"}',
    ]);

    const results = await generateFixtures(corpusRoot, outputDir);

    expect(results).toHaveLength(1);
    expect(results[0].bucketKey).toBe('user');
    expect(results[0].sampleCount).toBe(3);

    const lines = readFixtureLines(results[0].filePath);
    expect(lines).toHaveLength(3);
    // `status` is an allowlisted, closed-vocabulary-shaped field (redact.ts), so it survives
    // redaction literally — a trustworthy witness that the first 3 lines were kept, not an
    // arbitrary 3. A numeric field would NOT work here: every numeric leaf redacts to 0 by
    // default (redact.ts, privacy hardening) unless the extension's own parser reads it off a
    // transcript entry, so a plain incrementing `seq` number can no longer prove ordering.
    expect(lines[0]).toContain('"status":"first"');
    expect(lines[1]).toContain('"status":"second"');
    expect(lines[2]).toContain('"status":"third"');
  });

  it('redacts every written line — a fake absolute path and prompt text never appear raw in the output', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), [
      '{"type":"user","cwd":"/Users/janedoe/Projects/acme-app","message":{"content":"rotate the prod database credentials"}}',
    ]);

    await generateFixtures(corpusRoot, outputDir);

    const raw = fs.readFileSync(path.join(outputDir, 'user.jsonl'), 'utf8');

    expect(raw).not.toContain('/Users/janedoe');
    expect(raw).not.toContain('rotate the prod database credentials');
    expect(raw).toMatch(/Sample text \d+/);
  });

  it('caps an array of 100 entries in a sampled line at 20 in the written fixture', async () => {
    const entries = Array.from({ length: 100 }, (_, index) => `entry ${index}`);
    writeLines(path.join(corpusRoot, CORPUS_FILE), [JSON.stringify({ type: 'user', message: { content: entries } })]);

    const results = await generateFixtures(corpusRoot, outputDir);

    const [line] = readFixtureLines(results[0].filePath);
    expect(JSON.parse(line)).toHaveProperty('message.content.length', 20);
  });

  it('writes fewer than 3 lines when the bucket has fewer', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), ['{"type":"summary","summary":"only one line here"}']);

    const results = await generateFixtures(corpusRoot, outputDir);

    expect(results).toHaveLength(1);
    expect(results[0].sampleCount).toBe(1);
    expect(readFixtureLines(results[0].filePath)).toHaveLength(1);
  });

  it('separates type-only and type:subtype lines into different bucket files', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), [
      '{"type":"system","message":"plain system line"}',
      '{"type":"system","subtype":"hook_summary","message":"hook hook_summary line"}',
    ]);

    const results = await generateFixtures(corpusRoot, outputDir);

    const bucketKeys = results.map((entry) => entry.bucketKey).sort();
    expect(bucketKeys).toEqual(['system', 'system:hook_summary']);

    // ':' is not a safe filename character on every filesystem, so the on-disk name swaps it.
    const subtypeEntry = results.find((entry) => entry.bucketKey === 'system:hook_summary');
    expect(subtypeEntry?.filePath).toBe(path.join(outputDir, 'system-hook_summary.jsonl'));
  });

  it('skips lines with no usable type', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), ['{"noType":true}', '{"type":"","message":"empty type string"}']);

    const results = await generateFixtures(corpusRoot, outputDir);

    expect(results).toEqual([]);
  });

  it('skips a line whose type or subtype would name a fixture file outside the output directory', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), [
      '{"type":"../escape"}',
      '{"type":"ok","subtype":"../../x"}',
      '{"type":"user"}',
    ]);

    const results = await generateFixtures(corpusRoot, outputDir);

    expect(results.map((entry) => entry.bucketKey)).toEqual(['user']);
    expect(fs.readdirSync(outputDir)).toEqual(['user.jsonl']);
    expect(fs.readdirSync(scratchRoot).sort()).toEqual(['corpus', 'out']);
  });

  it('forwards progress events to an onProgress callback, reaching the file total', async () => {
    writeLines(path.join(corpusRoot, CORPUS_FILE), ['{"type":"user"}', '{"type":"assistant"}']);

    const snapshots: WalkProgress[] = [];
    await generateFixtures(corpusRoot, outputDir, (progress) => snapshots.push(progress));

    expect(snapshots.length).toBeGreaterThan(0);
    const last = snapshots[snapshots.length - 1];
    expect(last.filesTotal).toBe(1);
    expect(last.filesProcessed).toBe(last.filesTotal);
  });
});

// Sibling top-level describe: a pure helper needs none of the scratch-directory setup above, and
// keeping it out of that describe keeps the latter under this repo's max-lines-per-function limit.
describe('capArrayLengths', () => {
  const range = (length: number): number[] => Array.from({ length }, (_, index) => index);

  it('keeps an array of exactly maxItems entries whole', () => {
    expect(capArrayLengths(range(20), 20)).toEqual(range(20));
  });

  it('trims an array one entry over maxItems to its first maxItems entries', () => {
    expect(capArrayLengths(range(21), 20)).toEqual(range(20));
  });

  it('trims arrays nested in objects, in arrays of arrays and in objects inside arrays', () => {
    const value = {
      outer: { list: [1, 2, 3] },
      matrix: [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ],
      records: [{ tags: ['a', 'b', 'c'] }],
    };

    expect(capArrayLengths(value, 2)).toEqual({
      outer: { list: [1, 2] },
      matrix: [
        [1, 2],
        [4, 5],
      ],
      records: [{ tags: ['a', 'b'] }],
    });
  });

  it('does not mutate its input', () => {
    const input = { list: range(5), nested: { matrix: [range(5)] } };
    const snapshot = structuredClone(input);

    capArrayLengths(input, 2);

    expect(input).toEqual(snapshot);
  });

  it.each([null, 42, 'plain text', true])('returns %j as it is', (value) => {
    expect(capArrayLengths(value, 20)).toBe(value);
  });

  it('preserves object key order', () => {
    const value = { zeta: 1, alpha: range(3), nested: { mid: 1, beta: 2 } };

    expect(JSON.stringify(capArrayLengths(value, 2))).toBe('{"zeta":1,"alpha":[0,1],"nested":{"mid":1,"beta":2}}');
  });

  // JSON.parse yields `__proto__` as an own key; a plain `result[key] = ...` accumulator would
  // fire Object.prototype's setter instead and silently drop the entry (same trap redact.ts guards).
  it('keeps a "__proto__" key as an own property', () => {
    const value: unknown = JSON.parse('{"__proto__":[1,2,3]}');

    expect(JSON.stringify(capArrayLengths(value, 2))).toBe('{"__proto__":[1,2]}');
  });
});

// A bucket key becomes a file name in a committed directory: only a short token that starts with a
// letter and holds letters, digits, `_`, `-` and the `:` joining type and subtype is a safe one.
describe('typeBucketKey', () => {
  it.each([
    [{ type: 'user' }, 'user'],
    [{ type: 'file-history-snapshot' }, 'file-history-snapshot'],
    [{ type: 'system', subtype: 'api_error' }, 'system:api_error'],
    [{ type: 'a'.repeat(64) }, 'a'.repeat(64)],
  ])('keeps %j as a bucket key', (line, expected) => {
    expect(typeBucketKey(line)).toBe(expected);
  });

  it.each([
    { type: '../escape' },
    { type: 'ok', subtype: '../../x' },
    { type: 'ok', subtype: 'a/b' },
    { type: 'a\\b' },
    { type: '1st' },
    { type: '.hidden' },
    { type: 'dot.ed' },
    { type: 'with space' },
    { type: 'user\n' },
    { type: 'a\u0000b' },
    { type: 'a'.repeat(65) },
    // Each half is short; it is the joined `type:subtype` key that is 81 characters long.
    { type: 'a'.repeat(40), subtype: 'b'.repeat(40) },
  ])('rejects %j as a bucket key', (line) => {
    expect(typeBucketKey(line)).toBeUndefined();
  });
});

// Second barrier behind typeBucketKey: even a key that slipped through must not name a file outside.
describe('fixtureFilePath', () => {
  const outputDir = path.resolve('fixtures-out');

  it.each([
    ['user', path.join(outputDir, 'user.jsonl')],
    ['system:api_error', path.join(outputDir, 'system-api_error.jsonl')],
  ])('maps bucket key %s to a file inside the output directory', (bucketKey, expected) => {
    expect(fixtureFilePath(outputDir, bucketKey)).toBe(expected);
  });

  it.each([
    '../escape',
    'sub/../../escape',
    // Resolves to `<outputDir>-evil/x.jsonl`: shares the directory's name as a prefix, so only the
    // trailing separator in the comparison tells it apart from a file inside.
    '../fixtures-out-evil/x',
  ])('refuses bucket key %s, whose file would land outside the output directory', (bucketKey) => {
    expect(fixtureFilePath(outputDir, bucketKey)).toBeUndefined();
  });
});
