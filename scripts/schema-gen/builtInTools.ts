/**
 * The tools whose `input` parameter names may be recorded literally: Claude Code's OWN built-in
 * tools (Bash's `command`, Read's `file_path`, ...). keySafety.ts's `isUnlistedToolInputKey`
 * collapses the `input` of every other tool call, judged from the sibling `name` (and from a
 * `server_name`, which marks an MCP-connector block whatever its bare tool name is).
 *
 * A tool call's `input` holds the tool's own parameter names, and this repo is public: the
 * redactor scrubs VALUES only, so a parameter NAME that reaches the committed schema artifacts is
 * published as it is. Claude Code's own parameter vocabulary is small and fixed, so it can be
 * vouched for; any other tool chose its own — an MCP server's `mcp__<server>__<tool>`, a bare
 * MCP-connector tool name, a name the model made up — and those names are somebody else's
 * vocabulary (`repo_owner`, `issue_body`, project words). The rule is therefore a positive list
 * that FAILS CLOSED: a name nobody listed collapses `input` onto `[dynamic-key]`, so a new kind of
 * caller leaks nothing and only shows up as growth of that placeholder. A rule that recognised the
 * third-party side instead (the `mcp__` prefix) failed open on every spelling it did not know.
 *
 * The match is exact and case-sensitive: `bash`, `BASH` and `Bash ` are not `Bash`.
 *
 * `StructuredOutput` is a built-in tool too, but its `input` is a JSON schema the caller wrote
 * (project vocabulary), so it is deliberately NOT listed; keySafety.ts's
 * `isStructuredOutputPayloadKey` also collapses it by name, so listing it later could not
 * un-collapse it, and builtInTools.test.ts pins the exact members.
 *
 * Listing a tool vouches for its own parameter NAMES, not for the keys of a map one of them
 * carries, so a tool whose `input` holds such a map stays off the list until a guard for that map
 * exists. A host-provided tool can do this: `Artifact`'s `input.files` is keyed by file path.
 * Path-shaped keys (a `/` or a `.`) collapse by shape (`isSchemaLikeKey`), but a bare-word key
 * (`LICENSE`) would not — the `trackedFileBackups` case — so `Artifact` is deliberately NOT listed
 * and its whole `input` collapses. `files` cannot become a container by name: in four other
 * places it is an array of objects with fixed field names.
 *
 * Adding a tool is a reviewed decision — a wrong entry publishes a third party's vocabulary:
 *  1. Check it is Claude Code's own tool, not an MCP, plugin or user tool a transcript happens to
 *     mention: the tool inventory the CLI offers the model lists it by that exact name, or the CLI's
 *     own text (tool descriptions, system prompt) names it; and it is used across many sessions
 *     and CLI versions. The installed binary's string table stores identifiers WITHOUT quotes, so
 *     search it for the bare name as a whole word, not for a quoted string; a miss is not proof (a
 *     tool the host provides, like `ListAgents`, is not in it). Then look at its `input` in the
 *     corpus for a nested map keyed by content (file paths, ids): that needs its own guard.
 *  2. A built-in that is missing here shows up as `input.[dynamic-key]` (a standalone line such as
 *     `call-started`) or `message.content.[].input.[dynamic-key]` (an assistant `tool_use` block)
 *     growth in `npm run schema:drift`, never as a leak. Only then add its name, and the same
 *     name to the pin in builtInTools.test.ts.
 *
 * The current members are the PascalCase names the 2.1.353 corpus shows in at least five
 * sessions across at least three CLI versions, each one a tool of the CLI or its host.
 */
export const BUILT_IN_TOOL_NAMES: ReadonlySet<string> = new Set([
  'Agent',
  'AskUserQuestion',
  'Bash',
  'Edit',
  'EnterWorktree',
  'ExitWorktree',
  'Glob',
  'Grep',
  'ListAgents',
  'Monitor',
  'Read',
  'ScheduleWakeup',
  'SendMessage',
  'Skill',
  'TaskStop',
  'ToolSearch',
  'WebFetch',
  'WebSearch',
  'Write',
]);
