---
name: reference-transcript-subagent-layout
description: Where Claude Code actually writes subagent transcripts, where a session's log lands after it enters a worktree, and the same-id stub collision that can cause.
metadata:
  type: reference
---

Real on-disk layout under `~/.claude/projects/<encoded-project>/`:

- Session transcript: `<session-id>.jsonl`
- Subagent transcripts: `<session-id>/subagents/agent-<id>.jsonl` — same
  `entrypoint` as the parent (e.g. `claude-vscode`), NOT `sdk*`.
- Next to each one, a `agent-<id>.meta.json` sidecar (1:1, ~200 bytes) holding
  at least `agentType`, `description`, `toolUseId`, `spawnDepth`, `model`.
  `toolUseId` joins to `SubAgent.id` (both are the launching `tool_use` block's
  id). `subagentMetadata.ts` uses this to fill in the real agent name and model.
  CORRECTION (2026-08-21): an earlier version of this note called the filename's
  `<id>` "an unrelated internal one, so never join on the filename" — that was
  wrong. It IS the real agentId Claude Code assigns the subagent;
  `sidecarReader.extractAgentIdFromFilename` reads it into `SidecarMetadata.agentId`,
  and `nestedSubagents.ts` joins grandchildren on it via `parentAgentId`. Only 2 of
  4 launches sampled passed an explicit `name`; the filename id is the only handle
  for the rest (SendMessage's `to` addresses them by it too).
- A real in-process-teammate sidecar (`taskKind:"in_process_teammate"`) carries far
  more than the 5-key baseline above — confirmed on disk: `name`, `teamName`,
  `color`, `permissionMode`, `planModeRequired`, and critically `customAgentType`.
  `agentType` on a teammate sidecar is the per-task label (e.g.
  `"angle-a-linebyline"`), NOT the specialist — `customAgentType` (e.g.
  `"code-reviewer"`) is. **UPDATE 2026-08-21**: `name` is now read (fix shipped same
  branch, same day as this note was first written — this line was wrong on arrival)
  — `SidecarMetadata.name` + `readSidecarFile` (`sidecarReader.ts`), preferred over
  `agentType` by `nestedSubagents.ts`'s `toChildSubAgent` for a grandchild's display
  label. `taskKind`/`teamName`/`color`/`permissionMode`/`planModeRequired`/
  `customAgentType` are still NOT read by `SidecarMetadata`/`readSidecarFile` — see
  [[architecture-subagent-dispatch-mechanisms]].
- Background agents launched by `/security-review` and similar: their own
  top-level `<uuid>.jsonl` with `entrypoint: sdk-py`.
- **Entering a worktree MOVES the session** (measured 2026-12-21, 2.1.352-2.1.354: 53 of 53
  `EnterWorktree` sessions). The transcript is renamed to
  `<base>--claude-worktrees-<name>/<id>.jsonl` and `<id>/subagents/` moves with it; agents
  already running keep writing beside the new path. `ExitWorktree` (`keep` or `remove`) moves
  everything back, and re-entry moves it again. Nothing stays at the old path, so the old
  parse must lose the slot: `registerSession`. Each move appends `relocated` and
  `worktree-state` lines.
- Older CLIs differ: up to 2.1.351 some sessions never moved, and some left a same-id one-line
  **stub** in the other directory (last seen on 2.1.331). Both files then yield the same bare
  `session.id` (`logParser.ts` keys on basename only).

**Why:** `sessionScanner.scanClaudeSubSessions` looks for `<project>/sessions/*.jsonl`,
a path that does not exist in any observed install — so `<id>/subagents/*.jsonl` is
never scanned (76 such files found in one worktree). Benign today, because
`subagentDetector` derives subagents from the parent's own transcript; reading them
as sessions would instead produce dozens of phantom top-level rows, since their
`entrypoint` is not `sdk*` and `isAgentSession` would call them human.
The stub/real same-id pair was worse: `sessionTreeDataProvider`'s `sessions` Map used
to keep whichever file `fs.readdirSync` scanned last (filesystem-dependent order), so
an active session with running subagents could silently vanish, replaced by the
stopped-looking stub. Fixed 2026-08-03 via `sessionDedupe.upsertIfMoreRelevant`,
which tie-breaks any same-id overwrite through the existing `isMoreRelevant`
comparator instead of a blind `Map.set` — with two refinements adversarial review
forced: a same-`logFilePath` candidate always wins unconditionally (it's a fresher
parse of the identical file, not a rival — `isMoreRelevant`'s status-based tiers
would otherwise let a stale cached `'working'` entry block a legitimate re-parse
after e.g. `/clear` or compaction), and a genuine tie across every `isMoreRelevant`
tier (plausible when two files land in the same mtime tick) falls back to comparing
`logFilePath` itself, since `isMoreRelevant`'s own final `id` tiebreak is a no-op
here (`existing.id` always equals `candidate.id` — both equal the map key).

**FIXED (found 2026-08-21, real-log audit widened to 14 days; fixed same day,
commit 2627502, PR #1 "close 3 subagent-visibility gaps"):**
`sidecarReader.candidateMetadataDirs` used to compute candidate dirs from
`session.projectPath` **as of the current parse only** — no memory of a worktree
dir the session visited earlier, even though its own doc comment already noted
`projectPath` "can flip over a session's lifetime." Of 34 worktree-split sessions
in the audited corpus, 27 ended with `projectPath` back at the base cwd; for
those, any sidecar that existed ONLY under the worktree-encoded dir became
permanently unreachable (`readAllSidecars` → `[]`), so those subagents never got
`agentId` (blocked grandchild attachment) and never got real name/model. Fixed via
`Session.knownProjectDirs` (`types.ts`) — an ordered/deduped, most-recently-used
history of every encoded project directory `projectPath` has ever resolved to,
appended in `projectPathResolver.ts`'s `setProjectPath`; `candidateMetadataDirs`
now searches all of them, base dir first. Companion timing gap:
[[architecture-enrichment-runs-only-on-parse-not-tick]].

**How to apply:** before changing scanning or nesting, check this layout against a
real install rather than the code's assumption. Relevant to `sessionScanner`,
`sessionAssembly` and `sessionDedupe.findParentSession`. Any new code path that
writes a session into an id-keyed map must go through `registerSession` (which wraps
`upsertIfMoreRelevant`), or the moved-session and stub-collision bugs reopen. The worktree-dir-loss fix above accumulates every
`projectPath` a session has ever encoded to (`knownProjectDirs`) rather than just the
latest one — never regress `setProjectPath` to a single-value assignment, or this bug
reopens too. See [[architecture-transcript-bookkeeping-entries]].
