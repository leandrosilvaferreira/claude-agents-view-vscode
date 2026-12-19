import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { parseArgs } from 'util';

/**
 * `npm run schema:drift`: did regenerating `src/generated/transcriptShapes.ts` change the transcript shapes
 * structurally? The pin-bump step of `.claude/rules/schema-drift-verification.md` gates on the answer. A plain
 * `diff` cannot give it: every regeneration rewrites the `Generated:` stamp, the CLI versions list, each
 * interface's `Observed N time(s)` doc line and the `// present in N/M samples` comments, so the file always
 * differs. This compares only what a parser could depend on: which interfaces exist, which field paths each one
 * declares, and each path's optionality and type union. A new interface is reported with all of its paths, because
 * a new kind of line is where private field names slip in. The `CLI versions observed:` header never changes the
 * verdict, but the versions it newly lists are reported: a regeneration that saw no transcript of the version being
 * pinned proves nothing about that version.
 *
 * Dev-time only, never CI: it needs a local git checkout and a file regenerated from a developer's own corpus.
 * Exit codes: 0 = no structural drift, 1 = structural drift, 2 = usage or I/O error, or nothing to compare: a working
 * tree identical to the base (the regeneration is already committed, or never ran) is refused, not reported as clean.
 */

export interface PropertyShape {
  readonly optional: boolean;
  readonly type: string;
}

export interface PropertyEntry {
  readonly path: string;
  readonly shape: PropertyShape;
}

export interface PropertyChange {
  readonly path: string;
  readonly from: PropertyShape;
  readonly to: PropertyShape;
}

export interface InterfaceDrift {
  readonly name: string;
  readonly added: readonly PropertyEntry[];
  readonly removed: readonly PropertyEntry[];
  readonly changed: readonly PropertyChange[];
}

export interface DriftResult {
  /** Diffed against an empty interface, so every property of a new interface shows up as an addition. */
  readonly interfacesAdded: readonly InterfaceDrift[];
  readonly interfacesRemoved: readonly string[];
  /** Interfaces present on both sides that differ in at least one property. */
  readonly interfacesModified: readonly InterfaceDrift[];
  /** Versions the new file's `CLI versions observed:` header lists and the old one's does not. Informational only. */
  readonly cliVersionsNewlyObserved: readonly string[];
}

type InterfaceShape = ReadonlyMap<string, PropertyShape>;
type ShapesModel = ReadonlyMap<string, InterfaceShape>;

const NO_PROPERTIES: InterfaceShape = new Map();

const SHAPES_RELATIVE_PATH = 'src/generated/transcriptShapes.ts';
// `__dirname`, as generate.ts does, and not `process.cwd()`: a wrong working directory cannot change what is compared.
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const DEFAULT_BASE_REF = 'HEAD';
// The shapes file is a few hundred KB; this only has to be far above that.
const MAX_GIT_OUTPUT_BYTES = 64 * 1024 * 1024;
// Starts with an alphanumeric, so a ref can never read as a git option; no `:` or whitespace, so it can never
// name another path or smuggle a second argument.
const SAFE_GIT_REF = /^[A-Za-z0-9][A-Za-z0-9._/@^~-]*$/;
const EXIT_CODE = { noDrift: 0, drift: 1, error: 2 } as const;

