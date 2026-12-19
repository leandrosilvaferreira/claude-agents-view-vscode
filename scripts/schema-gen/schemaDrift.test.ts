import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import {
  CliIo,
  diffTranscriptShapes,
  formatDriftReport,
  hasStructuralDrift,
  InterfaceDrift,
  isEntryPoint,
  isSafeGitRef,
  runCli,
} from './schemaDrift';

interface InterfaceSpec {
  readonly name: string;
  readonly properties: readonly string[];
}

/**
 * Renders a file shaped like generateTsReference + Prettier output. `stamp` varies every part of it that the
 * drift check must ignore: the Generated stamp, the CLI versions list (unless `cliVersions` pins it) and the
 * per-interface Observed doc line.
 */
function shapesFile(
  interfaces: readonly InterfaceSpec[],
  stamp = 1,
  cliVersions: readonly string[] = [`2.1.30${stamp}`],
): string {
  const header = [
    '/**',
    ' * AUTO-GENERATED — observational reference only.',
    ' *',
    ` * Generated: 2026-12-1${stamp}T00:00:00.000Z`,
    ` * CLI versions observed: ${cliVersions.map((version) => `"${version}"`).join(', ')}`,
    ' */',
  ].join('\n');
  const blocks = interfaces.map(({ name, properties }) =>
    [
      '/**',
      ` * Transcript type \`"${name}"\`. Observed ${stamp * 100} time(s), CLI "2.1.30${stamp}".`,
      ' */',
      `export interface ${name} {`,
      ...properties.map((property) => `  ${property}`),
      '}',
    ].join('\n'),
  );
  return `${[header, ...blocks].join('\n\n')}\n`;
}

const SCOPE_PROPERTY = "'cacheControl.[].value.scope'?: string; // present in 153/388 samples";
const USER_PROPERTIES = ['type: string;', "'message.content': object | string;"];
const STRING_SHAPE = { optional: false, type: 'string' };
const OBJECT_OR_STRING = { optional: false, type: 'object | string' };
const UNREADABLE = 'not a shapes file';
const AGENT_COLOR = 'agentColor: string;';

const BASELINE: readonly InterfaceSpec[] = [
  { name: 'AgentColor', properties: [AGENT_COLOR, SCOPE_PROPERTY] },
  { name: 'UserEntry', properties: USER_PROPERTIES },
];

/** BASELINE with the properties of `UserEntry` replaced. */
function withUserProperties(properties: readonly string[]): readonly InterfaceSpec[] {
  return [BASELINE[0], { name: 'UserEntry', properties }];
}

/** One interface holding the given raw property lines. */
function spellingOf(...properties: string[]): readonly InterfaceSpec[] {
  return [{ name: 'Spelling', properties }];
}

function drift(before: readonly InterfaceSpec[], after: readonly InterfaceSpec[]) {
  return diffTranscriptShapes(shapesFile(before), shapesFile(after));
}

interface VariantCase {
  readonly label: string;
  readonly plain: readonly string[];
  readonly variant: readonly string[];
}

/** Spellings Prettier may give one declaration: all of them must read as the same property. */
const VARIANTS: readonly VariantCase[] = [
  { label: 'a single-quoted name', plain: [AGENT_COLOR], variant: ["'agentColor': string;"] },
  { label: 'a double-quoted name', plain: [AGENT_COLOR], variant: ['"agentColor": string;'] },
  { label: 'an escaped quote', plain: ['"it\'s.path": string;'], variant: ["'it\\'s.path': string;"] },
  {
    label: 'a declaration wrapped onto two lines',
    plain: ["'long.path'?: object | string; // present in 1/2 samples"],
    variant: ["'long.path'?:", '  object | string; // present in 1/2 samples'],
  },
];

