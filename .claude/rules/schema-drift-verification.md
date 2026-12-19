---
paths:
  - 'src/logParser.ts'
  - 'src/subagentDetector.ts'
  - 'src/transcriptEntry.ts'
  - 'src/nameExtractor.ts'
  - 'src/sessionActivity.ts'
  - 'src/projectPathResolver.ts'
  - 'src/nestedSubagents.ts'
  - 'src/subagentMetadata.ts'
  - 'src/claudeCompat.ts'
  - 'scripts/schema-gen/**'
  - 'src/generated/transcriptShapes.ts'
---

# Schema-drift verification — transcript parsers

These 8 files parse the undocumented, unversioned Claude Code / Antigravity transcript
JSONL format — a deliberate Tolerant Reader (see
`.claude/memory/architecture-tolerant-parser-pattern.md` and
`.claude/memory/architecture-no-public-transcript-schema.md`). After editing any of them:

1. **Check the installed CLI is not ahead of the corpus.** Compare `claude --version` with the
   newest version in the committed `cliVersionsObserved`
   (`scripts/schema-gen/schema-observations.json`). The corpus lags the CLI — the IDE extension
   bundles its own build — so the new version may have written no transcript line yet, and
   moving the pin without one claims a version nobody checked. If the CLI is newer, generate a
   real session of it first: a headless `claude -p` from an empty scratch directory, with a
   prompt that makes it use the `Agent` and `Bash` tools. Re-export (step 2), then delete what
   that session created: its project directory under `~/.claude/projects`, plus its
   `file-history/<id>` and `session-env/<id>` entries. It only exercises the synchronous path:
   background agents, resume and forked skills stay unproven until a real session exists. Exact
   command: `.claude/memory/architecture-cli-instalado-adiante-das-transcricoes.md`.

2. **Run `npm run schema:generate`** (dev-time-only; walks the developer's real
   `~/.claude/projects` transcript corpus — never CI, never automatic). It rewrites
   `src/generated/transcriptShapes.ts`, `scripts/schema-gen/schema-observations.json`,
   and the redacted fixture corpus `src/test/fixtures/schema-corpus/**`, then prints a
   "LogEntry documentation-gap report" — every real top-level field the corpus has that
   `src/transcriptEntry.ts`'s `LogEntry` interface doesn't declare.

3. **Review the NEW field names before committing.** The redactor scrubs VALUES only: a field
   NAME taken from a free-form third-party payload (a tool's parameter names, a
   structured-output schema, project words) is copied literally into
   `scripts/schema-gen/schema-observations.json`, `src/generated/transcriptShapes.ts` and, as
   JSON keys, the fixtures in `src/test/fixtures/schema-corpus/**`, and this repo is public.
   Read the NEW keys of all three for vocabulary that is not Claude Code's own — typically a
   run of unrelated names under one path, e.g. `repo_owner`, `issue_body` under an
   `acme__lookup` tool's `input`. A grep for words you already know does not catch a new kind
   of line; reading the new keys does.
   - **Fixtures are where a new kind of line leaks first.** `git diff` does not show untracked
     files, and every new line kind adds a new untracked fixture file. Run
     `git add -N src/test/fixtures/schema-corpus` before diffing (or read the untracked
     fixtures in full), then read the fixture KEYS, not only the values. Fixtures have no
     field-depth cap, so they carry keys the other two files never record.
   - **`npm run schema:drift` is a partial list of new keys.** It prints every property of a
     new interface in the shapes file, but not line types filed under `unknownTypes` (the
     reference renders only known types), not keys deeper than the generator's field-depth
     cap, and not a property whose type union Prettier wraps over several lines (the parser
     skips it; see the `shortcut:` note in `schemaDrift.ts`). It complements the diff of
     `schema-observations.json` and the fixtures; it does not replace reading them.
   - **Built-in tools only.** A tool's `input` keys are kept literally only for the built-in
     tool names in the built-in tool-name allowlist in `scripts/schema-gen/builtInTools.ts`. If
     `input.[dynamic-key]` grows for a tool that really is a new Claude Code built-in, add its
     name there, after checking it is Claude Code's own tool.
   - **On a hit, do not commit.** Undo the intent-to-add with
     `git reset -q src/test/fixtures/schema-corpus` (otherwise `git checkout` empties the new
     fixtures instead of removing them and `git clean` skips them), `git checkout` the files
     step 2 rewrote (the generator merges onto the committed observations, so regenerating
     over a leaky run keeps the leaked keys), and run
     `git clean -fd src/test/fixtures/schema-corpus` to drop the leaky run's untracked
     fixtures, after checking that `git status` shows only the generator's new fixtures
     there. Then extend the guards in `scripts/schema-gen/keySafety.ts` and regenerate. See
     `.claude/memory/architecture-schema-gen-freeform-payloads-leak-vocabulary.md`.

