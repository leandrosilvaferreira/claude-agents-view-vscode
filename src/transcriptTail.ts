import * as fs from 'fs';
import { MAX_LINE_BYTES, READ_CHUNK_BYTES, readLinesInChunks } from './chunkedLineReader';
import { logDebug } from './logger';

/**
 * What a subagent transcript says about time, for the liveness checks that re-read it on the refresh
 * tick (subagentRewake.ts, carriedOverSubagents.ts). A write alone is no proof of life: Claude Code
 * re-stamps agent transcripts without appending to them, so only a line's own timestamp says that
 * something was written. Both functions answer "nothing" instead of throwing.
 */

// The newest stamp sits within 28 KB of a finished transcript's end and within ~1.3 MB while running
// (timestamp-less api-request-blob lines), so the window read back from the end starts small and grows.
// shortcut: gives up at MAX_TAIL_BYTES; read backwards line by line if unstamped lines ever exceed it.
const MIN_TAIL_BYTES = 64 * 1024;
const TAIL_GROWTH = 8;
const MAX_TAIL_BYTES = 16 * 1024 * 1024;

// Last answer per file, good while its size is unchanged: transcripts are append-only and Claude Code
// bumps their mtime without appending. Never evicted: one small entry per subagent transcript checked.
const lastStampByFile = new Map<string, { size: number; time: number }>();

/** The file's mtime (ms), undefined when it cannot be read. */
export function mtimeOf(file: string): number | undefined {
  try {
    return fs.statSync(file).mtimeMs;
  } catch {
    return undefined;
  }
}

/** Newest `timestamp` (ms) among the lines in bytes [start, end), 0 when there is none. */
function newestStamp(fd: number, start: number, end: number): number {
  let last = 0;
  readLinesInChunks({ fd, start, end, chunkBytes: READ_CHUNK_BYTES, maxLineBytes: MAX_LINE_BYTES }, (line) => {
    try {
      const stamp = Date.parse((JSON.parse(line) as { timestamp?: string }).timestamp ?? '');
      if (stamp > last) last = stamp;
    } catch {
      // The window opens mid-line.
    }
  });
  return last;
}

/** The newest stamp in the smallest window at the end of the file that has one. */
function newestStampNearEnd(fd: number, size: number): number {
  let bytes = MIN_TAIL_BYTES;
  let time = newestStamp(fd, Math.max(0, size - bytes), size);
  while (time === 0 && bytes < size && bytes < MAX_TAIL_BYTES) {
    bytes = Math.min(bytes * TAIL_GROWTH, MAX_TAIL_BYTES);
    time = newestStamp(fd, Math.max(0, size - bytes), size);
  }
  return time;
}

/** Newest `timestamp` (ms) near the transcript's end, 0 when the last MAX_TAIL_BYTES hold none. */
export function lastLineTime(file: string): number {
  try {
    const fd = fs.openSync(file, 'r');
    try {
      const { size } = fs.fstatSync(fd);
      const known = lastStampByFile.get(file);
      if (known?.size === size) return known.time;
      const time = newestStampNearEnd(fd, size);
      lastStampByFile.set(file, { size, time });
      return time;
    } finally {
      fs.closeSync(fd);
    }
  } catch (err) {
    logDebug(`transcriptTail: could not read the tail of ${file}: ${String(err)}`);
    return 0;
  }
}