describe('diffTranscriptShapes: differences that are not structural', () => {
  it('reports nothing for identical sources', () => {
    const result = drift(BASELINE, BASELINE);

    expect(result).toEqual({
      interfacesAdded: [],
      interfacesRemoved: [],
      interfacesModified: [],
      cliVersionsNewlyObserved: [],
    });
    expect(hasStructuralDrift(result)).toBe(false);
  });

  it('ignores the Generated stamp, the CLI versions, the Observed doc line and the sample-count comments', () => {
    const regenerated: readonly InterfaceSpec[] = [
      {
        name: 'AgentColor',
        properties: [AGENT_COLOR, "'cacheControl.[].value.scope'?: string; // present in 7/9 samples"],
      },
      BASELINE[1],
    ];

    const result = diffTranscriptShapes(shapesFile(BASELINE, 1), shapesFile(regenerated, 2));

    expect(hasStructuralDrift(result)).toBe(false);
  });

  it('lists the CLI versions only the new file observed, and they never change the verdict', () => {
    const before = shapesFile(BASELINE, 1, ['2.1.350', '2.1.352']);
    const after = shapesFile(BASELINE, 2, ['2.1.350', '2.1.352', '2.1.353']);

    const result = diffTranscriptShapes(before, after);

    expect(result.cliVersionsNewlyObserved).toEqual(['2.1.353']);
    expect(hasStructuralDrift(result)).toBe(false);
  });

  it.each(VARIANTS)('reads $label like its plain form', ({ plain, variant }) => {
    expect(hasStructuralDrift(drift(spellingOf(...plain), spellingOf(...variant)))).toBe(false);
    // Not vacuous: the variant alone must come out as exactly one property, not as an unparsed nothing.
    expect(drift(spellingOf(), spellingOf(...variant)).interfacesModified[0].added).toHaveLength(1);
  });

  it('reads a CRLF checkout, wrapped declarations included, like the LF blob git hands back', () => {
    const lf = shapesFile(withUserProperties(["'some.long.path'?:", '  string; // present in 1/2 samples']));

    const result = diffTranscriptShapes(lf, lf.replace(/\n/g, '\r\n'));

    expect(hasStructuralDrift(result)).toBe(false);
  });
});

interface ChangeCase {
  readonly label: string;
  readonly userProperties: readonly string[];
  readonly expected: Omit<InterfaceDrift, 'name'>;
}

const CHANGES: readonly ChangeCase[] = [
  {
    label: 'an added property with its optionality and type',
    userProperties: [...USER_PROPERTIES, "'sessionId'?: string; // present in 2/9 samples"],
    expected: { added: [{ path: 'sessionId', shape: { optional: true, type: 'string' } }], removed: [], changed: [] },
  },
  {
    label: 'a removed property',
    userProperties: ['type: string;'],
    expected: { added: [], removed: [{ path: 'message.content', shape: OBJECT_OR_STRING }], changed: [] },
  },
  {
    label: 'an optionality flip with the shape on both sides',
    userProperties: ['type?: string; // present in 5/9 samples', USER_PROPERTIES[1]],
    expected: {
      added: [],
      removed: [],
      changed: [{ path: 'type', from: STRING_SHAPE, to: { optional: true, type: 'string' } }],
    },
  },
  {
    label: 'a type-union change with the shape on both sides',
    userProperties: [USER_PROPERTIES[0], "'message.content': object;"],
    expected: {
      added: [],
      removed: [],
      changed: [{ path: 'message.content', from: OBJECT_OR_STRING, to: { optional: false, type: 'object' } }],
    },
  },
];

describe('diffTranscriptShapes: structural changes', () => {
  it('reports an added interface with every one of its properties as an addition', () => {
    const added: InterfaceSpec = {
      name: 'CallStarted',
      properties: ['name: string;', "'input.[].key'?: number | string; // present in 1/9 samples"],
    };

    const result = drift(BASELINE, [...BASELINE, added]);

    expect(result.interfacesAdded).toEqual([
      {
        name: 'CallStarted',
        added: [
          { path: 'name', shape: STRING_SHAPE },
          { path: 'input.[].key', shape: { optional: true, type: 'number | string' } },
        ],
        removed: [],
        changed: [],
      },
    ]);
    expect(result.interfacesRemoved).toEqual([]);
    expect(result.interfacesModified).toEqual([]);
    expect(hasStructuralDrift(result)).toBe(true);
  });

  it('reports a removed interface by name only', () => {
    const result = drift(BASELINE, [BASELINE[0]]);

    expect(result.interfacesRemoved).toEqual(['UserEntry']);
    expect(result.interfacesAdded).toEqual([]);
    expect(hasStructuralDrift(result)).toBe(true);
  });

  it.each(CHANGES)('reports $label', ({ userProperties, expected }) => {
    const result = drift(BASELINE, withUserProperties(userProperties));

    expect(result.interfacesModified).toEqual([{ name: 'UserEntry', ...expected }]);
    expect(hasStructuralDrift(result)).toBe(true);
  });
});