// One match per `export interface Name {` header or per property declaration of the Prettier-formatted file. A
// property name is bare, 'single-quoted' or "double-quoted" depending on whether Prettier could unquote it, and
// its type may sit on the next line (Prettier wraps a declaration that outruns the print width). Everything else,
// the doc comments and `// present in` comments included, never matches, so it can neither fail the parse nor
// count as drift. shortcut: a union Prettier splits over several lines (a type text past ~110 columns) is not
// matched and its property is skipped; the generator's widest union is about 35 columns, so upgrade only if that
// ever changes. The blanks after the colon belong to the wrapped form only when a newline follows them; otherwise they
// stay in the (trimmed) type, so a long run of blanks is scanned once, not once per place it could be split.
const PROPERTY_NAME = String.raw`'(?:[^'\\\r\n]|\\.)*'|"(?:[^"\\\r\n]|\\.)*"|[A-Za-z_$][\w$]*`;
const DECLARATION = new RegExp(
  String.raw`^export interface (?<iface>[\w$]+) \{|` +
    String.raw`^[ \t]+(?<name>${PROPERTY_NAME})(?<optional>\?)?:(?:[ \t]*\r?\n)?(?<type>[^;\r\n]*);`,
  'gm',
);

/** Reports whether `ref` is a single branch, tag or commit name that is safe to hand to `git show <ref>:<path>`. */
export function isSafeGitRef(ref: string): boolean {
  // `..` is git's range syntax and never part of a ref name; `git show 'a..b:path'` exits 0 with empty output, which
  // would read as every interface being added.
  return SAFE_GIT_REF.test(ref) && !ref.includes('..');
}

/** shortcut: a backslash escape decodes to its bare character (`\n` becomes `n`). The same function reads both
 * sides, so a path still matches itself; upgrade only if two keys ever differ by an escape alone. */
function unquote(name: string): string {
  const isQuoted = name.startsWith("'") || name.startsWith('"');
  return isQuoted ? name.slice(1, -1).replace(/\\(.)/g, '$1') : name;
}

function parseShapes(source: string): ShapesModel {
  const model = new Map<string, Map<string, PropertyShape>>();
  let current: Map<string, PropertyShape> | undefined;
  for (const match of source.matchAll(DECLARATION)) {
    const groups: Partial<Record<'iface' | 'name' | 'optional' | 'type', string>> = match.groups ?? {};
    if (groups.iface !== undefined) {
      current = new Map();
      model.set(groups.iface, current);
    } else if (current !== undefined && groups.name !== undefined) {
      current.set(unquote(groups.name), { optional: groups.optional !== undefined, type: (groups.type ?? '').trim() });
    }
  }
  return model;
}

function diffInterface(name: string, before: InterfaceShape, after: InterfaceShape): InterfaceDrift {
  const added: PropertyEntry[] = [];
  const changed: PropertyChange[] = [];
  for (const [propertyPath, shape] of after) {
    const previous = before.get(propertyPath);
    if (previous === undefined) {
      added.push({ path: propertyPath, shape });
    } else if (previous.optional !== shape.optional || previous.type !== shape.type) {
      changed.push({ path: propertyPath, from: previous, to: shape });
    }
  }
  const removed = [...before]
    .filter(([propertyPath]) => !after.has(propertyPath))
    .map(([propertyPath, shape]) => ({ path: propertyPath, shape }));
  return { name, added, removed, changed };
}

const CLI_VERSIONS_LINE = /^ \* CLI versions observed: (.*)$/m;

/** The quoted, comma-separated versions of the `CLI versions observed:` header line; none when it is missing. */
function parseCliVersions(source: string): string[] {
  const list = CLI_VERSIONS_LINE.exec(source)?.[1] ?? '';
  return [...list.matchAll(/"([^"]*)"/g)].map((match) => match[1]);
}

/** Compares two renderings of `src/generated/transcriptShapes.ts`; `newSource` is the one that may have drifted. */
export function diffTranscriptShapes(oldSource: string, newSource: string): DriftResult {
  const before = parseShapes(oldSource);
  const after = parseShapes(newSource);
  const interfacesAdded: InterfaceDrift[] = [];
  const interfacesModified: InterfaceDrift[] = [];
  for (const [name, properties] of after) {
    const previous = before.get(name);
    const drift = diffInterface(name, previous ?? NO_PROPERTIES, properties);
    if (previous === undefined) {
      interfacesAdded.push(drift);
    } else if (drift.added.length + drift.removed.length + drift.changed.length > 0) {
      interfacesModified.push(drift);
    }
  }
  const knownVersions = new Set(parseCliVersions(oldSource));
  return {
    interfacesAdded,
    interfacesRemoved: [...before.keys()].filter((name) => !after.has(name)),
    interfacesModified,
    cliVersionsNewlyObserved: parseCliVersions(newSource).filter((version) => !knownVersions.has(version)),
  };
}

