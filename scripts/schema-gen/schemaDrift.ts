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
 * declares, and each path's optionality and type union.
 *
 * Dev-time only, never CI: it needs a local git checkout and a file regenerated from a developer's own corpus.
 * Exit codes: 0 = no structural drift, 1 = structural drift, 2 = usage or I/O error.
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
  readonly interfacesAdded: readonly string[];
  readonly interfacesRemoved: readonly string[];
  /** Interfaces present on both sides that differ in at least one property. */
  readonly interfacesModified: readonly InterfaceDrift[];
}

type InterfaceShape = ReadonlyMap<string, PropertyShape>;
type ShapesModel = ReadonlyMap<string, InterfaceShape>;

const SHAPES_RELATIVE_PATH = 'src/generated/transcriptShapes.ts';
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
// ever changes.
const PROPERTY_NAME = String.raw`'(?:[^'\\\r\n]|\\.)*'|"(?:[^"\\\r\n]|\\.)*"|[A-Za-z_$][\w$]*`;
const DECLARATION = new RegExp(
  String.raw`^export interface (?<iface>[\w$]+) \{|` +
    String.raw`^[ \t]+(?<name>${PROPERTY_NAME})(?<optional>\?)?:[ \t]*(?:\r?\n[ \t]*)?(?<type>[^;\r\n]*);`,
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

/** Compares two renderings of `src/generated/transcriptShapes.ts`; `newSource` is the one that may have drifted. */
export function diffTranscriptShapes(oldSource: string, newSource: string): DriftResult {
  const before = parseShapes(oldSource);
  const after = parseShapes(newSource);
  const interfacesModified: InterfaceDrift[] = [];
  for (const [name, properties] of after) {
    const previous = before.get(name);
    if (previous === undefined) {
      continue;
    }
    const drift = diffInterface(name, previous, properties);
    if (drift.added.length + drift.removed.length + drift.changed.length > 0) {
      interfacesModified.push(drift);
    }
  }
  return {
    interfacesAdded: [...after.keys()].filter((name) => !before.has(name)),
    interfacesRemoved: [...before.keys()].filter((name) => !after.has(name)),
    interfacesModified,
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

/** Verdict and counts first, then the details grouped per interface. Property counts cover the modified
 * interfaces only: an added or removed interface is listed by name, its properties are in the file itself. */
export function formatDriftReport(result: DriftResult): string {
  const countProperties = (pick: (drift: InterfaceDrift) => readonly unknown[]): number =>
    result.interfacesModified.reduce((sum, drift) => sum + pick(drift).length, 0);
  const lines = [
    `Structural drift: ${hasStructuralDrift(result) ? 'DETECTED' : 'NONE'}`,
    `Interfaces: ${result.interfacesAdded.length} added, ${result.interfacesRemoved.length} removed, ${result.interfacesModified.length} modified`,
    `Properties in modified interfaces: ${countProperties((drift) => drift.added)} added, ` +
      `${countProperties((drift) => drift.removed)} removed, ${countProperties((drift) => drift.changed)} changed`,
  ];
  if (result.interfacesAdded.length > 0) {
    lines.push('', 'Interfaces added:', ...result.interfacesAdded.map((name) => `  + ${name}`));
  }
  if (result.interfacesRemoved.length > 0) {
    lines.push('', 'Interfaces removed:', ...result.interfacesRemoved.map((name) => `  - ${name}`));
  }
  for (const drift of result.interfacesModified) {
    lines.push('', ...formatInterfaceDrift(drift));
  }
  return lines.join('\n');
}

function readBaseSource(ref: string): string {
  if (!isSafeGitRef(ref)) {
    throw new Error(
      `Invalid --base ${JSON.stringify(ref)}: expected a branch, tag or commit name ` +
        '(letters, digits and . _ / @ ^ ~ -, not starting with a dash, no `..` range).',
    );
  }
  // argv goes straight to git with no shell in between.
  return execFileSync('git', ['show', `${ref}:${SHAPES_RELATIVE_PATH}`], {
    encoding: 'utf8',
    maxBuffer: MAX_GIT_OUTPUT_BYTES,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

/** Never throws: a usage or I/O problem becomes one line on stderr and exit code 2, not a stack trace. */
function runCli(args: string[]): number {
  try {
    const { values } = parseArgs({ args, options: { base: { type: 'string' } }, allowPositionals: false });
    const baseSource = readBaseSource(values.base ?? DEFAULT_BASE_REF);
    const currentSource = fs.readFileSync(path.join(process.cwd(), SHAPES_RELATIVE_PATH), 'utf8');
    const result = diffTranscriptShapes(baseSource, currentSource);
    console.log(formatDriftReport(result));
    return hasStructuralDrift(result) ? EXIT_CODE.drift : EXIT_CODE.noDrift;
  } catch (error: unknown) {
    console.error(`schema:drift: ${error instanceof Error ? error.message.trim() : String(error)}`);
    return EXIT_CODE.error;
  }
}

/** True only when this module was executed directly (`tsx scripts/schema-gen/schemaDrift.ts`), never when it's
 * merely imported, e.g. by schemaDrift.test.ts. Same guard as generate.ts (`__filename`, not `import.meta`). */
function isMainModule(): boolean {
  return path.resolve(process.argv[1]) === __filename;
}

if (isMainModule()) {
  process.exitCode = runCli(process.argv.slice(2));
}