describe('diffTranscriptShapes: tolerant parsing', () => {
  it('ignores lines that match nothing, between interfaces and inside a body', () => {
    const noisy = withUserProperties(['not a property line', USER_PROPERTIES[0], '???', USER_PROPERTIES[1]]);
    const source = `leading garbage {{\n${shapesFile(noisy)}\ntrailing garbage ;;\n`;

    expect(hasStructuralDrift(diffTranscriptShapes(shapesFile(BASELINE), source))).toBe(false);
  });

  it('stays linear on a long run of blanks: an unterminated declaration is skipped, a padded one is read', () => {
    const blanks = ' '.repeat(200_000);
    const padded = spellingOf(`padded:${blanks}string;`, `unterminated:${blanks}`);

    const result = drift(spellingOf('padded: string;'), padded);

    expect(hasStructuralDrift(result)).toBe(false);
  });

  it('treats empty input as an empty model', () => {
    const populated = shapesFile(BASELINE);
    const addedNames = diffTranscriptShapes('', populated).interfacesAdded.map((added) => added.name);

    expect(hasStructuralDrift(diffTranscriptShapes('', ''))).toBe(false);
    expect(addedNames).toEqual(['AgentColor', 'UserEntry']);
    expect(diffTranscriptShapes(populated, '').interfacesRemoved).toEqual(['AgentColor', 'UserEntry']);
  });
});

describe('formatDriftReport', () => {
  const after: readonly InterfaceSpec[] = [
    {
      name: 'AgentColor',
      properties: ['agentColor?: object | string; // present in 1/2 samples', SCOPE_PROPERTY, 'extra: number;'],
    },
    {
      name: 'CallStarted',
      properties: ['name: string;', "'input.[].key'?: number | string; // present in 1/9 samples"],
    },
  ];
  const render = (): string => formatDriftReport(diffTranscriptShapes(shapesFile(BASELINE), shapesFile(after, 2)));

  it('leads with the verdict, the counts and what they cover, then the newly observed CLI versions', () => {
    expect(render().split('\n').slice(0, 4)).toEqual([
      'Structural drift: DETECTED',
      'Interfaces: 1 added, 1 removed, 1 modified',
      'Properties in added and modified interfaces: 3 added, 0 removed, 1 changed',
      'CLI versions newly observed: 2.1.302',
    ]);
  });

  it('lists every property of an added interface and the changed paths of a modified one, marked + - ~', () => {
    const report = render();

    expect(report).toContain(
      'Interfaces added:\n  + CallStarted\n    + "name": string\n    + "input.[].key": optional number | string',
    );
    expect(report).toContain('Interfaces removed:\n  - UserEntry');
    expect(report).toMatch(
      /^AgentColor\n {2}\+ "extra": number\n {2}~ "agentColor": string -> optional object \| string$/m,
    );
  });

  it('reports NONE and no newly observed CLI version when nothing changed', () => {
    const lines = formatDriftReport(diffTranscriptShapes(shapesFile(BASELINE), shapesFile(BASELINE))).split('\n');

    expect(lines[0]).toBe('Structural drift: NONE');
    expect(lines[3]).toBe('CLI versions newly observed: none');
  });
});

describe('isSafeGitRef', () => {
  it.each(['HEAD', 'origin/main', 'v0.6.2', 'abc1234', 'main~2'])('accepts %s', (ref) => {
    expect(isSafeGitRef(ref)).toBe(true);
  });

  // `a..b` is a range, not a ref name: `git show 'a..b:path'` exits 0 with empty output.
  it.each(['--upload-pack=x', '-x', 'a b', 'a;b', 'HEAD:other/file', 'main\n', 'a..b', 'HEAD~2..HEAD', ''])(
    'rejects %j',
    (ref) => {
      expect(isSafeGitRef(ref)).toBe(false);
    },
  );
});

interface CliRun {
  readonly code: number;
  readonly stdout: readonly string[];
  readonly stderr: readonly string[];
  /** Every ref `runCli` asked the fake git for. */
  readonly refs: readonly string[];
}