export function hasStructuralDrift(result: DriftResult): boolean {
  return (
    result.interfacesAdded.length > 0 || result.interfacesRemoved.length > 0 || result.interfacesModified.length > 0
  );
}

function describeShape(shape: PropertyShape): string {
  return shape.optional ? `optional ${shape.type}` : shape.type;
}

function formatInterfaceDrift(drift: InterfaceDrift): string[] {
  return [
    drift.name,
    ...drift.added.map((entry) => `  + ${JSON.stringify(entry.path)}: ${describeShape(entry.shape)}`),
    ...drift.removed.map((entry) => `  - ${JSON.stringify(entry.path)}: ${describeShape(entry.shape)}`),
    ...drift.changed.map(
      (change) => `  ~ ${JSON.stringify(change.path)}: ${describeShape(change.from)} -> ${describeShape(change.to)}`,
    ),
  ];
}

/** An added interface: its name under `+`, then all of its properties, each marked `+` as well. */
function formatAddedInterface(drift: InterfaceDrift): string[] {
  const [, ...propertyLines] = formatInterfaceDrift(drift);
  return [`  + ${drift.name}`, ...propertyLines.map((line) => `  ${line}`)];
}

/** Verdict, counts and the newly observed CLI versions first, then the details grouped per interface. Property counts
 * cover the added and the modified interfaces; a removed interface is listed by name only. */
export function formatDriftReport(result: DriftResult): string {
  const withProperties = [...result.interfacesAdded, ...result.interfacesModified];
  const countProperties = (pick: (drift: InterfaceDrift) => readonly unknown[]): number =>
    withProperties.reduce((sum, drift) => sum + pick(drift).length, 0);
  const lines = [
    `Structural drift: ${hasStructuralDrift(result) ? 'DETECTED' : 'NONE'}`,
    `Interfaces: ${result.interfacesAdded.length} added, ${result.interfacesRemoved.length} removed, ${result.interfacesModified.length} modified`,
    `Properties in added and modified interfaces: ${countProperties((drift) => drift.added)} added, ` +
      `${countProperties((drift) => drift.removed)} removed, ${countProperties((drift) => drift.changed)} changed`,
    `CLI versions newly observed: ${result.cliVersionsNewlyObserved.join(', ') || 'none'}`,
  ];
  if (result.interfacesAdded.length > 0) {
    lines.push('', 'Interfaces added:', ...result.interfacesAdded.flatMap(formatAddedInterface));
  }
  if (result.interfacesRemoved.length > 0) {
    lines.push('', 'Interfaces removed:', ...result.interfacesRemoved.map((name) => `  - ${name}`));
  }
  for (const drift of result.interfacesModified) {
    lines.push('', ...formatInterfaceDrift(drift));
  }
  return lines.join('\n');
}

/** Everything `runCli` touches outside itself. Tests pass fakes, so the CLI glue runs without git, a working tree or a
 * console. */
export interface CliIo {
  /** `ref` has already passed `isSafeGitRef`. */
  readonly readBase: (ref: string) => string;
  readonly readCurrent: () => string;
  readonly log: (text: string) => void;
  readonly error: (text: string) => void;
}

