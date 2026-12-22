import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

const state = vi.hoisted(() => ({
  home: '',
  changes: [] as Array<(uri: { fsPath: string }) => void>,
}));

vi.mock('os', async (importOriginal) => ({
  ...(await importOriginal<typeof os>()),
  homedir: () => state.home,
}));

vi.mock('../logger', () => ({ logDebug: vi.fn() }));

vi.mock('vscode', () => ({
  EventEmitter: class {
    event = vi.fn();
    fire = vi.fn();
    dispose = vi.fn();
  },
  TreeItem: class {
    constructor(public label: string) {}
  },
  ThemeIcon: class {
    readonly testMock = true;
  },
  ThemeColor: class {
    readonly testMock = true;
  },
  RelativePattern: class {
    readonly testMock = true;
  },
  Uri: { file: (fsPath: string) => ({ fsPath }) },
  TreeItemCollapsibleState: { None: 0, Expanded: 2 },
  workspace: {
    workspaceFolders: [],
    createFileSystemWatcher: () => ({
      onDidChange: (callback: (uri: { fsPath: string }) => void) => state.changes.push(callback),
      onDidCreate: vi.fn(),
      onDidDelete: vi.fn(),
      dispose: vi.fn(),
    }),
  },
}));

import { EVENT_COALESCE_MS, SessionTreeDataProvider } from '../sessionTreeDataProvider';
import { BrandTreeItem } from '../treeItems';
import { Session } from '../types';

// Claude Code's EnterWorktree renames `<base>/<id>.jsonl` into the worktree's own project directory.
describe('SessionTreeDataProvider transcript moved into a worktree', () => {
  const SESSION_ID = '3c9a7f10-2b4d-4e8a-9c61-7d5e0a1b2c3d';
  const IN_BASE = { gitBranch: 'main', cwd: '/Users/dev/sample-app' };
  const IN_WORKTREE = { gitBranch: 'worktree-alpha', cwd: `${IN_BASE.cwd}/.claude/worktrees/alpha` };
  let provider: SessionTreeDataProvider;
  let oldPath: string;
  let newPath: string;

  function line(type: 'user' | 'assistant', place: typeof IN_BASE, content: unknown): string {
    const timestamp = new Date().toISOString();
    const message = { role: type, content };
    return JSON.stringify({ type, sessionId: SESSION_ID, ...place, timestamp, message }) + '\n';
  }

  function agentLaunch(): string {
    const input = { name: 'sample-agent', description: 'Sample task' };
    const block = { type: 'tool_use', id: 'toolu_sample01', name: 'Agent', input };
    return line('assistant', IN_WORKTREE, [block]);
  }

  function enterWorktree(appended: string): void {
    fs.renameSync(oldPath, newPath);
    fs.appendFileSync(newPath, appended);
  }

  /** The Claude watcher registers first; one call is one coalescing window. */
  async function report(...files: string[]): Promise<void> {
    for (const fsPath of files) state.changes[0]({ fsPath });
    await vi.advanceTimersByTimeAsync(EVENT_COALESCE_MS + 10);
  }

  function session(): Session {
    const brands = provider.getChildren() as BrandTreeItem[];
    const found = brands.flatMap((brand) => brand.sessions).find((s) => s.id === SESSION_ID);
    if (!found) throw new Error('session is not in the tree');
    return found;
  }

  function expectMovedSessionWithItsAgent(): void {
    expect(session().logFilePath).toBe(newPath);
    expect(session().gitBranch).toBe(IN_WORKTREE.gitBranch);
    expect(session().subagents).toMatchObject([{ name: 'sample-agent', status: 'working' }]);
  }

  beforeEach(async () => {
    vi.useFakeTimers();
    state.home = fs.mkdtempSync(path.join(os.tmpdir(), 'relocation-provider-'));
    vi.stubEnv('CODEX_HOME', path.join(state.home, '.codex'));
    state.changes = [];
    const projects = path.join(state.home, '.claude', 'projects');
    oldPath = path.join(projects, '-Users-dev-sample-app', `${SESSION_ID}.jsonl`);
    newPath = path.join(projects, '-Users-dev-sample-app--claude-worktrees-alpha', `${SESSION_ID}.jsonl`);
    fs.mkdirSync(path.dirname(oldPath), { recursive: true });
    fs.mkdirSync(path.dirname(newPath), { recursive: true });
    // Ends on a user turn, which keeps the session 'working' long after its last write.
    fs.writeFileSync(oldPath, line('user', IN_BASE, 'Sample request'));
    provider = new SessionTreeDataProvider();
    await provider.activateMonitoring();
    expect(session().status).toBe('working');
  });

  afterEach(() => {
    provider.dispose();
    vi.useRealTimers();
    vi.unstubAllEnvs();
    fs.rmSync(state.home, { recursive: true, force: true });
  });

  it('shows the moved session and its working subagent after a watcher event for the new path', async () => {
    enterWorktree(agentLaunch());

    await report(newPath);

    expectMovedSessionWithItsAgent();
  });

  it('shows the moved session and its working subagent after a full scan', async () => {
    enterWorktree(agentLaunch());

    await provider.loadSessions();

    expectMovedSessionWithItsAgent();
  });

  it.each(['old first', 'new first'])('is not displaced by a late event for the old path (%s)', async (order) => {
    // No subagent here: a working one would outrank the empty parse of a missing file by itself.
    enterWorktree(line('user', IN_WORKTREE, 'Sample follow-up'));
    // Older than that empty parse, whose lastInteractionTime is "now".
    const written = new Date(Date.now() - 5_000);
    fs.utimesSync(newPath, written, written);

    await report(...(order === 'old first' ? [oldPath, newPath] : [newPath, oldPath]));

    expect(session().logFilePath).toBe(newPath);
    expect(session().gitBranch).toBe(IN_WORKTREE.gitBranch);
  });

  it('keeps the known session while only the old path has been reported', async () => {
    enterWorktree(agentLaunch());

    await report(oldPath);

    expect(session().sessionTitle).toBe('Sample request');
    expect(session().gitBranch).toBe(IN_BASE.gitBranch);

    await report(newPath);

    expectMovedSessionWithItsAgent();
  });
});
