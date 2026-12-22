# claude-agents-view-vscode

> Project memory for Claude Code. Keep this file short and high-signal —
> bloated memory gets ignored. Put hard guarantees in hooks, not prose.

## Behavioral guidelines

<!-- aia-harness:behavioral — non-negotiable; do not edit, reorder, or remove during enrichment -->

1. **Think before coding** — state assumptions explicitly; if multiple interpretations exist, present them instead of picking silently; say so when a simpler approach exists; if something is unclear, stop and ask.
2. **Simplicity first** — minimum code that solves the problem. No speculative features, no abstractions for single-use code, no unrequested configurability, no error handling for impossible scenarios. If 200 lines could be 50, rewrite.
3. **Surgical changes** — touch only what the request requires; match existing style; don't refactor, reformat, or "improve" adjacent code. Remove orphans _your_ change created; leave pre-existing dead code alone (mention it, don't delete it). Every changed line should trace directly to the user's request.
4. **Goal-driven execution** — turn tasks into verifiable goals ("fix the bug" → "write a test that reproduces it, then make it pass"). For multi-step work, state a brief plan with a verify check per step, then loop until verified.
5. **Main session (Opus 5.6) = orchestrator — it does not implement or do heavy research.** Plan, decide, brief, integrate; ALL delegable implementation, research and analysis goes to specialist subagents on Sonnet 5.6 via `Agent`, every independent front in the same message. Model policy and the only exception: `.claude/rules/07-subagent-dispatch.md`.

## Stack

TypeScript, JavaScript · npm

Architecture: **layered**.

## Canonical commands

Always use these exact commands (do not guess):

- **Install:** `npm install`
- **Lint:** `npm run lint`
- **Format:** `npm run format`
- **Typecheck:** `npx tsc --noEmit`
- **Test:** `npm run test`
- **Build:** `npm run build`

## Releasing

New extension version / release / `.vsix` — "gerar nova versão da extensão", "nova
release", "empacotar/build/ship the extension" — use the **`release-vsix`** skill
(`.claude/skills/release-vsix/`): patch bump + minified build + `.vscodeignore`/bundle-size
guard + install reminder. Don't hand-run `npm run package` for a release; the skill also
verifies nothing extraneous (the harness `.claude/`, vault, `graphify-out/`…) ships.

## Workflow & Agents

Invoke `superpowers:subagent-driven-development` for **non-trivial** implementation — trigger it when the request meets **≥2** of:

- touches **3+ files** or **2+ domains/layers** (UI + agent, API + DB…)
- is a **new feature / epic / cross-cutting refactor** (not a one-line or single-function change)
- needs a **multi-step plan** or ordered tasks, each with its own verification
- has **unclear scope or root cause** and needs exploration before coding

Skip it — implement inline — for typo/copy fixes, single-function edits, config tweaks, or one-file bugs with an obvious cause.

When dispatching subagents, you MUST use the matching specialist agent from the table below — never the generic agent when a specialist is listed. Cross-reference the task type with the "When to use" column and pass the exact name as `subagent_type`.

Model dispatch: an agent's frontmatter `model` wins; a generic dispatch or a project/user agent with no `model` in frontmatter is force-set to `sonnet` by a PreToolUse hook, so it never silently inherits this session's model — except namespaced plugin agents (`plugin:name`), left unrewritten since their frontmatter isn't reliably hook-resolvable. Pass `model` explicitly yourself for those, or to override for complex work: `sonnet` for research, exploration, implementation and review, `opus` only for architectural judgment. The alias `sonnet` must resolve to Sonnet 5.6: `ANTHROPIC_DEFAULT_SONNET_MODEL` in the developer's own `~/.claude/settings.json`.

