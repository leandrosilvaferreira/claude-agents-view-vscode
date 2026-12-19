import { describe, it, expect } from 'vitest';
import { BUILT_IN_TOOL_NAMES } from './builtInTools';

// Every name here is published as a literal `input` parameter vocabulary, so the list is pinned
// member by member: growing it is a reviewed decision (see the doc comment in builtInTools.ts).
describe('BUILT_IN_TOOL_NAMES', () => {
  it('lists exactly Claude Code’s own tools — widening it would publish a third party’s parameter names', () => {
    expect([...BUILT_IN_TOOL_NAMES].sort()).toEqual([
      'Agent',
      'Artifact',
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
  });

  it('does not list StructuredOutput: its input is a JSON schema the caller wrote, not the tool’s own parameters', () => {
    expect(BUILT_IN_TOOL_NAMES.has('StructuredOutput')).toBe(false);
  });
});