/** Runs the CLI in-process against fake sources: no git, no working tree, no console. */
function runWith(args: string[], base = '', current = ''): CliRun {
  const stdout: string[] = [];
  const stderr: string[] = [];
  const refs: string[] = [];
  const io: CliIo = {
    readBase: (ref) => {
      refs.push(ref);
      return base;
    },
    readCurrent: () => current,
    log: (text) => {
      stdout.push(text);
    },
    error: (text) => {
      stderr.push(text);
    },
  };
  return { code: runCli(args, io), stdout, stderr, refs };
}

describe('runCli', () => {
  const before = shapesFile(BASELINE, 1);

  it('exits 2 with "Invalid --base" on stderr, before any git call, for an unsafe ref', () => {
    const run = runWith(['--base', 'a b'], before, shapesFile(BASELINE, 2));

    expect(run.code).toBe(2);
    expect(run.stderr[0]).toContain('Invalid --base "a b"');
    expect(run.refs).toEqual([]);
    expect(run.stdout).toEqual([]);
  });

  it('exits 2 on a usage error', () => {
    const run = runWith(['--bogus']);

    expect(run.code).toBe(2);
    expect(run.stderr[0]).toMatch(/^schema:drift: /);
  });

  it('refuses to compare identical sources: nothing was regenerated, so a verdict would be vacuous', () => {
    const run = runWith([], before, before);

    expect(run.code).toBe(2);
    expect(run.stderr[0]).toContain('identical to HEAD: nothing to compare');
    expect(run.stdout).toEqual([]);
  });

  it('counts sources that differ only in line endings as identical', () => {
    const run = runWith(['--base', 'origin/main'], before, before.replace(/\n/g, '\r\n'));

    expect(run.code).toBe(2);
    expect(run.stderr[0]).toContain('identical to origin/main');
  });

  it.each([
    { side: 'the base ref', base: UNREADABLE, current: shapesFile(BASELINE), where: 'at HEAD' },
    { side: 'the working tree', base: shapesFile(BASELINE), current: UNREADABLE, where: 'in the working tree' },
    { side: 'both sides, which are identical too', base: UNREADABLE, current: UNREADABLE, where: 'at HEAD' },
  ])('exits 2 when $side has no interface the tool can read', ({ base, current, where }) => {
    const run = runWith([], base, current);

    expect(run.code).toBe(2);
    expect(run.stderr[0]).toContain(`no interfaces found in src/generated/transcriptShapes.ts ${where}`);
    expect(run.stdout).toEqual([]);
  });

  it('exits 1 and prints the report when the shapes drifted', () => {
    const drifted = shapesFile([...BASELINE, { name: 'CallStarted', properties: ['name: string;'] }], 2);

    const run = runWith([], before, drifted);

    expect(run.code).toBe(1);
    expect(run.stdout[0]).toMatch(/^Structural drift: DETECTED\n/);
    expect(run.stderr).toEqual([]);
  });

  it('exits 0 when only the regeneration stamps differ, and reads the base from HEAD by default', () => {
    const run = runWith([], before, shapesFile(BASELINE, 2));

    expect(run.code).toBe(0);
    expect(run.stdout[0]).toMatch(/^Structural drift: NONE\n/);
    expect(run.refs).toEqual(['HEAD']);
  });
});

describe('isEntryPoint', () => {
  let dir: string;
  let modulePath: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'schema-drift-'));
    modulePath = path.join(dir, 'module.ts');
    fs.writeFileSync(modulePath, '');
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('matches the module launched by its own path', () => {
    expect(isEntryPoint(modulePath, fs.realpathSync(modulePath))).toBe(true);
  });

  // Node hands the module its realpath (`__filename`) but leaves argv[1] as typed, so a launch through a symlinked
  // path (`/tmp` -> `/private/tmp`) must still count: otherwise the CLI prints nothing and exits 0, "no drift".
  it.skipIf(process.platform === 'win32')('matches the module launched through a symlink to it', () => {
    const link = path.join(dir, 'link.ts');
    fs.symlinkSync(modulePath, link);

    expect(isEntryPoint(link, fs.realpathSync(modulePath))).toBe(true);
  });

  it('does not match another file, a missing path or an empty one', () => {
    const other = path.join(dir, 'other.ts');
    fs.writeFileSync(other, '');

    expect(isEntryPoint(other, modulePath)).toBe(false);
    expect(isEntryPoint(path.join(dir, 'missing.ts'), modulePath)).toBe(false);
    expect(isEntryPoint('', modulePath)).toBe(false);
  });
});
