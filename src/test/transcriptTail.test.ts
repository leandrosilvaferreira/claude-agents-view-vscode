import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { lastLineTime } from '../transcriptTail';

const MIB = 1024 * 1024;
const at = (hour: number): string => `2026-01-15T${hour}:00:00.000Z`;
const jsonLine = (entry: object): string => JSON.stringify(entry) + '\n';
const stamped = (hour: number): string => jsonLine({ type: 'assistant', timestamp: at(hour) });
/** `mib` lines of about 1 MiB each, none with a timestamp. */
const unstamped = (mib: number): string => jsonLine({ type: 'api-request-blob', blob: 'x'.repeat(MIB) }).repeat(mib);

let dir = '';
let file = '';

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'transcript-tail-'));
  file = path.join(dir, 'agent-a1.jsonl');
});

afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

describe('lastLineTime', () => {
  it('finds a stamp more than 2 MiB before the end, behind timestamp-less lines', () => {
    fs.writeFileSync(file, stamped(10) + unstamped(3));

    expect(lastLineTime(file)).toBe(Date.parse(at(10)));
  });

  it('gives up 16 MiB from the end', () => {
    fs.writeFileSync(file, stamped(10) + unstamped(17));

    expect(lastLineTime(file)).toBe(0);
  });

  it('answers from the cache while the size is unchanged', () => {
    fs.writeFileSync(file, stamped(10));
    expect(lastLineTime(file)).toBe(Date.parse(at(10)));

    fs.writeFileSync(file, stamped(11)); // same size: not read again
    expect(lastLineTime(file)).toBe(Date.parse(at(10)));

    fs.appendFileSync(file, stamped(12));
    expect(lastLineTime(file)).toBe(Date.parse(at(12)));
  });

  it('answers 0 for an empty file and for one that is not there', () => {
    fs.writeFileSync(file, '');

    expect(lastLineTime(file)).toBe(0);
    expect(lastLineTime(path.join(dir, 'missing.jsonl'))).toBe(0);
  });
});
