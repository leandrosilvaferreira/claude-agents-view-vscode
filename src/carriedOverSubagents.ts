import * as fs from 'fs';
import * as path from 'path';
import { Session, SubAgent } from './types';
import {
  SidecarMetadata,
  agentTranscriptPath,
  candidateMetadataDirs,
  isSidecarMarkedStopped,
  readAllSidecars,
} from './sidecarReader';
import { skillForkLabel } from './forkedSkillDetector';
import { IDLE_CEILING } from './sessionActivity';
import { lastLineTime, mtimeOf } from './transcriptTail';
import { logDebug } from './logger';

/**
 * Lists the subagents that run under a session whose transcript never launched them.
 *
 * `/clear` with a background agent in flight starts a new session file and moves the agent with it:
 * it goes on writing `<new-session-id>/subagents/agent-<id>.jsonl` (same agent id and toolUseId as
 * in the old session's directory, none of the old lines) and its completion notice lands in the new
 * transcript. That transcript has no launch line for it, so the parser lists nothing and the running
 * agent is invisible (real: CLI 2.1.346). Its sidecar is the only trace.
 *
 * adoptRunningSkillForks lists, from its sidecar too, a forked skill still running inside its `Skill` call.
 */

type CarriedOverSidecar = SidecarMetadata & { agentId: string; toolUseId: string };

// Whether a sidecar's agent was carried over, by sidecar path. Both answers are final: the other
// session's copy already exists when this one is written, since the agent was running there.
const carriedOverBySidecar = new Map<string, boolean>();

// `/clear` moves the agent as it starts the new session, so a session idle longer than this cannot
// gain one any more: it is looked at once (a cold start still lists it), then left alone. Without
// this, every tick lists every old session's sidecars (~50ms per tick over 900 real sessions).
const HANDOVER_HORIZON_MS = 24 * 60 * 60 * 1000;
const lookedAt = new WeakSet<Session>();

function isSettled(session: Session): boolean {
  return (
    lookedAt.has(session) &&
    Date.now() - session.lastInteractionTime > HANDOVER_HORIZON_MS &&
    !session.subagents.some((sub) => sub.carriedOver)
  );
}

/**
 * Adds those subagents to `session`, marked `carriedOver`. The entries are rebuilt from the sidecars
 * on every call, but the same object is kept for the same agent, so what the parser has recorded on
 * it since (a completion, a SendMessage resume) survives. Claude Code only: the others have no
 * sidecars.
 */
export function adoptCarriedOverSubagents(session: Session): void {
  if (session.type !== 'claude-code' || isSettled(session)) {
    return;
  }
  lookedAt.add(session);
  const launched = session.subagents.filter((sub) => !sub.carriedOver);
  const previous = new Map(session.subagents.filter((sub) => sub.carriedOver).map((sub) => [sub.agentId, sub]));
  const known = new Set(launched.flatMap((sub) => [sub.agentId, sub.id, sub.launchId]));
  const dirs = candidateMetadataDirs(session);
  const adopted: SubAgent[] = [];
  for (const meta of readAllSidecars(dirs, session.id)) {
    if (!isUnlaunched(meta, known) || !wasMovedHere(meta, dirs, session.id)) continue;
    const sub = previous.get(meta.agentId) ?? toSubAgent(meta);
    refreshListedRow(session, meta.sidecarPath, sub);
    adopted.push(sub);
  }
  // Carried-over agents go first: they predate every launch here, and name lookups
  // (findSubagentEntryByTarget) treat the last match as the newest.
  session.subagents = [...adopted, ...launched];
}

/**
 * Lists a forked skill while it runs. Its launch is a plain `Skill` tool_use, the same as an inline skill's,
 * and a synchronous fork's result saying it forked arrives only when it ends (seen since CLI 2.1.325), so a
 * sidecar naming an unanswered call is the only sign of it. The row's id is that call's id, so the result
 * completes this row. A shutdown snapshot closes the open calls, so a cold parse does not list a fork that
 * died with its process. Claude Code only.
 *
 * KNOWN LIMIT: the sidecar of a headless run (probe, CLI 2.1.354) or of an older CLI (2.1.325) carries no
 * `toolUseId`, so such a fork shows only once the result lands.
 */
export function adoptRunningSkillForks(session: Session): void {
  const calls = session.unansweredSkillCalls;
  if (session.type !== 'claude-code' || !calls?.size) {
    return;
  }
  for (const meta of readAllSidecars(candidateMetadataDirs(session), session.id)) {
    const id = meta.toolUseId;
    const skill = id ? calls.get(id) : undefined;
    if (!id || skill === undefined || meta.parentAgentId) continue;
    let sub = session.subagents.find((s) => s.id === id || s.launchId === id);
    if (!sub) {
      sub = { id, ...skillForkLabel(skill), agentId: meta.agentId, model: meta.model, status: 'working' };
      session.subagents = [...session.subagents, sub];
    }
    refreshListedRow(session, meta.sidecarPath, sub);
  }
}

