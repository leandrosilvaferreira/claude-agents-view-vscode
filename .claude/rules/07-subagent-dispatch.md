---
paths:
  - "**/*"
---

# Subagent Dispatch

## Rule

When dispatching subagents for any implementation, review, or analysis task:

1. **Consult the `## Workflow & Agents` table in CLAUDE.md** before choosing an agent.
2. **Use the specialist that matches** the task type — never the generic agent when a specialist is listed.
3. **Pass the exact name** as `subagent_type` in the dispatch.

## Model policy

- **Main session: Opus 5.6, orchestrator only.** It plans, decides, briefs the agents, judges
  what comes back, integrates, runs the final checks, commits and releases.
- **Subagents: Sonnet 5.6.** Heavy research (corpus audits, log or transcript analysis,
  exploration over many files), implementation, tests, docs and reviews go to the matching
  specialist with `model: "sonnet"`.
- **Only exception:** a step that costs more to brief than to do, such as an obvious one-file
  edit or a single lookup.
- The alias `sonnet` resolves through `ANTHROPIC_DEFAULT_SONNET_MODEL` in the developer's own
  `~/.claude/settings.json`. To see what a dispatch really ran on, read `resolvedModel` in its
  launch result in the session transcript.
- **Never pin a model or an effort level in this repo's `.claude/settings.json`**, nor model IDs
  in agent frontmatter. A project value silently beats the developer's own choice:
  `CLAUDE_CODE_EFFORT_LEVEL` there forced `max` on every session, whatever `/effort` said.

## Superpowers bridging

The root `CLAUDE.md` "## Workflow & Agents" section contains a
"Superpowers → Project Specialists" table built from the agents installed in THIS
project. When a superpowers skill example shows `general-purpose`, consult that table
and dispatch the listed specialist instead. Only fall back to `general-purpose` when no
specialist row covers the task.

## Dispatch mechanics

- **Parallel by default** — 2+ independent domains → one agent per domain, all
  dispatched **in the same message** (separate messages run sequentially).
  Sequential only when A's output feeds B. Never two agents writing the same file.
- **Self-contained prompt** — a subagent inherits none of this conversation: give it
  scope, goal, constraints, and the expected output shape. It may also lack MCP servers
  you have — fetch what it needs yourself and paste the result into its prompt.
