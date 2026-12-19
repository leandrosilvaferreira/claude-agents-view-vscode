import { describe, it, expect } from 'vitest';
import { diffTranscriptShapes, formatDriftReport, hasStructuralDrift, isSafeGitRef } from './schemaDrift';

interface InterfaceSpec {
  readonly name: string;
  readonly properties: readonly string[];
}

/**
 * Renders a file shaped like generateTsReference + Prettier output. `stamp` varies every part of it that the
 * drift check must ignore: the Generated stamp, the CLI versions list and the per-interface Observed doc line.
 */
function shapesFile(interfaces: readonly InterfaceSpec[], stamp = 1): string {
  const header = [
    '/**',
    ' * AUTO-GENERATED — observational reference only.',
    ' *',
    ` * Generated: 2026-12-1${stamp}T00:00:00.000Z`,
    ` * CLI versions observed: "2.1.30${stamp}"`,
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

const AGENT_COLOR_PROPERTIES = [
  'agentColor: string;',
  "'cacheControl.[].value.scope'?: string; // present in 153/388 samples",
];
const USER_PROPERTIES = ['type: string;', "'message.content': object | string;"];

const BASELINE: readonly InterfaceSpec[] = [
  { name: 'AgentColor', properties: AGENT_COLOR_PROPERTIES },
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

describe('diffTranscriptShapes: differences that are not structural', () => {
  it('reports nothing for identical sources', () => {
    const result = drift(BASELINE, BASELINE);

    expect(result).toEqual({ interfacesAdded: [], interfacesRemoved: [], interfacesModified: [] });
    expect(hasStructuralDrift(result)).toBe(false);
  });

  it('ignores the Generated stamp, the CLI versions, the Observed doc line and the sample-count comments', () => {
    const regenerated: readonly InterfaceSpec[] = [
      {
        name: 'AgentColor',
        properties: ['agentColor: string;', "'cacheControl.[].value.scope'?: string; // present in 7/9 samples"],
      },
      BASELINE[1],
    ];

    const result = diffTranscriptShapes(shapesFile(BASELINE, 1), shapesFile(regenerated, 2));

    expect(hasStructuralDrift(result)).toBe(false);
  });

  it.each(["'agentColor': string;", '"agentColor": string;'])(
    'reads %s as the bare agentColor property',
    (spelling) => {
      const result = drift(spellingOf('agentColor: string;'), spellingOf(spelling));

      expect(hasStructuralDrift(result)).toBe(false);
    },
  );

  it('decodes an escaped quote, so both quote styles name the same path', () => {
    const doubleQuoted = spellingOf('"it\'s.path": string;');
    const singleQuoted = spellingOf("'it\\'s.path': string;");

    expect(hasStructuralDrift(drift(doubleQuoted, singleQuoted))).toBe(false);
    // Contrast: a vacuous pass (both sides unparsed) would also report no drift.
    expect(hasStructuralDrift(drift(doubleQuoted, spellingOf("'it\\'s.other': string;")))).toBe(true);
  });

  it('reads a declaration that Prettier wrapped onto two lines like its one-line form', () => {
    const oneLine = ["'some.long.path'?: boolean | number | object | string; // present in 1/2 samples"];
    const wrapped = ["'some.long.path'?:", '  boolean | number | object | string; // present in 1/2 samples'];

    const result = drift([{ name: 'Wide', properties: oneLine }], [{ name: 'Wide', properties: wrapped }]);

    expect(hasStructuralDrift(result)).toBe(false);
  });

  it('reads a CRLF checkout, wrapped declarations included, like the LF blob git hands back', () => {
    const lf = shapesFile(withUserProperties(["'some.long.path'?:", '  string; // present in 1/2 samples']));

    const result = diffTranscriptShapes(lf, lf.replace(/\n/g, '\r\n'));

    expect(hasStructuralDrift(result)).toBe(false);
  });
});

describe('diffTranscriptShapes: structural changes', () => {
  it('reports an added interface', () => {
    const result = drift(BASELINE, [...BASELINE, { name: 'CallStarted', properties: ['name: string;'] }]);

    expect(result).toEqual({ interfacesAdded: ['CallStarted'], interfacesRemoved: [], interfacesModified: [] });
    expect(hasStructuralDrift(result)).toBe(true);
  });

  it('reports a removed interface', () => {
    const result = drift(BASELINE, [BASELINE[0]]);

    expect(result).toEqual({ interfacesAdded: [], interfacesRemoved: ['UserEntry'], interfacesModified: [] });
    expect(hasStructuralDrift(result)).toBe(true);
  });

  it('reports an added property with its optionality and type', () => {
    const result = drift(
      BASELINE,
      withUserProperties([...USER_PROPERTIES, "'sessionId'?: string; // present in 2/9 samples"]),
    );

    expect(result.interfacesModified).toEqual([
      {
        name: 'UserEntry',
        added: [{ path: 'sessionId', shape: { optional: true, type: 'string' } }],
        removed: [],
        changed: [],
      },
    ]);
    expect(hasStructuralDrift(result)).toBe(true);
  });

  it('reports a removed property', () => {
    const result = drift(BASELINE, withUserProperties(['type: string;']));

    expect(result.interfacesModified).toEqual([
      {
        name: 'UserEntry',
        added: [],
        removed: [{ path: 'message.content', shape: { optional: false, type: 'object | string' } }],
        changed: [],
      },
    ]);
  });

  it('reports an optionality flip with the shape on both sides', () => {
    const result = drift(
      BASELINE,
      withUserProperties(['type?: string; // present in 5/9 samples', USER_PROPERTIES[1]]),
    );

    expect(result.interfacesModified[0].changed).toEqual([
      { path: 'type', from: { optional: false, type: 'string' }, to: { optional: true, type: 'string' } },
    ]);
  });

  it('reports a type-union change with the shape on both sides', () => {
    const result = drift(BASELINE, withUserProperties([USER_PROPERTIES[0], "'message.content': object;"]));

    expect(result.interfacesModified[0].changed).toEqual([
      {
        path: 'message.content',
        from: { optional: false, type: 'object | string' },
        to: { optional: false, type: 'object' },
      },
    ]);
  });
});

describe('diffTranscriptShapes: tolerant parsing', () => {
  it('ignores lines that match nothing, between interfaces and inside a body', () => {
    const noisy = withUserProperties(['not a property line', USER_PROPERTIES[0], '???', USER_PROPERTIES[1]]);
    const source = `leading garbage {{\n${shapesFile(noisy)}\ntrailing garbage ;;\n`;

    expect(hasStructuralDrift(diffTranscriptShapes(shapesFile(BASELINE), source))).toBe(false);
  });

  it('treats empty input as an empty model', () => {
    const populated = shapesFile(BASELINE);

    expect(hasStructuralDrift(diffTranscriptShapes('', ''))).toBe(false);
    expect(diffTranscriptShapes('', populated).interfacesAdded).toEqual(['AgentColor', 'UserEntry']);
    expect(diffTranscriptShapes(populated, '').interfacesRemoved).toEqual(['AgentColor', 'UserEntry']);
  });
});

describe('formatDriftReport', () => {
  const before = BASELINE;
  const after: readonly InterfaceSpec[] = [
    {
      name: 'AgentColor',
      properties: [
        'agentColor?: object | string; // present in 1/2 samples',
        "'cacheControl.[].value.scope'?: string; // present in 153/388 samples",
        'extra: number;',
      ],
    },
    { name: 'CallStarted', properties: ['name: string;'] },
  ];

  it('leads with the verdict and the counts', () => {
    const lines = formatDriftReport(diffTranscriptShapes(shapesFile(before), shapesFile(after))).split('\n');

    expect(lines.slice(0, 3)).toEqual([
      'Structural drift: DETECTED',
      'Interfaces: 1 added, 1 removed, 1 modified',
      'Properties in modified interfaces: 1 added, 0 removed, 1 changed',
    ]);
  });

  it('lists the changed paths under their interface, marked as added, removed or changed', () => {
    const report = formatDriftReport(diffTranscriptShapes(shapesFile(before), shapesFile(after)));

    expect(report).toContain('  + CallStarted');
    expect(report).toContain('  - UserEntry');
    expect(report).toMatch(
      /^AgentColor\n {2}\+ "extra": number\n {2}~ "agentColor": string -> optional object \| string$/m,
    );
  });

  it('reports NONE when nothing changed', () => {
    const report = formatDriftReport(diffTranscriptShapes(shapesFile(before), shapesFile(before, 2)));

    expect(report.split('\n')[0]).toBe('Structural drift: NONE');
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
