export interface SubAgent {
  id: string;
  name: string;
  task: string;
  status: 'working' | 'stopped';
  model?: string; // LLM the subagent runs on (from the Agent tool's `model` input)
  launchId?: string; // Original launch tool_use id, preserved when a SendMessage resume re-keys `id` (subagentDetector.ts) so subagentMetadata's sidecar join keeps matching
  agentId?: string; // Raw agentId from the sidecar filename (agent-<id>.meta.json) — the other form SendMessage's `to` may target when launch set no `name` (subagentMetadata.ts)
  // True once this subagent is confirmed to be running in the background: its ACK carried
  // `status: 'async_launched'`/`'teammate_spawned'`, or `'forked'` with `background: true` (a model-invoked
  // forked Skill), it launched
  // via a `<forked-skill-launch>` (all always run in the background), or it was RESUMED via SendMessage
  // (subagentDetector.ts's reactivateSubagent — Claude Code always resumes a finished subagent in
  // the background, even one originally launched synchronously). Undefined only for a synchronous
  // Agent call still awaiting its own first tool_result — subagentCompletion.ts's
  // detectAgentsKilled relies on that distinction to leave a still-running foreground call alone
  // when every BACKGROUND agent is killed at once.
  isBackground?: boolean;
  logFilePath?: string; // Codex agents have their own rollout transcript.
  lastInteractionTime?: number;
  latestUpdate?: string;
  resumedAt?: number; // Timestamp (ms) of the latest SendMessage that resumed it: an older completion belongs to the run before that
  stoppedAt?: number; // Timestamp (ms) of the transcript entry that last marked this subagent stopped (subagentCompletion.ts) — subagentRewake.ts compares it with the subagent's own transcript mtime. The shutdown snapshot has no timestamp: there subagentRewake.ts stamps the session transcript's mtime instead
  // "Grandchildren": subagents THIS subagent launched itself (joined on the sidecar's
  // parentAgentId — see subagentMetadata.ts's attachNestedSubagents). Deliberately one level
  // only — a depth-3 chain (a grandchild's own children) is truncated, not represented here.
  children?: SubAgent[];
  // Set by subagentCompletion.ts's detectSessionShutdown: the CLI's shutdown snapshot followed this
  // subagent, so its host process exited with it. nestedSubagents.ts keys the grandchildren's
  // 'stopped' off THIS flag, not off Session.shutdownRecorded — that latch self-clears the moment
  // the session is resumed, while the grandchildren still died with the old process.
  // subagentRewake.ts clears it when the subagent's own transcript shows a line written after the
  // snapshot (it outlived it); carriedOverSubagents.ts sets it where still unset in a shut-down session.
  endedWithSession?: boolean;
  // Listed from a sidecar by carriedOverSubagents.ts: this transcript never launched it (`/clear`
  // moved a running agent here). Each refresh rebuilds these entries from the sidecars.
  carriedOver?: boolean;
}

export interface Session {
  id: string; // The session UUID or Conversation ID
  projectHash: string; // Raw project-hash directory name or ID
  projectPath: string; // Resolved project absolute path
  // Every ~/.claude/projects encoded directory name (sidecarReader.ts's encodeProjectDir)
  // `projectPath` has ever resolved to over this session's life, most-recently-used order (a
  // revisited dir moves to the end, so the CURRENT dir is always last), deduped.
  // `projectPath` alone only reflects the LATEST cwd seen — a session that enters a git
  // worktree, dispatches subagents there (their sidecars land ONLY under the worktree's own
  // encoded directory), then leaves the worktree has `projectPath` revert to the base cwd,
  // which would otherwise silently and permanently drop the worktree directory from
  // sidecarReader.ts's candidateMetadataDirs search (real corpus, 14-day audit 2026-08-21: 27
  // of 34 worktree-split sessions ended exactly this way). Maintained in projectPathResolver.ts's
  // setProjectPath, the only place `projectPath` is ever set — never assign `projectPath`
  // directly from a new call site without also going through that same helper, or both the
  // membership and the MRU ordering guarantees silently break for it.
  knownProjectDirs?: string[];
  projectName: string; // Human-readable project folder name or user prompt
  gitBranch: string;
  status: 'working' | 'stopped' | 'error';
  lastInteractionTime: number; // Unix timestamp in ms
  subagents: SubAgent[];
  logFilePath: string;
  type: 'claude-code' | 'antigravity' | 'codex';
  codexParentThreadId?: string;
  codexAgentName?: string;
  codexAgentTask?: string;
  codexAgentPath?: string;
  codexSpawnedTasks?: Record<string, string>;
  codexLatestUpdate?: string;
  codexTurnStatus?: 'working' | 'stopped' | 'error';
  nameFromPrompt?: boolean; // Flag indicating if sessionTitle was captured
  sessionTitle?: string; // First user prompt (session name as shown in Claude/AG tab)
  titleIsCustom?: boolean; // sessionTitle came from a user rename — nothing generated may override it
  model?: string; // LLM the session runs on (from assistant `message.model`)
  isSidechain?: boolean; // True if this transcript is a subagent sidechain, not a standalone session
  lastEntryType?: string; // `type` of the last transcript entry — 'user' means Claude still owes a reply
  lastEntryIsThinking?: boolean; // Last conversational turn was a thinking-only block — mid-turn, still working
  lastEntryIsInterruption?: boolean; // Last user turn was Claude Code's own interruption sentinel (Esc), not a real prompt — overrides the 'user' reading of lastEntryType above. Recomputed on every message-bearing turn like lastEntryType, so it self-clears the moment a genuine next turn lands.
  shutdownRecorded?: boolean; // Latch: the CLI's shutdown snapshot (`type:"cost-state"`, appended as the process exits) is the last thing written and no real turn followed it — the process is gone, so the session reads 'stopped' unless subagentRewake.ts finds a subagent still writing after the snapshot. Self-clears to false on the next message-bearing turn (the session was resumed) — see turnSignals.ts's trackShutdownSignal.
  lastEntryIsApiError?: boolean; // Latch: the session's last real signal was an API error — a `system:api_error` entry (which carries no `message` of its own) or an assistant turn carrying `apiError`/`isApiErrorMessage`. Feeds computeSessionStatus's 'error' status. Self-clears back to false the instant any other message-bearing turn follows (Claude Code auto-retries some errors), same latch-that-self-clears shape as lastEntryIsInterruption above — see logParser.ts's trackApiErrorSignal.
  entrypoint?: string; // How the session started: 'claude-vscode'/'cli' = human, 'sdk-*' = spawned agent
  claudeVersion?: string; // Claude Code version stamped on the transcript (`version` field), for compat checks
  worktreeName?: string; // Bare git-worktree name from the last `type:"worktree-state"` entry seen — lets
  // nameExtractor.extractRenamedTitle recognize Claude Code's own auto-stamped `custom-title` (set to this
  // same name on worktree entry) instead of trusting it as a real user rename.
  // `Skill` tool_use ids with no tool_result yet, to skill name (forkedSkillDetector.ts): a forked skill
  // runs inside such a call. Emptied at the shutdown snapshot.
  unansweredSkillCalls?: Map<string, string>;
}
