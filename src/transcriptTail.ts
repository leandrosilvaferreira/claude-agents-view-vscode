import * as fs from 'fs';
import { MAX_LINE_BYTES, readLinesInChunks } from './chunkedLineReader';
import { logDebug } from './logger';

/**
 * What a subagent transcript says about time, for the liveness checks that re-read it on the refresh
 * tick (subagentRewake.ts, carriedOverSubagents.ts). A write alone is no proof of life: Claude Code
 * re-stamps agent transcripts without appending to them, so only a line's own timestamp says that
 * something was written. Both functions answer "nothing" instead of throwing.
 */

// shortcut: the newest stamp sits within 28 KB of a finished transcript's end and within ~1.3 MB
// while running (timestamp-less api-request-blob lines); read backwards if a line ever exceeds this.
const TAIL_BYTES = 2 * 1024 * 1024;

/** The file's mtime (ms), undefined when it cannot be read. */
export function mtimeOf(file: string): number | undefined {
  try {
    return fs.statSync(file).mtimeMs;
  } catch {
    return undefined;
  }
}

/** Newest `timestamp` (ms) in the transcript's last TAIL_BYTES, 0 when there is none. */
export function lastLineTime(file: string): number {
  let last = 0;
  try {
    const fd = fs.openSync(file, 'r');
    try {
      const end = fs.fstatSync(fd).size;
      const start = Math.max(0, end - TAIL_BYTES);
      readLinesInChunks({ fd, start, end, chunkBytes: TAIL_BYTES, maxLineBytes: MAX_LINE_BYTES }, (line) => {
        try {
          const stamp = Date.parse((JSON.parse(line) as { timestamp?: string }).timestamp ?? '');
          if (stamp > last) last = stamp;
        } catch {
          // The window opens mid-line.
        }
      });
    } finally {
      fs.closeSync(fd);
    }
  } catch (err) {
    logDebug(`transcriptTail: could not read the tail of ${file}: ${String(err)}`);
  }
  return last;
}
