# Claude Code 2.1.354 compatibility validation

Validated on 2026-12-21 (the schema export is stamped 2026-12-22 02:47 UTC). The CLI on PATH reports 2.1.354; the
previous pin was 2.1.353, and `KNOWN_COMPATIBLE_CLAUDE_VERSION` (`src/claudeCompat.ts`) now moves to 2.1.354. No new or
changed shape needs a parser change: the two new entry kinds carry no conversation `message`, and the parser reads none
of the new fields.
The release also fixes two behaviours that a schema export cannot show: a transcript that `EnterWorktree` has
[moved](#a-known-behaviour-enterworktree-moves-the-transcript), and a forked skill that
[runs synchronously](#a-known-behaviour-a-forked-skill-can-run-synchronously).

## What ran

- `npm run schema:generate` over the full local corpus: 16,125 files, 5,725,675 entries, 0 parse errors, `unknownTypes`
  still empty. The observations go from 44 to 46 entry types, and `cliVersionsObserved` holds 100 versions, the newest
  2.1.354. The generator was not changed.
- `npm run schema:drift` against the 0.6.4 release: exit 1, structural drift, detailed under
  [Schema: what changed](#schema-what-changed).
- A comparison of the values, not only the keys, that 2.1.354 lines use with those of 2.1.340 through 2.1.353.
- A review of the new keys in the observations, the generated reference and the fixtures, since this repository is
  public.
- `LogParser` over the real 2.1.354 sessions: launches, statuses against the subagent sidecars, the transcripts that
  hold the new entry kinds with and without them, and incremental replays.
- The golden master, the compatibility-pin tests, the relocation test and `npx tsc --noEmit`.

## The 2.1.354 sessions

No headless session was needed this time: the corpus already holds real 2.1.354 work, 126 transcript files at the time
of the value comparison.

- Exercised: `Agent` launches with their `async_launched` acknowledgements, `SendMessage`, `<task-notification>` with
  `completed`, `failed` and `stopped`, the `cost-state` shutdown snapshot, `worktree-state` and `relocated` entries,
  `custom-title` and `ai-title`, and the `Workflow` tool.
- Not exercised: `agents_killed`, a spawned teammate, a voice call, and the context reference of a fork agent. The last
  two reach this drift through 2.1.353 transcripts written after the previous export.

## Schema: what changed

Two entry kinds appeared that the 2.1.353 observations do not have. Neither carries `message`:

- `fork-context-ref`: `{type, agentId, parentSessionId, parentLastUuid, contextLength}`, the first line of the
  transcript of a fork agent (`Agent` with `subagent_type: "fork"`), pointing at the parent's context instead of copying
  it. It has no `timestamp`.
- `system` with `subtype: "voice_call_talk"`: what was said on a voice call. It has `content`, `origin`
  (`kind: "voice-call"`), `isMeta: true`, `sentAtMs`, a `timestamp` and the usual per-line stamps; a few lines also
  carry a queued prompt (`fold`).

`npm run schema:drift` reports 2 interfaces added, 0 removed and 8 modified, with 108 properties added, 0 removed and 3
changed. Classes: (a) handled by the parser, (b) irrelevant to it, (c) a gap. There is no (c).

| Shape                                                                                                                                                                        | Class | Why                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fork-context-ref` (new kind)                                                                                                                                                | b     | No `timestamp` or `message`. The launch is still an `Agent` call with an `async_launched` acknowledgement, and a subagent transcript is read only for its newest timestamp and mtime.                |
| `system:voice_call_talk` (new kind)                                                                                                                                          | b     | No `message`, so no turn, API-error or shutdown signal; `isMeta`, so no title; `origin.kind` is not `task-notification`; no notification tag in `content`; the file mtime overrides its `timestamp`. |
| `toolUseResult.builtInFork`                                                                                                                                                  | a     | Sits on the acknowledgement of a fork agent, which is matched on `status: "async_launched"`; the existing detector tests cover that status.                                                          |
| `toolUseResult.pageCounts` (`Agent` result), `toolUseResult.endsTurnWhenAlone` (`ScheduleWakeup` result)                                                                     | b     | Not read; completion comes from the `tool_result`.                                                                                                                                                   |
| `forkedFrom.*` on `assistant`, `user`, `attachment` and `system:stop_hook_summary`                                                                                           | b     | Stamp on the lines copied into a branched session; not read.                                                                                                                                         |
| `user`: `commandAuthors`, `hostSaysNotTyped`, `isUntagged`, `spokenOnCall`, `origin.fullHopChain`, `toolRefusal.only_names_call`                                             | b     | Not read; these are meta lines or ordinary prompts. Every session with a `hostSaysNotTyped` prompt also has an `ai-title`.                                                                           |
| `assistant`: `apiErrorParams.*`, `monitorCallRenamed`, `requestSessionId`                                                                                                    | b     | Not read; API errors are detected from `apiError` and `isApiErrorMessage`.                                                                                                                           |
| `forkedSkill`                                                                                                                                                                | b     | Seen only in subagent transcripts (13 files, 2.1.353 and 2.1.354); the parser does not read those lines.                                                                                             |
| `assistant.parentUuid` can be `null` (one line)                                                                                                                              | b     | Never read.                                                                                                                                                                                          |
| `attachment`: `autoMemory`, `ending`, `onlyAsSystemMessage`, `sentAs`, `slowTurn`, `spokenOnCall`, `spokenTurn`, `origin.fullHopChain`, `origin.verifiedLocal`, `isUntagged` | b     | The parser reads only `attachment.prompt`.                                                                                                                                                           |
| `call-started`: `input.delaySeconds`, `input.noop`, `input.prompt`, `input.reason`, `input.stop`                                                                             | b     | `ScheduleWakeup` arguments; the launch detector needs `type: "tool_use"`.                                                                                                                            |
| `input.offset` can be a string; `input.q` (`ListAgents`); `input_schema.title`; `data-flow-incomplete.agentId`                                                               | b     | Tool arguments, tool schemas and bookkeeping; not read, and `api-request-blob` lines are dropped.                                                                                                    |

## The parser change

None for the drift. Turn and API-error signals need a `message` or a `type` the new kinds do not have
(`turnSignals.ts`); titles come from user turns and skip `isMeta` lines (`nameExtractor.ts`). The completion detector
(`subagentCompletion.ts`) does read `content`, `origin.kind` and `sentAtMs`, which a `voice_call_talk` line carries,
but its `origin.kind` is `voice-call` and its text holds no `<task-notification>` or `<teammate-message>` tag.

## The generator changes

None. The new keys are Claude Code's own: the tool input keys among them come from `ScheduleWakeup` and `ListAgents`,
the tool result keys from `Agent` and `ScheduleWakeup`, and every new name occurs in the 2.1.354 binary. The fixtures
carry no session content: free text reads `Sample text N`.

## Other shapes the parser reads

No new value either. Compared with the lines of 2.1.340 through 2.1.353 in the transcripts modified since 2026-11-11,
the 2.1.354 lines show no new entry type or subtype, attachment type, tool result status, origin kind, stop reason,
content block type, built-in tool name, leading tag of a user turn, queued-command mode, or `<task-notification>` status
or tag sequence. The public release notes were not searched this time.

## Evidence on real transcripts

Measured with the parser as released in 0.6.4.

- **Launches and statuses.** 19 sessions written by 2.1.354, 15 of them idle for over 35 minutes. All 97 `Agent`
  launches are listed, and every listed subagent has a sidecar. In the idle sessions, 73 of 73 agents whose sidecar says
  `finished: true` are `stopped`; in the 4 recent ones, 24 finished agents are `stopped` and 7 without the flag are
  `working`. A later run over the still-growing corpus found one agent of a live session `working` with
  `finished: true`; the run after it read that agent as `stopped`. The cause was not established.
- **The new kinds are inert.** The two transcripts that hold them (a voice call with 80 such lines, a fork agent with
  one) parse to an identical `Session` with those lines removed. Both were written by 2.1.353.
- **Replay.** The 8 largest idle 2.1.354 transcripts under 25 MB (58 MB, 28,126 lines, 61 subagents), appended 25 lines
  at a time, gave the cold-parse result of the same prefix at all 1,129 steps.

## A known behaviour: `EnterWorktree` moves the transcript

`EnterWorktree` renames the session's transcript into the worktree's project directory. In two real 2.1.354 sessions the
file exists only there, its birth time is that of the session's first line, and nothing is left in the base directory.
The behaviour is older than this version: a 2.1.318 transcript in the corpus was moved the same way.

Until this release the tree could keep showing the parse of the old path: that cached session still read `working`,
while the new file, not yet classified, read `stopped` and lost the ranking, so the tree missed the worktree branch and
the subagents launched after the move. `registerSession` (`src/sessionDedupe.ts`), which both registration paths of
`src/sessionTreeDataProvider.ts` now call, never registers a transcript that is gone from disk, nor lets one keep a
session's slot against another file. `src/test/sessionTreeDataProvider.relocation.test.ts` covers a watcher event, a
full scan, a late event for the old path and the old path reported on its own, and replaying both real sessions with the
fix shows the right branch and subagents on the first refresh after the move.

## A known behaviour: a forked skill can run synchronously

A `context: fork` skill the model starts through the `Skill` tool ends in a `status: "forked"` tool result. In the
2.1.288 and 2.1.289 captures that result is an acknowledgement (`background: true`) and a `<task-notification>` ends
the run. In the real 2.1.353 and 2.1.354 sessions (13 of 13 forks in 6 sessions), and in one from 2.1.325, it has no
`background` key, arrives when the run ends and is its only completion. Until this release the parser read it as an
acknowledgement, so the row stayed `working` until the process exited, and nothing was listed while the fork ran. The
result now completes the row, and the refresh tick lists a running fork from the `toolUseId` in its sidecar
(`adoptRunningSkillForks`, `src/carriedOverSubagents.ts`). A headless (`claude -p`) run writes no `toolUseId`, and
neither did the 2.1.325 session, so their forks show only once they end. `src/test/runningSkillFork.test.ts` and
`src/test/logParser.forkedSkill.test.ts` cover it, and replaying the 13 real forks shows each one running midway and
none left `working` after its result.

## Automated verification and known limits

- The golden master, `claudeCompat.test.ts`, `claudeCompatNotice.test.ts`, the relocation test and `npx tsc --noEmit`
  pass. `npm run lint` (ESLint and jscpd) passed on the regenerated files.
- The golden-master snapshot was updated and reviewed: 4 new entries (a `Session` and a `detectSubagents` result for
  each new kind; both sessions are `stopped` with no subagents) and 2 changed (`system-compact_boundary` and
  `system-informational`), where re-sampling the fixtures renumbered the `Sample text N` placeholders.
- **Agents launched by the `Workflow` tool are not shown in the tree.** A `Workflow` launch is acknowledged with
  `async_launched` like an agent's, but the parser does not list it (9 such acknowledgements in the 2.1.354 sessions).
  This is older than 2.1.354.
- Not exercised or not re-validated: `agents_killed`, spawned teammates, rewake and grandchild subagents (the
  measurements above run `LogParser` only, not the refresh tick), Antigravity and Codex. A session branched while a
  background agent is running was not observed; the copied launch would have no completion in the branch.
- Every number above comes from scripts run against the local corpus on 2026-12-21; the corpus changes, so running them
  again later gives different totals.