4. **Read the report, but judge each field — don't file all of them.** Most listed
   fields are expected noise. `LogEntry` is a narrow Tolerant-Reader ACL that only
   declares fields the parser actually uses, not a full mirror of the raw format (see
   `transcriptEntry.ts`'s own header comment). Only treat a field as a real gap if it
   plausibly affects the feature this edit just touched — title extraction,
   status/activity detection, subagent linking, project-path resolution, timestamps.

5. **If the edit changed what the parser reads or produces for any known
   `type`(:`subtype`) bucket, update the golden-master snapshot and review the diff by
   eye:** `npx vitest run src/test/schemaGoldenMaster.test.ts -u`. A snapshot that
   updates silently proves nothing — a human or agent must confirm the diff is the
   intended new shape, not a regression, before committing.

6. **Never let `src/generated/transcriptShapes.ts` become a runtime dependency.** It
   stays observational-only — not imported by anything reachable from
   `src/extension.ts`. This is a settled architecture decision (see
   `transcript-schema-gen.md`'s Non-Goals section in the repo root); don't re-litigate
   it.

7. **If `npm run schema:drift` found no _structural_ drift, bump the version pin.**
   It compares the regenerated `src/generated/transcriptShapes.ts` with the committed one
   (`HEAD`; `npm run schema:drift -- --base <git-ref>` picks another ref) and ignores what the
   generator rewrites on every run — the `Generated:` stamp, the `Observed N time(s)` doc line
   and the `// present in N/M samples` comments — so it reports only interfaces or field paths
   added or removed (every property of a new interface included) and optionality or type
   unions changed. The `CLI versions observed:` list never changes the verdict, but the report
   prints the versions it newly lists. Run it BEFORE committing the regenerated file: once
   that file is committed, `HEAD` equals the working tree and the tool refuses to compare
   identical files (exit 2), so afterwards pass `--base` a ref from before the regeneration
   commit, e.g. `origin/main`. Dev-time only, never CI. Exit 0 = no structural drift: only
   then update `KNOWN_COMPATIBLE_CLAUDE_VERSION` in `src/claudeCompat.ts` to the new Claude
   Code CLI version, and only if the regenerated CLI versions contain the version being
   pinned (the report lists the newly observed ones); if not, go back to step 1. Exit 1 =
   structural drift: read the report and do NOT bump the pin — that is
   exactly the case this procedure exists to catch, and it needs parser investigation
   (steps 2-5 above) before the pin is touched. Once that investigation is done, the pin
   MAY be bumped in the same change, but only when every new or changed shape is either
   handled by the parser (with a regression test on a sanitized real capture) or confirmed
   irrelevant to it, and a `docs/claude-code-<version>-validation.md` records which. Exit 2
   = usage or I/O error (bad `--base`, file missing), or nothing to compare (see above): fix
   it and rerun. Precedent: 2.1.306, where the new `api-request-blob` entries needed a
   parser fix.

8. **Pin-bump checklist.** A bump moves all of these in one change; confirm each before
   opening the PR:
   - `KNOWN_COMPATIBLE_CLAUDE_VERSION` in `src/claudeCompat.ts`
   - the README's "Last validated" line
   - a CHANGELOG entry
   - `docs/claude-code-<version>-validation.md`
   - the regenerated CLI versions contain the version being pinned (the report lists the newly
     observed ones); if not, go back to step 1
   - `npm run schema:drift -- --base origin/main` (the PR's base branch; the default `HEAD`
     has nothing to compare once the regeneration is committed, see step 7), run once more:
     the PR must carry no drift that the validation doc does not explain

This procedure is a drift-detector and coverage-gap surfacer, not a schema validator.
Never turn it into a runtime contract the parser is bound to — that was deliberately
rejected (see `.claude/memory/architecture-tolerant-parser-pattern.md`).
