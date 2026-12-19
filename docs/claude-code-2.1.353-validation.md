# Claude Code 2.1.353 compatibility validation

Validated on 2026-12-18 (the final schema export is stamped 2026-12-19 05:41 UTC). The CLI on PATH reports 2.1.353; the
previous pin was 2.1.306, and `KNOWN_COMPATIBLE_CLAUDE_VERSION` (`src/claudeCompat.ts`) now moves to 2.1.353. The local
corpus has 34 versions from 2.1.308 through 2.1.353. Like the [2.1.286 bump](claude-code-2.1.286-validation.md), and
unlike the [2.1.306 one](claude-code-2.1.306-validation.md), this one needs no parser fix: Claude Code added ten new
entry kinds, none of them carries a conversation `message` or any other field a reader in the parser keys on, and every
transcript that holds them parses to the same `Session` with and without them. The pin moves together with a regression
test that keeps it so (`src/test/logParser.bookkeepingEntries.test.ts`). The change does fix things outside the
parser: the schema generator leaked tool parameter names from one of the new kinds, so it was hardened to record them
only for Claude Code's own tools, and it gained a drift check (see [The generator changes](#the-generator-changes)).

One thing differs from earlier bumps. When this ran, no transcript on disk had been written by 2.1.353: the newest
sessions were 2.1.352, because the editor extension bundles its own Claude Code build and runs behind the CLI on PATH.
A minimal headless session was therefore run on the 2.1.353 binary and checked on its own
(see [The 2.1.353 session](#the-21353-session)).

## What ran

- `npm run schema:generate` over the full local corpus, with the generator changes below in place: 15,169 files,
  5,250,802 entries, 0 parse errors, `unknownTypes` still empty. It merges into the committed observations (last run
  2026-10-21, up to 2.1.306): 10 entry types added (34 before, 44 after), and `cliVersionsObserved` now holds 99
  versions, the newest 2.1.353 (the corpus had no transcript of it until the headless session below). Two earlier
  exports put parameter names that are not Claude Code's own into the generated files (see
  [The generator changes](#the-generator-changes)); each was followed by a fix and a repeated export, and these figures
  are from the last one.
- `npm run schema:drift -- --base 9816f6a` (the v0.6.2 release) on the regenerated shapes: exit 1, structural drift,
  detailed under [Schema: what changed](#schema-what-changed).
- A headless session on the 2.1.353 binary, checked separately.
- For every transcript modified in the last 30 days that holds one of the new kinds (9,216 files: 813 sessions and
  8,403 subagent transcripts), a parse of the file as written against a parse with those lines removed, comparing the
  whole `Session`.
- The parser's subagent statuses against the `finished` flag of the subagent sidecars, over 78 recent sessions
  (2.1.340 through 2.1.352).
- Incremental replays of 11 large transcripts (6 written by 2.1.351 and 5 by 2.1.352; 104,879 lines), compared with a
  cold parse of the same prefix after every step.
- A scan of the Antigravity and Codex logs for the same kinds: 0 hits.
- A keyword search of the public release notes for 2.1.307 through 2.1.353 (4,569 items).
- The full suite: `npx tsc --noEmit`, `npm run lint` (ESLint and jscpd), `npm run format:check`, `npm run test`,
  `npm run build`, `npm run compile:scripts`.

## The 2.1.353 session

Run with `claude -p` on the 2.1.353 binary, model haiku, from an empty directory: one `Agent` call (a synchronous
general-purpose subagent) and one `Bash` call. The command was run twice: the first session was deleted before the final
export, the second is what the export saw, and it raised no new entry type. The findings below are from the first.

- 2 transcript files (the session and its subagent), 101 lines; the 69 lines that carry `version` all say 2.1.353.
- 17 entry kinds, every one already in the observations. Against those observations the only field paths not already
  seen are leaves: `usage.iterations[].cache_creation.ephemeral_*_input_tokens`, the text blocks nested in a tool result,
  `toolUseResult.adviceNotes[]`, and tool JSON-Schema property names (`api-request-shape`, `attachment`), which are
  free-form per installed tool and which the generator folds by design.
- The extension's `LogParser` reads it as one stopped subagent, a session that records the `cost-state` shutdown snapshot
  ending the file (so it reads as stopped), a title taken from the first prompt, and a sidecar with the same keys as
  before (`finished: true`).
- Not exercised: a background agent, a resumed agent, a forked skill, an interactive or VS Code session, and
  `SubagentHandback` (a 2.1.353 release note about `SubagentStop` hooks). The first real 2.1.353 sessions are worth one
  more `npm run schema:generate` and `npm run schema:drift` (`.claude/rules/schema-drift-verification.md`).

## Schema: what changed

Ten entry kinds appeared that the 2.1.306 observations do not have. None carries `message`:

- `session-owner` — `{type, accountUuid, organizationUuid, via?, sessionId}`; written several times per session.
- `api-request-route` — `{type, provider, credential, sessionId}`.
- `data-flow-records` — `{type, v, sessionId, records[], snapshot?, agentId?}`. The only new kind that also appears in
  subagent transcripts (in all 8,403 of them), and the bulk of the new lines: 203,607 of 300,681.
- `data-flow-incomplete` — `{type, v, sessionId, codes}`.
- `tools-used` — `{type, tools[], sessionId}`.
- `call-started` — `{type, sessionId, timestamp, toolUseId, name, input, promptUuid, lastRowUuid}`, logged when a tool
  call starts. Along with the `system` line below, the only new kind with a top-level `timestamp`.
- `derived-from` — `{type, v, sessionId, sessions[{type, id, via, started?}]}`, a lineage record. `via` is one of
  `launch`, `compact`, `clear`, `resume` or `subprocess`.
- `denial-counts` — `{type, sessionId, consecutive, total}`.
- `repl-mode` — 11 lines in 2 files.
- `system` with `subtype: "subagent_file_changes"` — a `bashEditDiff` plus the usual stamps (`entrypoint`, `version`,
  `cwd`, `gitBranch`, `timestamp`, `isMeta`, `isSidechain: false`). 121 lines in 16 files, all written by 2.1.345.

Together they are 300,681 lines and 0.42% of the bytes of the files that hold them.

`npm run schema:drift -- --base 9816f6a` (the v0.6.2 release, see [The generator changes](#the-generator-changes))
reports 10 interfaces added (the ten kinds above, 118 properties between them), 0 removed and 14 modified. In the
modified ones, 648 properties were added, 39 removed and 10 changed, and the parser reads none of the added ones. The
largest families are `toolUseResult` (286 paths on `user`), `attachment` (111), `contextUsage` (31, on
`system:local_command`), `serverClassifierContext` (23), `message` (15, on `api-request-blob`, mostly tool-input
leaves), `compactMetadata` (12, on `system:compact_boundary`), `bashEditDiff` (12), `origin` (9) and `thread` (3, on
`api-request`), plus smaller ones such as `dataFlowOn`, `toolLimits`, `isVirtual`, `closesQuietTurn` and
`staysIfReplyIsCut`.

Eight existing paths changed type, all by widening: `toolUseResult.status` (now `number | string`),
`toolUseResult.code` (`number | string`), `toolUseResult.type` (`object | string`), `toolUseResult.answers.[dynamic-key]`,
`toolUseResult.artifacts.[].[dynamic-key]`, `mcpMeta._meta.[dynamic-key]`, `attachment.data.[dynamic-key]` and one
tool-input leaf. Two more went from required to optional (`input_schema.$schema` and
`input_schema.additionalProperties` on `api-request-shape`). The parser reads `toolUseResult.status` only through strict
comparisons against string constants (`subagentLaunchAck.ts`, `forkedSkillDetector.ts`), so a numeric status falls
through as "not an acknowledgement".

39 paths left the generated reference. All are literal tool-input leaves under `message.content.[].input` (36 on
`assistant`, 3 on `api-request-blob`): typos the model produced, and parameter names of tools that are not on the
built-in list described under [The generator changes](#the-generator-changes), which the fail-closed rule no longer
records. Before that rule, the baseline sanitizer (which folds a legacy leaf that a run does not observe again) already
accounted for 26 of them; the other 13 go with the new rule. Nothing else was removed.

Subagent sidecars (`agent-<id>.meta.json`), 6,707 files from launches by 2.1.331 through 2.1.352, changed only
additively: `spawnDepth`, `isBuiltIn` (2.1.310), `pickedEffortModel` (2.1.317), `launchedOnNamedModel` (2.1.337),
`spawnedWithWorktree` and `worktreePath` (2.1.308), `runGuard` (2.1.345). Every key has a single JSON type, and
`requestShape` is still `background` or `foreground`. The extension reads six keys (`agentType`, `name`, `model`,
`toolUseId`, `parentAgentId`, `description`), all unchanged.

## The parser change

None. A line counts as a turn only when it carries `message` (`turnSignals.ts`), and none of the new kinds does. Other
readers key on other fields of a line, whatever its kind: the per-line stamps (`cwd`, `gitBranch`, `version`,
`entrypoint`); the `type` values `cost-state`, `agents_killed`, `system:api_error`, `custom-title` and `ai-title`; and the
top-level keys `tool_use_id`, `tool_call_id`, `tool_calls`, `content`, `prompt` and `attachment.prompt`. The ten kinds
carry none of those keys, with two overlaps. `call-started` has a top-level `name` and `input`, which only the
`type === 'tool_use'` check of the launch detector (`subagentDetector.ts`) keeps from reading as a launch.
`system:subagent_file_changes` carries the stamps, and in all 121 real lines they equal those of the nearest earlier turn.
`lastInteractionTime` is overwritten with the file mtime whenever a parse reads new bytes, so the `timestamp` of
`call-started` never survives it.

`src/test/logParser.bookkeepingEntries.test.ts` (74 tests) pins this down. It loads the first line of each new kind from
`src/test/fixtures/schema-corpus/` (and fails loudly if a regeneration re-samples one into another shape), checks that no
fixture line carries a top-level key a reader looks at, then inserts the lines before the first turn, while a launched
subagent runs and after the last turn of a synthetic session that ends with its completion notification. The whole
`Session` must equal the one without them. It also replays the noisy transcript one line at a time against a cold parse
of each prefix, and covers a transcript that ends on the shutdown snapshot and one that ends on an API error, with the
new kinds written after them: both latches must stay set. For the stamped line it re-stamps the fixture with the
transcript's own values and pins the file mtime. Mutations of a scratch copy of the parser each make it fail: a `message`
on a new kind, a new kind carrying a `tool_use_id`, the `message` gate removed, and either latch reset by any line.

## The generator changes

The generator (`scripts/schema-gen/`) is dev-time only and the extension never loads it, but the files it writes are
committed to a public repository. `call-started`, the standalone line Claude Code logs when a tool call starts (the
tool's `name` and `input` at the top level of the line, no `message`), exposed a leak in it, and a final security review
of the fix exposed a second one. This is the final state:

- **The `call-started` leak.** The line had leaked about two dozen parameter names of private MCP servers into
  `schema-observations.json` and `transcriptShapes.ts` (the values were already redacted). The first fix treated it
  like a `tool_use` block. The generated files were reverted to HEAD before the next export, because the generator
  merges additively and would have kept the names.
- **Keyed on the sibling `name`, not on the line `type`.** That fix keyed on the line's `type`, which fails open for
  every line kind added later. The guards now judge a tool call's `input` from the sibling `name`, whatever the `type`:
  a `tool_use` block, a `call-started` line and a kind not yet written take the same path.
- **A positive list that fails closed.** The review found that recognising the third-party side (the `mcp__` prefix)
  failed open too: a bare MCP tool name, a tool name the model made up and an API `mcp_tool_use` block all let their
  parameter names through, and one generic parameter name of a public plugin's tool had already reached the generated
  files. `input` now keeps literal keys only when `name` is one of 19 Claude Code tool names (`BUILT_IN_TOOL_NAMES` in
  `scripts/schema-gen/builtInTools.ts`, pinned by a test, with the procedure for adding a name in its header). Any other
  name, and any record with a string `server_name`, collapses its `input` to `[dynamic-key]`. `StructuredOutput` (its
  `input` is a schema the caller wrote) and `Artifact` (its `files` map is keyed by file path) are deliberately off the
  list. A built-in tool missing from the list shows up as growth of `input.[dynamic-key]`, never as a leak. The 19 names
  come from the corpus (each in at least five sessions across at least three CLI versions) and were checked against the
  CLI's own text. In the final export `call-started.input` holds `[dynamic-key]` and 17 literal
  paths: 16 parameter names of Claude Code's own tools (`action`, `command`, `content`, `description`,
  `discard_changes`, `file_path`, `name`, `new_string`, `old_string`, `path`, `replace_all`, `run_in_background`,
  `skill`, `task_id`, `timeout`, `timeout_ms`) and `args`, whose children would collapse.
- **One shared policy.** `hasOpaqueChildren` and `collapsesChildKey` in `keySafety.ts` decide which keys collapse, and
  both the aggregator's walker (`fieldWalker.ts`) and the redactor call them; `guardParity.test.ts` feeds the same lines
  to both and requires the same verdict per key, because the incident came from two code paths drifting apart.
  Top-level `mcpMeta` children other than `_meta`, `structuredContent` and `structuredContentOmitted` collapse to
  `mcpMeta.[dynamic-key]`; `attachment.response` (a hook's output) and the free-form `args` of a `Workflow` or `Skill`
  call are opaque at every depth. The field walk moved from `schemaAggregator.ts` to `fieldWalker.ts` (a pure move, for
  the 350-line cap).
- **Fixtures.** Arrays in sampled lines are trimmed to 20 items before redaction (`capArrayLengths` in
  `generateFixtures.ts`): `api-request-shape.jsonl` is 10 KB, against 18.5 KB at v0.6.2 and 545 KB when regenerated
  without the cap. A fixture file is only written for a well-formed bucket key that resolves inside the output
  directory.
- **The drift check.** `npm run schema:drift [-- --base <ref>]` compares the working-tree
  `src/generated/transcriptShapes.ts` with the one at a git ref (default `HEAD`), ignoring what every run rewrites: the
  `Generated:` stamp, the CLI-versions list, the `Observed N time(s)` lines and the `present in N/M samples` comments.
  It lists every property of a new interface, prints the CLI versions newly observed, and exits 0 for no structural
  drift, 1 for drift and 2 for a usage or I/O error or nothing to compare: it refuses to compare identical files, which
  is what the default base `HEAD` gives once the regenerated shapes are committed, so run it before committing, or pass
  `--base` with an earlier ref (here the v0.6.2 release, `9816f6a`). It exits 1 here, as it must for a range that added
  entry kinds. `.claude/rules/schema-drift-verification.md` gates the pin bump on it and now describes the whole bump
  procedure, including the caveat that new fixtures are untracked files `git diff` does not show. The rule lets the pin
  move in the same change when every new or changed shape is handled by the parser or shown irrelevant to it, which is
  what the rest of this document records.

Residual risks, known and not closed here:

- A tool call is recognised only by a string `name` next to `input`. A record whose `name` is not a string, or one that
  spells the pair differently (`tool` and `params`, say), is not taken for a tool call, and its keys are judged by shape
  alone.
- The keys of a listed built-in's `input` are the model's own, so a typo is recorded as typed. The ones observed are
  near-misses of the tool's schema, not project words.
- The redactor lets a value under a generic key (`type`, `role`, `status`, `subtype`) through when it looks like a
  closed-vocabulary word, at any depth, and the baseline sanitizer only reconciles legacy
  `message.content.[].input.<leaf>` paths. Both are deliberately left as they are in this change.
- The review of new keys stays a required manual step (step 3 of `.claude/rules/schema-drift-verification.md`):
  `schema:drift` is a partial list. It does not see `unknownTypes`, keys below the generator's field-depth cap or a
  property whose type union Prettier wraps over several lines.

## Other shapes the parser reads

Unchanged, over the last 20 days of transcripts (7,732 files):

- Agent results carry `async_launched` (17,208), `completed` (17, the synchronous ones) or, for a model-invoked
  `context: fork` skill, `forked` (1).
- `<task-notification>` carries `completed` (28,930), `failed` (1,246), `killed` (61) or `stopped` (22). The completion
  detector does not read `<status>`: all four mean the agent ended.
- A keyword search of the release notes for 2.1.307 through 2.1.353 finds 89 items about transcripts, sidecars or
  notifications, almost all of them about the transcript view or hooks, and none announcing a change to a shape the
  parser reads. Two are worth knowing: 2.1.323 fixes subagent transcripts being saved apart from the session's after
  entering a worktree made by a `WorktreeCreate` hook (the sidecar reader already looks in both candidate directories),
  and 2.1.352 fixes very long transcripts growing by gigabytes because every compaction saved another list of all tool
  calls.

## Evidence on real transcripts

- **Inertness.** Of the 11,402 transcripts modified in the last 30 days, 9,216 hold at least one new line (17.29 GB).
  The parse of each is identical with and without those lines: 9,216 of 9,216, 813 of 813 sessions and 8,403 of 8,403
  subagent transcripts, with nothing ignored but the temp-root prefix of the path. The 2.1.352 transcripts are 39 of
  them. Controls on a 5% sample: parsing twice gives the same result (447 of 447), the copies match a parse of the real
  file (447 of 447), and removing the last real turn changes the `Session` in 41 of 42 sessions, so the comparison can
  see a difference.
- **Independent source of truth.** The parser matched 2,025 of 2,033 top-level subagents to a sidecar. Among the 73
  sessions last written at least 35 minutes earlier, none had a subagent still `working` and 1,939 of 1,939 agents whose
  sidecar says `finished: true` were `stopped`. The 5 sessions written within the last 35 minutes hold 63 subagents: 58
  stopped with `finished: true`, and 5 still working (all in the session that ran this validation). With the
  `cost-state` shutdown lines removed from private copies, the completion detectors alone stop 1,997 of 1,997 agents
  with `finished: true`, so the result does not rest on the shutdown rule.
- **Replay.** Replaying 6 transcripts of 2.1.351 (269.5 MB, 87,183 lines, 354 subagents) 25 lines at a time gave the
  cold-parse result of the same prefix at all 3,491 steps; samples of one-line steps and of 4,093-byte chunks (457 steps
  each) matched too. 5 transcripts of 2.1.352 (55.8 MB, 17,696 lines, 43 subagents) did the same at all 4,391 steps, with
  the clock moved forward 48 hours because one of them was under 30 minutes old when replayed. An incremental 25-line step
  costs 1.8 to 6.4 ms per MB of file, against 0.9 to 1.8 ms per MB for a cold parse. In the six 2.1.351 transcripts,
  the 100 flips of a subagent from stopped back to working were all a `SendMessage` resuming a finished agent.
- **Privacy.** `session-owner` carries `accountUuid` and `organizationUuid`. The regenerated observations, the
  generated reference, the fixtures and the golden-master snapshot hold none of the real values: they read
  `Sample text N`. They also hold no home path, user name, e-mail, token or `toolu_` id, and, after the generator
  changes, none of the tool or parameter vocabulary of the non-public MCP servers found in the local transcripts (see
  the scan under [Automated verification and limits](#automated-verification-and-limits)).

## Findings that predate this validation

Not caused by 2.1.307–2.1.353. The first three were not fixed by this validation; 0.6.4 fixed them, as noted under
each. The fourth was fixed along the way.

1. **A queued completion notice can stop an agent that was just resumed.** Claude Code records one completion
   notification in up to three entries (`queue-operation` enqueue, a `queued_command` attachment, `queue-operation`
   remove). When the agent is resumed between the first and the second, the attachment still carries the original
   enqueue timestamp, which is older than the resume, and the parser stops the resumed agent again (the replayed
   attachment misses the re-keyed `<tool-use-id>` but its `<task-id>` still matches, and `stop()` has no time guard).
   4 of the 100 resumes in the six 2.1.351 transcripts did this (3 sessions), and the cold parse does the same. The
   parser then reports the agent stopped for 10 to 60 seconds, until its real completion arrives. Live, the rewake check
   (`subagentRewake.ts`) flips an agent back to working once its own transcript is more than 30 seconds newer than
   `stoppedAt`, and the older stamp this carrier writes makes that true sooner, so the live effect is probably masked; it
   was not measured, because the replays never ran the rewake. Ignoring a notification stamped before the agent's latest
   resume would close it, but `SubAgent` records no resume time today. The comment in `subagentCompletion.ts` saying an
   agent gets only one of the carriers is out of date. Seven backward `stoppedAt` re-stamps across the replayed
   transcripts came from the same carrier.

   **Fixed in 0.6.4.** Over the whole local corpus it hit 27 of 923 resumes, and the guard above was not enough on
   its own: the `queue-operation` `remove` line, stamped with its removal time, stopped the agent again. A completion
   older than the latest resume or stop is now ignored, a `remove` only stops an agent never stopped nor resumed, a
   resume does not revive a run whose completion was already written, and a notice delivered as a user turn is timed
   by `sentAtMs`.

2. **An agent can outlive the shutdown snapshot of its session.** In 1 of the 78 sessions, a background agent finished
   2 minutes after its session's last write (a `cost-state` snapshot), inside the successor session. The extension
   stopped it at the snapshot, as designed, and its final status is right, but the premise in `subagentCompletion.ts`
   that nothing survives the process is not airtight. The snapshot is also written on an in-process `/clear` or a
   resume/fork switch (`turnSignals.ts`), which is probably this case; the code already lists a known limit for
   `/background`.

   **Fixed in 0.6.4.** The case was a `/clear`: the agent moved to the new session's `subagents/` directory, whose
   transcript never launched it, so it was listed nowhere as running. It is now listed there from its sidecar. An
   agent stopped by the snapshot is also revived if its own transcript gains a line more than 30 seconds later.

3. **A missing `finished` flag cannot tell a killed agent from a running one.** Agents ended by `killed` or `stopped`
   notifications get neither `finished` nor `stoppedByUser` (4 seen), so the sidecar can confirm a completion but never
   refute one.

   **Fixed in 0.6.4** where it showed: nested agents, whose status came from the transcript's mtime alone, read
   'working' for up to 30 minutes after finishing. The end flag now stops them; a missing flag still means unknown.
   Level-1 agents were never affected.

4. **A regenerated fixture could be huge (resolved here).** `api-request-shape.jsonl` grew from 18.5 KB to 545 KB when
   regenerated: three lines of about 500 tool definitions each, a function of how many tools the developer has
   installed. The generator had no size cap for a sampled fixture line, so the committed file was kept at its previous
   version until the cap existed. It now trims arrays to 20 items before redaction (see
   [The generator changes](#the-generator-changes)), and the regenerated file is 10 KB.

## Automated verification and limits

- `npx tsc --noEmit`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build` and
  `npm run compile:scripts` all pass.
- The key guards (`keySafety`, `builtInTools`, the walker, the redactor and the baseline sanitizer), the walker/redactor
  parity matrix, the fixture cap and bucket-key validation, and `schema:drift` have unit tests. Mutation checks killed
  every mutant tried on the guards and on the drift parser. Three independent reviews (TypeScript, design and security)
  were run on the final diff and their findings fixed.
- The regenerated artifacts (observations, generated reference, fixtures, snapshot) were scanned against the tool and
  parameter vocabulary of the non-public MCP servers found in the local transcripts, with one false positive, a generic
  `session_id` field. A scan only finds vocabulary it already knows, so the review of new keys stays required (see the
  residual risks under [The generator changes](#the-generator-changes)).
- The golden-master snapshot was updated and reviewed by eye: 20 new entries (a `Session` and a `detectSubagents` result
  for each of the 10 kinds), every `Session` empty (`status: stopped`, no subagents, no turn fields). In the 7 entries
  that changed, the `Sample text N` placeholders were renumbered. The re-sampled fixtures also changed the length of
  three `knownProjectDirs` lists, flipped one `lastEntryIsApiError` from `true` to `false` (a different `assistant` line
  was sampled) and gave one `Session` (`system:compact_boundary`) `isSidechain: true` (its sample now includes a
  sidechain line).
- The mtime channel was not measured. A write of a new kind after the last turn (the exit flurry, or startup lines)
  counts as a recent write for the default 60 seconds. At exit `cost-state` settles it; at startup it is unmeasured. Both
  the regression test and the 9,216-file comparison pin the mtime, so neither can see it.
- The line-by-line replays pin the file mtime to the original's, and only append; truncation and in-place rewrites were
  not replayed. Rewake never fired in them (every agent file was more than 30 minutes old).
- Grandchild subagents, Antigravity and Codex were not re-validated here; the two other logs hold no new kind.
- Every number above comes from scripts run against the local corpus on 2026-12-18 and 2026-12-19 UTC; the corpus changes
  as Claude Code cleans up old transcripts, so rerunning them later gives different totals.
