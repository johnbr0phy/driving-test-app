# Fast build

A leaner pipeline for new v1 exams, beside `/build-tests` (which is unchanged). Entry point:
the `fast-build` skill (`.claude/skills/fast-build/SKILL.md`).

Follow [Current exam sources](../../docs/current-exam-sources.md) on every run, including
cached, resumed and prebuilt banks. Reopen the controlling official texts and change notices
for the target sitting. Record the review in `sources.md` and require
`python3 -I tools/check_sources.py <id> --new` to pass before writing questions and on final sources.

| File | What it does |
|---|---|
| `BUILDER.md` | The whole brief for a builder agent (replaces ~130 KB of skill and brief reading) |
| `SPEC.md` | The `spec.json` fields |
| `example.spec.json` | A full spec: Red Seal Truck and Transport (`carstruck`) |
| `example.native.spec.json` | A full native-language spec: the German Jägerprüfung (`dejagd`) |
| `build_bank.py` | `spec.json` + `q_<segment>.py` files -> the bank JSON (replaces per-exam build.py) |
| `check_facts.py` | The fact sheet check (`facts.py`): format, counts per category, definitions share, trivia patterns; with `--used`, every question's tag points at a fact; with `--evidence`, every fact has its passage |
| `review.py` | Every review step that needs no judgement: quote check, readers' packets, scores, changed questions, evidence ledger, both committed records |
| `WORKFLOW.md` | The whole flow, its gates, why each step exists, and the run log |
| `check_bank.py` | Build + validator (+ fact sheet with `--require-facts`) + length rank + stem length + sources, quiet on success; `--category` for one category |
| `scaffold.ts` | `spec.json` -> all app wiring and generated files, idempotent, validates first |
| `../../.claude/workflows/fast-build-tests.js` | The whole flow, one agent per judgement |

Verified on 2026-11-24 against `carstruck`: on the commit before its wiring, the scaffolder wrote
the same wrappers (since Dec 2026 it writes none: the shared app/[slug] routes serve every
exam), an equivalent landing and every shared-file entry; `tsc`, lint and all 1,492
tests passed (the launch-date test after the usual `build-landing-dates.ts` commit), a rerun
changed nothing, and `build_bank.py` rebuilt the bank byte for byte.

First real run, 2026-11-30 (PR #1112): `mpre` and `foundreading` by fast build beside `adjuster`,
`caribo` and `plumberjourney` by `/build-tests`. About 22M to 24M tokens processed per test against
44M to 77M, with the same reviews. Fixed after it: `idBase: "auto"` missed quoted keys (gave a taken
block); `build-landing-dates.ts` rewrote every exam's date in a shallow clone (it now keeps existing
dates there); exam notes named a `build.py` that the fast build does not make; BUILDER.md now
lists the giveaway shapes behind MPRE's 22 rewrites.

Native-language exams (a bank written in German, French, Polish and so on) are covered since
2026-12-03: `language`, `locale` and `english` in the spec (`SPEC.md`, "Native-language exams"),
the native section of `BUILDER.md`, and `check_bank.py` runs the validator in that language.
Verified against `dejagd` (Jägerprüfung, German, 2 tests of 100): on the commit before its wiring
the scaffolder wrote the same ExamConfig fields, the same landing JSON and landing page, and
every catalog, search, region, mascot, facts and teacher-led entry; `tsc` and all tests passed
(the launch-date test after the usual `build-landing-dates.ts` commit) and a rerun changed
nothing. Different by design: theme tints come from the standard formula, the drill page imports
its bank, and `build_bank.py` does not sort numeric options (191 of 200 rows byte for byte).
An English spec is wired exactly as before (`caccw` rewired on the commit before it: identical
tree).

Not covered yet: v2 exams, state variants and translated banks (a second language of an existing
bank), a language or country the site does not have yet, and dated `lib/examFreshness.json`
events (those keep their own tools or are added by hand).