| Agent                    | When to use                                                                                                                                                                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orchestrator`           | Coordinates multi-agent or cross-domain tasks by subdelegating to specialized agents. Use proactively when a task spans multiple domains or requires parallel subagent execution. MUST BE USED instead of dispatching generic agents directly for complex workflows. |
| `code-reviewer`          | Reviews any code change for bugs, security, error handling, and test coverage. Use proactively after editing any source file. MUST BE USED before merging a pull request.                                                                                            |
| `security-reviewer`      | Reviews code for OWASP Top 10 vulnerabilities, hardcoded secrets, broken auth, and dependency CVEs. Use proactively before any merge that touches auth, input handling, or secrets. MUST BE USED before shipping security-sensitive changes.                         |
| `typescript-reviewer`    | Reviews TypeScript and JavaScript code for type safety (any abuse, non-null assertions), async correctness, injection risks, and prototype pollution. Use proactively after editing .ts or .js files with no React/JSX involvement.                                  |
| `qa-automation-engineer` | Writes and maintains E2E tests (Playwright/Cypress) and CI/CD quality gates. Use proactively after new user flows are implemented or when E2E coverage is missing for a critical path.                                                                               |
| `test-engineer`          | Writes unit and integration tests with TDD discipline, coverage analysis, and edge-case discovery. Use proactively after implementing new logic or when test coverage gaps are identified.                                                                           |
| `database-architect`     | Designs schemas, migrations, indexes, and query strategies for correctness, integrity, and scalability. Use proactively when adding tables, modifying schemas, planning migrations, or diagnosing slow queries.                                                      |
| `devops-engineer`        | Owns deployment, CI/CD pipelines, infrastructure configuration, and production operations. Use proactively when deploying, configuring servers, setting up CI, or troubleshooting production incidents.                                                              |
| `backend-specialist`     | Implements and reviews API endpoints, server-side business logic, authentication, and database integration. Use proactively when building or modifying backend services, REST/GraphQL routes, or persistence layers.                                                 |
| `performance-optimizer`  | Profiles and fixes performance bottlenecks — slow endpoints, high memory usage, poor Core Web Vitals, and database query inefficiency. Use proactively after profiling reveals a bottleneck or when response times degrade.                                          |
| `product-manager`        | Clarifies ambiguous requirements and prioritizes roadmap decisions when requirements are undefined before a story exists. Use when discovery and prioritization need structured analysis.                                                                            |
| `product-owner`          | Translates business objectives into actionable technical specs and defines acceptance criteria for existing stories before implementation begins. Use when a story needs clear acceptance criteria before development starts.                                        |
| `project-planner`        | Breaks features and epics into ordered, executable tasks with clear acceptance criteria. Use proactively when starting a new feature, sprint, or significant refactor that needs a structured plan before implementation begins.                                     |
| `code-archaeologist`     | Reverse-engineers undocumented or legacy code to uncover intent, trace logic, and map hidden dependencies. Use proactively before refactoring unfamiliar legacy code or when you need to understand why existing behavior exists.                                    |
| `debugger`               | Finds the root cause of bugs, crashes, and flaky behavior through systematic, evidence-based investigation. Use proactively when a test fails or a defect is reported, before attempting a fix.                                                                      |
| `explorer-agent`         | Maps an unfamiliar or complex codebase — architecture, patterns, dependencies, and risk areas — to inform planning and integration decisions. Use proactively when onboarding to a new codebase or before planning a cross-cutting change.                           |
| `documentation-writer`   | Produces clear, example-rich technical documentation — READMEs, API docs, runbooks, and guides. Use when documentation is explicitly requested or after a feature ships and needs user-facing docs.                                                                  |
| `penetration-tester`     | Simulates attacker techniques to find exploitable vulnerabilities using PTES and OWASP methodologies. Use proactively before a security release, after adding new auth flows, or when a pentest is required.                                                         |
| `security-auditor`       | Performs defensive SAST reviews, threat modeling, and hardening recommendations using defense-in-depth principles. Use proactively before a major release or after architectural changes that touch auth, data handling, or trust boundaries.                        |

### Superpowers → Project Specialists (mandatory bridging)

<!-- aia-harness:agent-routing — superpowers→specialist bridge; do not remove -->

Superpowers skills (`superpowers:dispatching-parallel-agents`, `superpowers:subagent-driven-development`,
`superpowers:executing-plans`, `superpowers:systematic-debugging`) show `general-purpose` as the default
`subagent_type` in their examples. **Never dispatch `general-purpose` (or a generic
implementer) when a specialist below covers the domain** — pass the specialist's exact
name as `subagent_type` instead.

> Basis: superpowers itself states "User's explicit instructions (CLAUDE.md) — highest
> priority." This section applies that priority over the agent types its examples suggest.
> The normal flow is unchanged (`superpowers:brainstorming` → `superpowers:writing-plans` → `superpowers:subagent-driven-development`);
> only the dispatched `subagent_type` changes.

| When superpowers would use `general-purpose` for…  | Dispatch instead                                              |
| -------------------------------------------------- | ------------------------------------------------------------- |
| Multi-domain feature — subdelegates to specialists | `orchestrator`                                                |
| Review / audit changed code                        | `code-reviewer` / `security-reviewer` / `typescript-reviewer` |
| E2E / QA automation                                | `qa-automation-engineer`                                      |
| Unit / integration tests                           | `test-engineer`                                               |
| Schema / migration / query / data modeling         | `database-architect`                                          |
| Deploy / CI/CD / infra                             | `devops-engineer`                                             |
| Backend / API / server-side / domain logic         | `backend-specialist`                                          |
| Performance profiling / optimization               | `performance-optimizer`                                       |
| Understand legacy code before changing it          | `code-archaeologist`                                          |
| Bug / crash / root-cause analysis                  | `debugger`                                                    |
| Explore / map an unfamiliar codebase               | `explorer-agent`                                              |
| Documentation (only when explicitly requested)     | `documentation-writer`                                        |
| Offensive security / pentest                       | `penetration-tester`                                          |
| Security audit / defensive review                  | `security-auditor`                                            |

## Architecture map

Single-tree VS Code extension. Pipeline: scan log files → parse JSONL → detect
subagents → dedupe/nest → render tree. All source under `src/`:

- **extension.ts** — VS Code entrypoint: `activate`/`deactivate`, registers the tree
  view + 5 commands, gates monitoring on the `claudeAgentsMonitor.enabled` setting,
  delays the first scan ~10s so it doesn't race Claude Code for the log files. Also owns the
  `Agent Monitor` OutputChannel (the provider's diagnostics sink) and reads the two tuning
  settings through `normalizeMonitorSettings`, re-applying them live when they change.
- **sessionTreeDataProvider.ts** — orchestrator + `TreeDataProvider`: owns the session
  Map, the `MonitorSettings`, the watchers (built by `sessionFileWatchers.ts`) and the poll
  tick (`pollIntervalSeconds`, re-armed live by `applySettings`). Detection is event-driven
  and spawns no external process: a watcher event is only buffered in an `eventCoalescer.ts`
  window (`EVENT_COALESCE_MS` = 500 ms, exported from this module), and one flush parses each
  dirty file once, runs ONE status refresh and ONE tree `fire()` — nothing is logged per event.
  The full scan (tick, manual refresh, first load) runs through `singleFlight.ts`, so scans
  never overlap. The per-session refresh work is delegated to `sessionStatusRefresh.ts` with
  the user's activity window; dedupe + background-agent nesting run before the tree is fed. At
  activation it sends `describeMonitoring`'s report to the `Agent Monitor` OutputChannel (and
  `logDebug`); `applySettings` adds one line per settings change. Its three transcript roots
  are built with `canonicalJoin` (`fsPath.ts`) once, at construction.
- **sessionStatusRefresh.ts** — the per-session refresh loop run on every poll tick and every
  coalesced watcher flush: subagent metadata enrichment, then rewake detection, then carried-over
  agent adoption, then running skill-fork adoption, then grandchild attachment, then status LAST —
  enrichment must run immediately before the others so a freshly-available `agentId` is picked up
  the same tick, not the next transcript parse, and status must run after all of them so a subagent
  'working' this tick counts (see its own doc comment). Extracted out of `sessionTreeDataProvider.ts` to stay under
  this repo's 350-line file budget and because vscode-free code here is directly
  unit-testable.
- **sessionFileWatchers.ts** — the only place `vscode.workspace.createFileSystemWatcher` is
  called: one `RelativePattern` watcher per Claude, Antigravity and Codex root (the first two
  only once their directory exists; Codex is always registered). Returns a `WatcherStatus`
  (`brand`, `root`, optional `problem`: missing directory / registration failure) per root
  instead of logging, and logs nothing itself, least of all per event. `describeMonitoring`
  turns the statuses + settings into the activation report the provider sends to the
  `Agent Monitor` OutputChannel: platform, one line per root (watching, or not watched and why),
  the strategy text (event-driven watchers + polling safety net, no external processes), the
  activity window, and a polling-only "fallback active" line only when no root is watched.
  Every path a watcher hands to a callback (`onChange`, `onCodexDelete`) goes through
  `canonicalFsPath` (`fsPath.ts`).
- **fsPath.ts** — `canonicalFsPath(filePath, platform = process.platform)` and
  `canonicalJoin(...parts)` (`path.join` + the same canonicalization): on Windows, upper-cases
  the single leading drive letter so the two spellings of one file agree — VS Code's
  `Uri.fsPath` (always lower-case, `c:\…`) and what the scan builds from `os.homedir()` /
  `CODEX_HOME` (normally `C:\…`, but a hand-set `CODEX_HOME` can be `d:\…`). UNC, relative and
  empty strings are left alone, and on any other platform the path is returned untouched.
  Applied at both ends — every `uri.fsPath` the watchers hand out, and the provider's three
  transcript roots (every scanned path is built from them) — so path-keyed state (`LogParser`'s
  byte-offset cache, the Codex delete `===` match) never sees two spellings of one file. Pure,
  never throws, vscode-free.
- **eventCoalescer.ts** — `createEventCoalescer(flush, delayMs)`: buffers keyed watcher events
  and hands them over as ONE batch per window. The window opens at the FIRST event and is never
  re-armed — a trailing-edge debounce would starve while a transcript is appended to
  continuously — so latency is bounded by `delayMs`. A throwing `flush` is logged, never
  rethrown (it runs from a timer). vscode-free.
- **singleFlight.ts** — `singleFlight(task)`: two runs never overlap; calls arriving during a
  run share ONE follow-up run, so a burst costs at most two. A rejected run never wedges the
  lock; callers MUST attach a rejection handler. vscode-free.
- **monitorSettings.ts** — `MonitorSettings` (`activityWindowMs`, `pollIntervalMs`) and the
  pure `normalizeMonitorSettings`, which clamps the raw `claudeAgentsMonitor.*` values at read
  time because a user can hand-edit settings.json past the manifest's min/max. The activity
  window defaults to `RECENT_WRITE` and caps at `IDLE_CEILING`; `package.json` restates the
  bounds and a test keeps the two in step. vscode-free.
- **claudeCompatNotice.ts** — the "unvalidated Claude Code version" warning:
  `createClaudeCompatNotifier(notify)` warns once per provider when a session's
  `claudeVersion` is newer than the pinned `KNOWN_COMPATIBLE_CLAUDE_VERSION`
  (`claudeCompat.ts`). Extracted out of `sessionTreeDataProvider.ts` for the 350-line
  budget; vscode-free — the provider injects `showWarningMessage` as `notify`.
- **sessionScanner.ts** — discovers Claude (`~/.claude/projects/**/*.jsonl`) and
  Antigravity (`~/.gemini/.../transcript.jsonl`) log files. Pure, never throws. Also
  `isClaudeSessionFile`: the layout test (`<project>/<id>.jsonl`) the recursive watcher applies
  before registering a changed file as a session — a Workflow run's `journal.jsonl` carries no
  `isSidechain` flag and would otherwise appear as a phantom session named `journal`.
- **logParser.ts** — incremental JSONL parser (caches a per-file byte offset, reads
  only appended bytes — in bounded `READ_CHUNK_BYTES` (8 MiB) chunks through
  `chunkedLineReader.ts`, never as one Buffer/string — plus a per-file `seenToolUseIds`
  set carried across those incremental reads — subagentDetector.ts's guard against
  re-appended history lines); builds a `Session`, delegates title, subagent and
  project-path extraction. Drops `api-request-blob` lines (CLI 2.1.301+) before any reader:
  copies of turns already parsed from their own entries (`isApiRequestBlob`,
  `transcriptEntry.ts`). `new LogParser(projectsDir, { readChunkBytes, maxLineBytes })`
  shrinks the chunk and the line limit (tests only; an invalid value falls back to the
  default).
- **chunkedLineReader.ts** — `readLinesInChunks`: reads a byte range of an open file in
  bounded chunks, splits on the raw newline BYTE (0x0A) and decodes each COMPLETE line
  separately as UTF-8, so a multi-byte character straddling a chunk boundary can't be cut.
  A line over `MAX_LINE_BYTES` (64 MiB) is dropped whole — its bytes are read and thrown away
  as they stream past, never buffered, until its newline — and a line that cannot be decoded
  is skipped; one byte-count-only debug line per call, never the path. Returns the resume
  offset: the start of the trailing fragment that has no newline yet (byte-exact: never
  inside a character, never negative), or the end of what was read when that ends on a
  newline or inside a dropped line, so the cursor never passes a line still being written
  and dropped bytes are never re-read. Memory is bounded by one chunk plus one line of at most
  `MAX_LINE_BYTES`. A read error stops at the last complete line instead of throwing, so a
  retry never feeds a line twice. Replaces the single `Buffer.alloc(fileSize - offset)` + one
  `toString('utf8')` that overflowed V8's ~512 MiB string limit on transcripts of several
  hundred MB. vscode-free.
- **projectPathResolver.ts** — works out which project a transcript belongs to: Claude
  Code's `cwd` (preferred) or its ambiguous, POSIX-shaped encoded directory name (raw
  name on Windows until `cwd` self-corrects it), Antigravity's prose metadata /
  tool-call `Cwd`, else walks up for a project marker.
- **sessionActivity.ts** — decides whether a session is still running from file activity
  alone (no process inspection, so it reads the same on macOS, Linux and Windows): a write
  within the activity window (the transcript's mtime via `lastInteractionTime`; default
  `RECENT_WRITE`, configurable up to `IDLE_CEILING`), a user turn awaiting a reply, a
  thinking-only last turn, or live subagents. Neither CLI holds the transcript open between
  appends, so a write is the only direct liveness signal. Codex sessions ignore the window
  (their status comes from `codexTurnStatus`). One signal outranks all the heuristics: the
  CLI's `cost-state` shutdown snapshot as the file's tail (`Session.shutdownRecorded`,
  `turnSignals.ts`) means the process exited, so the session is 'stopped' at once unless a
  subagent is still 'working' on positive evidence of life — see `subagentCompletion.ts`.
- **subagentDetector.ts** — detects subagent start/stop from a log entry across both
  Claude and Antigravity shapes, incl. async-launch ACK vs real `<task-notification>`.
  Four Claude launch shapes: classic `Agent` tool, `<forked-skill-launch>` on a
  `type:"system"` entry (a `context: fork` skill run as a slash command, like `/code-review`),
  the same fork started by the MODEL through the `Skill` tool — only its tool_result says so
  (`status:"forked"`, 2.1.288+; `forkedSkillDetector.ts`'s `detectForkedSkillResult`): an ACK with
  `background: true`, the completion itself without it (synchronous, seen since 2.1.325), so the parser
  also keeps the unanswered `Skill` calls (`noteSkillCalls`) to list such a run meanwhile — and
  in-process teammates (grandchildren — deliberately not detected).
  Skips a launch/SendMessage `tool_use` id already seen earlier in the same file
  (`seenToolUseIds`/`isReplay`, Claude-only): Claude Code re-appends earlier history lines
  verbatim (same ids/timestamps) on relocation/resume, and replaying them either resurrected
  a finished subagent or "resumed" one via a stale SendMessage. A resume records `resumedAt` and
  does not revive a run whose completion was already written. Also calls
  `detectAgentsKilled` (subagentCompletion.ts) on every entry.
  See `.claude/memory/architecture-subagent-dispatch-mechanisms.md`.
- **subagentCompletion.ts** — the completion half of `subagentDetector` (split out for the
  350-line budget): the three real completion shapes — synchronous `tool_result`,
  `<task-notification>`, and an in-process teammate's `<teammate-message>`
  `idle_notification` — after the launch/resume ACK filter of `subagentLaunchAck.ts`. That
  async/teammate/forked ACK (or a `<forked-skill-launch>` at launch) also flags the subagent
  `isBackground`, which
  `detectAgentsKilled` uses to stop every still-`working` BACKGROUND subagent on a
  `system:agents_killed` entry (Claude Code 2.1.258+, no Antigravity equivalent) while
  leaving a synchronous Agent call — no such ACK exists for it — alone. One completion reaches
  the parent in up to three lines, so `stop()` ignores one older than the agent's latest resume or
  stop, a `queue-operation` `remove` (stamped with its removal time) only stops an agent never
  stopped nor resumed, and a notice delivered as a user turn is timed by `sentAtMs`. A
  `cost-state` entry (the CLI's shutdown snapshot, written as the process exits, and also on
  `/clear` and conversation switches) is different: it stops EVERY subagent, foreground included,
  with no `stoppedAt`, and stops grandchildren too (`nestedSubagents.ts`) — an update/restart
  otherwise left the dead session and its agents 'working' as a ghost row beside the successor
  session. Only a new line in a subagent's own transcript revives it (`subagentRewake.ts`).
- **subagentLaunchAck.ts** — the launch/resume ACK half of `subagentCompletion.ts` (split out
  for the 350-line budget): the ACKs that must NOT read as completions (`async_launched`,
  `teammate_spawned`, a model-invoked skill's `forked` with `background: true` — without it the
  synchronous fork's result IS its completion — SendMessage's `resumedAgentId`, a
  queued-message `{success:true, pin}`,
  or a teammate-inbox send `{success:true, routing}`), plus what a launch `tool_result`
  records about the subagent (`agentId`, `isBackground`). Never stops a subagent.
- **sidecarReader.ts** — reads the `agent-<id>.meta.json` sidecars from both candidate
  directories (the transcript's own and every one `projectPath` has encoded to — they can
  differ on a Claude Code older than 2.1.352, inside a worktree), dedupes across them, and caches by filename set so a refresh that
  changed nothing re-parses nothing. `isSidecarMarkedStopped` reads the CLI's
  `finished`/`stoppedByUser` end flag fresh; absent means unknown, never running.
- **subagentMetadata.ts** — fills a detected subagent's real name/model/`agentId` from
  the sidecar, joined on `toolUseId`. Runs on parse (`logParser`) AND on every refresh
  tick (`sessionStatusRefresh.ts`), immediately before nested-subagent attachment — the
  latter exists so `agentId` isn't stuck unfilled for a subagent's entire live run.
- **subagentRewake.ts** — re-checks a subagent the parser marked 'stopped', within a 24h
  horizon of `stoppedAt` (older candidates are skipped before touching disk): if its own
  `agent-<agentId>.jsonl` was written again after `stoppedAt` (past a 30s write-latency
  slack margin) and recently (`IDLE_CEILING`), it quietly resumed after its completion
  `<task-notification>` and is flipped back to 'working'. An agent stopped by the shutdown
  snapshot is dated from the parent transcript's mtime and revived only if its own transcript
  holds a line more than 30s newer (the CLI re-stamps mtimes without appending). Runs on the
  refresh tick, between metadata enrichment and grandchild attachment (`sessionStatusRefresh.ts`)
  since it needs `agentId` filled first. Antigravity has no sidecars/agentId, so it no-ops for
  that brand.
- **nestedSubagents.ts** — attaches grandchildren (subagents launched by a subagent) via
  the sidecar's `parentAgentId`, one level deep; status from a best-effort mtime guess, overridden
  by the sidecar's end flag. Runs on
  the refresh tick (via `sessionStatusRefresh.ts`), NOT on parse: a background subagent
  writes only two lines to the parent transcript, so parse-driven refresh would go stale
  exactly while it works.
- **carriedOverSubagents.ts** — `/clear` with an agent running moves it to the NEW session's
  `subagents/` directory, whose transcript never launched it. Adds it from its sidecar (marked
  `carriedOver`) when its transcript is beside the sidecar AND under another session of the same
  project; stopped by the end flag or the shutdown snapshot, working only while a recent line
  exists. Agents are listed before every read, so kill, completion and shutdown lines reach them;
  the first read, which finds the project directories, adopts and then reads again. Claude Code
  only. Its `adoptRunningSkillForks` (refresh tick) also lists a synchronous skill fork while it
  runs: a sidecar whose `toolUseId` is an unanswered `Skill` call gives the row that id, so the
  result completes it; same stop rules, and a shutdown snapshot closes the open calls. The sidecar
  of a headless run or of 2.1.325 has no `toolUseId`, so such a fork shows only once it ends.
- **transcriptTail.ts** — `lastLineTime` (newest line `timestamp`, read in a window growing from
  64 KiB to 16 MiB, cached by file size) and `mtimeOf`; never throws.
- **nameExtractor.ts** — derives the session title from the first real user prompt,
  skipping slash-command scaffolding and `isMeta` turns.
- **sessionDedupe.ts** — dedupe key, stable relevance ranking,
  background-agent → launcher matching, `applyNestedAgentLiveness` (promotes a launcher to
  'working' when its matched nested agent still is, since `computeSessionStatus` only sees
  same-file subagents), `upsertIfMoreRelevant` (the collision-safe map insert, so a same-id
  stub left by an older Claude Code's worktree entry can never overwrite the real session), and
  `registerSession`, which wraps it at both of `sessionTreeDataProvider`'s insert points:
  `EnterWorktree` RENAMES the transcript into the worktree's project directory, and the parse of
  the old path would otherwise keep the slot — 'working', old branch, no subagents — for up to
  `IDLE_CEILING`, because the new parse has no computed status until it is in the map. A
  transcript gone from disk never takes or holds the slot; that check is this module's only `fs`
  access.
- **treeItems.ts** — the `vscode.TreeItem` subclasses (Brand/Session/SubAgentGroup/
  SubAgent/Message) + model-badge and relative-time formatting, and `buildRootItems` (the
  root rows, extracted from the provider's `getRootItems`).
- **subagentTreeChildren.ts** — pure builders for the subagent and nested-subagent
  (grandchild) tree levels, extracted from `sessionTreeDataProvider` — including
  `getSessionGroupChildren`, the Working/Completed Agents folders under a session.
- **types.ts** — the `Session` and `SubAgent` domain shapes.
- **logger.ts** — best-effort debug log in the OS temp dir; never throws and never logs about
  itself. `createDebugLogger({ file, maxBytes })` is the testable factory behind `logDebug`:
  capped at `MAX_LOG_BYTES` (2 MiB) with one `<file>.1` backup (a file at least twice the cap
  is deleted instead), created 0600. Hardening is descriptor-based: it opens with
  `O_NOFOLLOW | O_NONBLOCK` (POSIX; 0 elsewhere), then `fstat`s the descriptor on EVERY append
  and refuses anything that is not a regular file with one link owned by the current user
  (where the OS has uids) — a symlink, hard link, FIFO or foreign-owned file present at open
  time is never written and the entry is silently dropped (a hard link planted between `open`
  and `fstat` is a known, `fs.protected_hardlinks`-mitigated race). The first-use `fchmod` is on the descriptor too and runs
  before any rotation, so a legacy 0644 log never becomes a world-readable `.1`. The size for
  the rotation decision comes from that same fstat; rotation itself is by path (rename/unlink
  never follow a link) and the reopened file is vetted again. Reads `fs.constants` at call
  time, not import time: `projectPathResolver.test.ts` mocks `fs` and reaches this module
  through `sidecarReader`.

## Conventions

- **Parsing/scanning never throws** — wrap every `fs`/`JSON.parse` in try/catch that
  logs via `logDebug` and returns an empty/fallback value; a bad log line must never
  break the tree.
- **Keep `vscode` out of the parsing core** — `logParser`, `chunkedLineReader`, `subagentDetector`,
  `subagentCompletion`, `subagentLaunchAck`, `claudeCompatNotice`, `subagentRewake`,
  `nameExtractor`, `sessionDedupe`, `sessionScanner`, `projectPathResolver`, `fsPath`,
  `sessionActivity`, `singleFlight`, `eventCoalescer`, `monitorSettings`, `carriedOverSubagents`,
  `transcriptTail` import no `vscode` and
  are unit-tested in `src/test/`; only `extension.ts`, `sessionTreeDataProvider.ts`,
  `sessionFileWatchers.ts`, `treeItems.ts`, `subagentTreeChildren.ts` touch the VS Code API
  (`eslint.config.mjs`'s `VSCODE_LAYER_MODULES` enforces the split).
- **No external processes** — `child_process` / `node:child_process`, dynamic `import()`,
  `require()` and imports of `module` / `cluster` are lint-banned in `src/**`
  (`no-restricted-imports` + `no-restricted-syntax`; VS Code's own terminal/task APIs are not
  covered). Activity detection is event-driven (watcher events +
  transcript mtime, polling as the safety net); never shell out to `lsof`, `ps` or anything
  else. See CHANGELOG 0.6.0 for why.
- **Parse incrementally** — `LogParser` caches a per-file byte offset and reads only
  appended bytes; never re-read a whole transcript on refresh. Never load the appended region
  as one Buffer/string either: read it in bounded chunks (`chunkedLineReader.ts`) — a
  transcript of several hundred MB exceeds V8's ~512 MiB string limit.
- **Dedupe/ranking stays deterministic and stable** (`isMoreRelevant`) so the tree
  never oscillates between refreshes — don't replace it with naive "newest wins".
- **Comment every log-format quirk** (async-launch ACK vs real completion, sidechain
  phantoms, ambiguous project-dir decoding) — these encode observed transcript reality;
  preserve them when editing parsers/detectors.
- **Support both brands** — Claude Code and Antigravity — behind `type`-branched
  detection; new log-shape handling must cover or explicitly no-op the other brand.
- **User-facing strings are English** (view messages, `package.json` config
  descriptions); code, identifiers, comments and documentation are English too.
- **No machine-specific absolute paths** — never hardcode a developer's own path
  (`/Users/<name>/…`, `C:\Users\<name>\…`, any home dir) in imports, code, tests,
  scripts or docs: it breaks on every other dev's machine and in CI. Imports are
  relative (`./`, `../` — `import-x/no-absolute-path` enforces it); runtime locations
  derive from `os.homedir()`, `__dirname` or `process.cwd()`; docs write `~/.claude/…`.
  Throwaway/scratch scripts too: run them from the repo root and build paths from
  `process.cwd()`. Placeholder paths inside test fixtures (`/Users/dev/…`) are data.

## Engineering rules

<!-- aia-harness:fixed — non-negotiable; do not edit, reorder, or remove during enrichment -->

- Match the style of surrounding code; do not introduce new patterns unprompted.
- Test what can break — business rules, branching logic, money/security/auth, bug regressions; skip trivial getters, wrappers, config, presentational UI (rubric: `.claude/rules/05-testing.md`).
- Run the lint + test commands above before claiming work is complete.
- Never commit secrets; keep them in gitignored env files (`.env`/`.env.local`) — `.claude/settings.local.json` is only for MCP-server credentials referenced by `.mcp.json`.
- Fix every compilation/syntax/lint error found during a session — regardless of whether you edited the file. Never leave the build broken or label errors "pre-existing, not related".
- When performing a code review (user requests it or a workflow triggers it), always use `code-reviewer` and `security-reviewer` and `typescript-reviewer`, applying the `uncle-bob-craft` skill's criteria (Dependency Rule, SOLID in context, code smells) alongside their findings.

@.claude/memory/INSTRUCTIONS.md

@.claude/memory/MEMORY.md
<!-- Generated by aia-harness. Edit freely; re-run /aia-harness:doctor to audit. -->

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:

- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- Investigating code (file search, implementations, call sites, "where is X"): alongside graphify, dispatch specialist subagents (`model: sonnet`) in parallel — never one at a time, never generic-only. Cuts investigation time.

## obsidian-vault

- **obsidian-vault** (`.claude/rules/obsidian.md`) - this project's long-term memory at `vault-obsidian/`, MCP-only access via `mcp__obsidian__*` tools, never direct file access.

Before answering anything that touches a past decision, a failed approach, or a convention spanning modules, or when resuming work from an earlier session, call `mcp__obsidian__search_notes_tool` first. See `.claude/rules/obsidian.md` for the full trigger table, write-tool traps, and access rules.