/** Updates the state of a row listed from a sidecar. */
function refreshListedRow(session: Session, sidecarPath: string, sub: SubAgent): void {
  // The parser flags at the snapshot only what was listed then; this flags one adopted later. The
  // flag is what keeps its own agents stopped (nestedSubagents.ts). A `false` set by a re-wake or
  // a resume stands.
  if (session.shutdownRecorded === true) sub.endedWithSession ??= true;
  sub.status = listedStatus(session, sidecarPath, sub);
}

/** LogParser's state for one transcript. */
interface ParsedTranscript {
  session: Session;
  seenToolUseIds: Set<string>;
  lastReadOffset: number;
}

/**
 * One read of a transcript's new lines, with the carried-over agents listed for the lines about them
 * to reach. Returns `read`'s resume offset.
 *
 * A later read adopts first: a completion notice or a kill among the new lines must find its agent
 * listed, even one whose first write landed in the same flush.
 * The first read cannot, adoption needs the project directories that read finds. It adopts
 * afterwards and, when something is adopted, reads the range again with only those entries listed.
 *
 * Either way an entry starts as it was carried over, running, not as the adoption judges it now: a
 * mid-run SendMessage to one that has gone quiet since would read as a resume.
 *
 * KNOWN LIMIT: an agent whose first write beside its sidecar lands only after the line that stops it
 * was read is listed without that stop: `working` until its end flag or IDLE_CEILING. Closing it
 * means remembering the stops read for agents not listed yet.
 */
export function readWithCarriedOver(
  { session, seenToolUseIds, lastReadOffset }: ParsedTranscript,
  read: () => number,
): number {
  if (lastReadOffset > 0) {
    const listed = new Set(session.subagents);
    adoptCarriedOverSubagents(session);
    for (const sub of session.subagents) {
      if (!listed.has(sub)) sub.status = 'working'; // only a carried-over one can be new here
    }
    return read();
  }
  const resumeOffset = read();
  adoptCarriedOverSubagents(session);
  const adopted = session.subagents.filter((sub) => sub.carriedOver);
  if (adopted.length === 0) {
    return resumeOffset;
  }
  for (const sub of adopted) sub.status = 'working';
  session.subagents = adopted;
  seenToolUseIds.clear();
  return read();
}

/** A level-1 sidecar that names no subagent this transcript launched. */
function isUnlaunched(meta: SidecarMetadata, known: Set<string | undefined>): meta is CarriedOverSidecar {
  const { agentId, toolUseId, parentAgentId } = meta;
  return !parentAgentId && !!agentId && !!toolUseId && !known.has(agentId) && !known.has(toolUseId);
}

/**
 * The agent has a transcript beside this sidecar AND one under another session directory of the same
 * project: it was launched there and moved here, not launched here by a line the parser has yet to
 * read. A sidecar with no transcript beside it is Claude Code's copy for an agent that had already
 * finished (real: 2 such copies after a `/clear`), which never ran in this session.
 */
function wasMovedHere(meta: CarriedOverSidecar, dirs: string[], sessionId: string): boolean {
  // Not cached: the transcript appears with the agent's first write after the move.
  if (!fs.existsSync(agentTranscriptPath(meta.sidecarPath))) return false;
  let found = carriedOverBySidecar.get(meta.sidecarPath);
  if (found === undefined) {
    const transcript = `agent-${meta.agentId}.jsonl`;
    found = dirs.some((dir) =>
      listDir(dir).some((name) => name !== sessionId && fs.existsSync(path.join(dir, name, 'subagents', transcript))),
    );
    carriedOverBySidecar.set(meta.sidecarPath, found);
  }
  return found;
}

function listDir(dir: string): string[] {
  try {
    return fs.readdirSync(dir);
  } catch (err) {
    logDebug(`carriedOverSubagents: could not list ${dir}: ${String(err)}`);
    return [];
  }
}

function toSubAgent(meta: CarriedOverSidecar): SubAgent {
  return {
    id: meta.toolUseId,
    agentId: meta.agentId,
    name: meta.name || meta.agentType || 'Agent',
    task: meta.description || 'Delegate task',
    status: 'stopped', // listedStatus decides, on this same call
    model: meta.model,
    isBackground: true,
    carriedOver: true,
  };
}

/** Stopped as soon as something says so (the shutdown snapshot until a re-wake or a resume
 * overrides it); otherwise working only while its transcript keeps a recent line. */
function listedStatus(session: Session, sidecarPath: string, sub: SubAgent): SubAgent['status'] {
  const endedWithSession = session.shutdownRecorded === true && sub.endedWithSession !== false;
  if (endedWithSession || isSidecarMarkedStopped(sidecarPath)) return 'stopped';
  // The parser has heard of it in this transcript since (completion notice, kill, SendMessage
  // resume): that outranks the age of its last line, and subagentRewake.ts re-checks a stopped one.
  if (sub.stoppedAt !== undefined || sub.resumedAt !== undefined) return sub.status;
  const transcript = agentTranscriptPath(sidecarPath);
  // No line is newer than the file's mtime, so a quiet transcript is not read at all.
  return isRecent(mtimeOf(transcript)) && isRecent(lastLineTime(transcript)) ? 'working' : 'stopped';
}

function isRecent(time: number | undefined): boolean {
  return time !== undefined && Date.now() - time < IDLE_CEILING;
}