const PROCESS_IO: CliIo = {
  // argv goes straight to git with no shell in between; `cwd` pins the repository this file lives in.
  readBase: (ref) =>
    execFileSync('git', ['show', `${ref}:${SHAPES_RELATIVE_PATH}`], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      maxBuffer: MAX_GIT_OUTPUT_BYTES,
      stdio: ['ignore', 'pipe', 'pipe'],
    }),
  readCurrent: () => fs.readFileSync(path.join(REPO_ROOT, SHAPES_RELATIVE_PATH), 'utf8'),
  log: (text) => {
    console.log(text);
  },
  error: (text) => {
    console.error(text);
  },
};

const normalizeLineEndings = (source: string): string => source.replace(/\r\n/g, '\n');

/** Refuses a comparison whose verdict would be vacuous. A side with no readable interface (a format this tool does not
 * parse reads as an empty model, and two empty models never differ), or two identical sources: every real
 * regeneration rewrites the `Generated:` stamp, so identical ones (line endings aside: a Windows checkout may be CRLF
 * where the blob is LF) mean the regeneration is already committed or never ran. `diffTranscriptShapes` itself stays
 * tolerant of both. */
function assertComparable(baseSource: string, currentSource: string, baseRef: string): void {
  const sides = [
    { where: `at ${baseRef}`, source: baseSource },
    { where: 'in the working tree', source: currentSource },
  ];
  for (const { where, source } of sides) {
    if (parseShapes(source).size === 0) {
      throw new Error(
        `no interfaces found in ${SHAPES_RELATIVE_PATH} ${where}: not a format this tool reads, so nothing could be compared`,
      );
    }
  }
  if (normalizeLineEndings(baseSource) === normalizeLineEndings(currentSource)) {
    throw new Error(
      `working-tree shapes are identical to ${baseRef}: nothing to compare; run schema:drift after schema:generate ` +
        'and before committing the regenerated file, or pass --base <older ref>',
    );
  }
}

/** Never throws: a usage or I/O problem becomes one line on stderr and exit code 2, not a stack trace. */
export function runCli(args: string[], io: CliIo = PROCESS_IO): number {
  try {
    const { values } = parseArgs({ args, options: { base: { type: 'string' } }, allowPositionals: false });
    const baseRef = values.base ?? DEFAULT_BASE_REF;
    if (!isSafeGitRef(baseRef)) {
      throw new Error(
        `Invalid --base ${JSON.stringify(baseRef)}: expected a branch, tag or commit name ` +
          '(letters, digits and . _ / @ ^ ~ -, not starting with a dash, no `..` range).',
      );
    }
    const baseSource = io.readBase(baseRef);
    const currentSource = io.readCurrent();
    assertComparable(baseSource, currentSource, baseRef);
    const result = diffTranscriptShapes(baseSource, currentSource);
    io.log(formatDriftReport(result));
    return hasStructuralDrift(result) ? EXIT_CODE.drift : EXIT_CODE.noDrift;
  } catch (error: unknown) {
    io.error(`schema:drift: ${error instanceof Error ? error.message.trim() : String(error)}`);
    return EXIT_CODE.error;
  }
}

/** True when `entryPath` (argv[1]) and `modulePath` (`__filename`) are the same file. Both go through `realpathSync`:
 * Node realpaths `__filename` but leaves argv[1] as typed, so a launch through a symlinked path (`/tmp` ->
 * `/private/tmp`) would skip `runCli` and exit 0 with no output, which is this tool's "no drift" verdict. */
export function isEntryPoint(entryPath: string, modulePath: string): boolean {
  try {
    return fs.realpathSync(entryPath) === fs.realpathSync(modulePath);
  } catch {
    // argv[1] is undefined under `node -e` or a REPL, and may name a file that is gone: not the entry point.
    return false;
  }
}

// Runs only when executed directly (`tsx scripts/schema-gen/schemaDrift.ts`), never when imported, e.g. by
// schemaDrift.test.ts. `__filename`, not `import.meta` (as generate.ts); not `require.main === module` either: vitest
// may leave `module` undefined.
if (isEntryPoint(process.argv[1], __filename)) {
  process.exitCode = runCli(process.argv.slice(2));
}
