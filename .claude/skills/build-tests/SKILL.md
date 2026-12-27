---
name: build-tests
description: Fallback to /fast-build for v2 exams and translated banks. Starts a run that builds the next Tigertest practice tests toward the 1,000-test goal. Ranks worldwide candidates by expected incremental Premium contribution, builds each one end to end with the exam-bank skill, has a second reviewer check every question, opens one PR, and updates the progress sheet. Use when John types /build-tests or a pick needs v2 or a translated bank (otherwise use fast-build), with an optional number (default 6) and optional test ids.
---

# Build tests

**`/fast-build` is the default** (John, 2026-12-03). When John asks to build tests, use the
`fast-build` skill. Use this skill only for picks the fast build does not cover: v2 exams,
translated banks, or anything `tools/fastbuild/README.md` lists as not covered yet.

John starts this by hand, from his phone or desktop, and stops it by saying stop. There is no
schedule. `/build-tests` builds 6 tests; `/build-tests 10` builds 10; `/build-tests cphq,ptcb2`
builds exactly those backlog ids. Never more than 12 in one run.

Rules that hold for the whole run:

- **Work from current main.** `git fetch origin` and branch from `origin/main` (`claude/build-tests-<date>`).
  Never build on a stale checkout.
- **Never touch main directly and never merge.** One PR at the end. A PR with new tests always
  waits for John.
- **Stop means stop.** If John says stop, finish nothing new: commit what is complete, push, and
  report which tests are done, which are half built (left out of the PR) and which never started.
- Plan at least eight completable dashboard steps for each candidate and each state version.
- **Skip, do not guess.** If the exam owner's official outline, handbook or primary law cannot be
  read (blocked site, timeout, no document), mark the candidate failed with the reason and move
  to the next one. Never write a bank from prep sites or memory.
- Write to John in plain words, no em-dashes, "Tigertest" spelled that way.

## 1. Pick

**Never build a test Tigertest already has** (John, 2026-12-03: five tests were rebuilt that the
state versions of Real Estate and Life & Health Insurance already covered, and NY Boating and the
CA and NY Notary tests should have been state versions of Boating and Notary). Before telling
John the picks, and before suggesting what to build next, run:

```bash
npx tsx scripts/check-duplicates.ts <id,id,...>     # exits 1 if any pick is already covered
npx tsx scripts/check-duplicates.ts --name "<exam>" --search "<terms>"   # for an idea not in the backlog
```

It checks every v1 and v2 exam, every state version (`EXAM_VARIANTS`), the catalog, `docs/exams/`
and what the site search returns (`lib/duplicateCheck.ts`). `BLOCK` is never built. `REVIEW` is
built only when its backlog entry has a `notDuplicate` sentence saying why the real exam is a
different test from each hit. A state's version of a family the site already has (real estate,
insurance, boating, notary, any test with a state picker) is a new state version through
`variantOf` + `jurisdiction`, never a standalone exam.

**Choose by expected new Premium contribution.** Apply the
[commercial priority guide](../../../docs/exam-priorities.md) for every recommendation,
delegated pick and replacement. Compare worldwide demand, first purchases, net local
receipts, competition, buyer overlap and lifetime costs over the first year.

- **Ids given** (`/build-tests bcba,rpt`): honor John's choices. Check the owner,
  region, engine and sibling entries in `tools/queue/backlog.json` and check open PRs.
- **Count or default** (`/build-tests 6`): refresh the private ranking and compare new
  candidates outside the backlog. On an authorized desktop with the key, use
  `npx tsx scripts/build-queue.ts --count <N>` for evidence from the existing backlog.
  Its output is one input. In cloud, use available aggregate reports and public
  evidence with the guide's fallback score. Never request or import the database key.
- **Deferrals**: keep the reason and fill the slot with the highest ranked eligible
  alternative worldwide. Recheck the backlog and duplicates. Repeat through the usual
  reviews until the count is complete, subject to John's scope and stop instructions.
- For each v1 pick get its 100-wide block from `npx tsx scripts/next-id.ts <examId>`.

Tell John the picks in one short list before building, then carry on without waiting.

## 2. Build each pick

Require [current official sources](../../../docs/current-exam-sources.md) on every build.
Before drafting, check the latest owner notices and the effective version for each changing
topic. Have the independent source reader repeat the search, including for inherited questions.
Keep that work separate from the blind and options-only reads.

For each pick, follow the `exam-bank` skill in full (`.claude/skills/exam-bank/SKILL.md` and
`references/wiring.md`): step 0 research with `sources.md`, the bank, the validator, the config,
routes, landing, facts, catalog entry, theme, search aliases, `docs/exams/<id>.md` notes file.

- Run picks as parallel subagents where the session allows it, at most 4 at a time, each in its
  own worktree under `~/tt-work/` or on its own files. Shared files (`lib/exams.ts`, `lib/testCatalog.ts`,
  `app/globals.css`, `types/index.ts`, `i18n/*`, the generated JSON files) are merged
  by you afterwards, one test at a time, and the generated files are regenerated once at the end.
- **Models (John, 2026-11-27: a 50-test run on the session's own model used most of a week's
  plan allowance).** Start every builder subagent with `model: "fable"`: Fable has its own weekly
  allowance, separate from the all-models one. Never leave the model unset, which inherits the
  coordinator's. If the Fable allowance runs out mid-run, stop starting new builds and tell John;
  do not fall back to another model without asking.
- Price follows the standing rule: career, licence and government-job exams are Premium (v1 locks,
  or `PREMIUM_V2_IDS` for v2); school, college-entrance and children's tests are free.
- A new theme must pass the hue clash rule against every theme on main and in this run.

## 3. Second review

Every bank gets a blind review by a reviewer that did not write it: it answers every question
without the key, recomputes every number, and lists disagreements. "Without the key" means a
keyless file: run `python3 -I tools/blind_answers.py make <bank> <dir>`, give the reviewer only
`<dir>/rev/` (never the bank, which carries the key on the same line), then `score <dir>` and
settle every disagreement against `sources.md`. Reviewers told to read the bank "blind" all
reported 200 of 200 in Nov 2026, which proves nothing. The options-only pass uses a separate fresh
reviewer for the same reason: one who has read the full questions cannot unsee them.
Builders run as subagents cannot start reviewers, so the coordinator starts both after each
build lands. The blind reviewer runs with `model: "fable"` (it must know the subject); the options-only
reviewer runs with `model: "sonnet"`, since it only hunts surface cues and the scripts below
catch the rest. It also does an options-only
pass with `tools/options_only.py` (see the exam-bank skill): every pick it makes on a surface
cue that finds the key is rewritten, and the bank fails while those exceed 3% of items. Picks
from subject knowledge are not faults (live banks score 64 to 82% this way), and no item may be
answerable from the stem's logic alone. An options-only
pass cannot see two shortcuts, so the reviewer also reads stem and options together for them:
the key being the only option that repeats the question's words (stem echo), and options shared
between questions. `python3 -I tools/check_option_reuse.py --list <bank>` must pass for every bank
(no option set shared between questions; echo gain 2 marks per 50 or less is the target, 4.5 the
hard limit). A perfectly even 25% per letter together with a 25% options-only score is not
evidence of a good bank: the Nov 2026 "quartet" batch (#876, #877) scored exactly that and a
blind echo guesser still got 44 to 49%. Run `python3 -I tools/check_length_rank.py <bank>` (no length rank may pick the key in over 40% of items; writers who trim the key just under one distractor to pass the key-longest rule make "pick the second-longest" a tell, 50% on PALS and SHRM-CP before the fix) and `python3 -I tools/check_stem_length.py <bank>` too (it also reports options opening with The/A/An; over 25% is filler): a median over 20 words per stem means scenario
padding and stacked qualifiers to cut before the PR. Also check the wiring the Nov 2026 batch got
wrong: the landing is a copy of the template (`tests/landing-template.test.cjs`), and a v2 exam with
two tests holds out only Test 2 (`tests/v2-held-out.test.cjs`). Check each finding against the
official source, fix real ones in the bank's source files and rebuild. Then fact-check the landing
and `examFacts` against the owner's pages.

Then run the [difficulty review](../../../docs/difficulty.md) on the final bank and commit its record;
CI fails a new bank without one. Pass the finished options-only folder as `--options`, so only the
novice read and the subject reviewer's notes are new. The reader who checks the evidence can write
those notes in the same read.

Record it in `tools/queue/reviews.json`:
`"<id>": [{ "date": "YYYY-MM-DD", "kind": "blind review at build", "pr": <number>, "findings": <n> }]`.

## 4. Check and open the PR

```bash
bash scripts/automerge-checks.sh
```

Plus, per new test: `python3 -I tools/check_sources.py <id> --new`, `validate_bank.py` (v1) or `validate_v2_bank.py` (v2).
Then `EXAMS=<id>,<id> npm run verify:exams` for the new ids: each landing, dashboard, practice
set 1 and test 1 must load with no console error and reach results. The `Exam pages` PR job runs
it too and keeps screenshots as a download.
The production build is checked with a Vercel preview of the branch (push, wait for READY), not a
local build. Curl the preview for each landing, `/og/<id>`, the dashboard and `/tests`. No landing
screenshots: the try card replaces them (see exam-bank wiring.md section 11).

Open one PR titled "N new tests: A, B, C" with the table the earlier batches used (exam, route,
engine, bank size, pass mark as the owner states it, price), the review findings per test, what
is not modelled, and the checks run. In the PR body, list every id that went in and every id
that failed with its reason. Where the database key is present, also record outcomes (a session
without the key skips this; the desktop session does it from the PR body):

```bash
npx tsx scripts/build-queue.ts --mark <id> --status pr       # in the PR
npx tsx scripts/build-queue.ts --mark <id> --status failed --note "why"
```

## 5. Update the progress sheet

The Google Sheet "Tigertest: road to 1,000 tests" (id and link in `tools/queue/progress-sheet.json`)
lists every live test with how well its questions have been checked.

```bash
npx tsx scripts/test-progress.ts
```

writes `audits/progress/rows.json`. This step needs the database key, so a cloud session skips it
and says in its report that the sheet is refreshed from the desktop. Where the key and the Google
Sheets tools are both available:

1. Write `rows` to `'All tests'!A2` with `update_values`, in blocks of about 100 rows. Columns W
   and X are formulas already filled to row 2000: never write to them.
2. Set `Summary!B2` to the date as text (`'2026-11-20`).
3. If a country appears that has no row under "By country" on the Summary tab, add a row there
   with the same three formulas as the row above it.
4. Read `Summary!A1:D40` back and check "Tests live" equals the number of rows written.

Run it from main after a merge when you can, so the sheet counts only what is live. If the script
reports `live data: NO`, or the Sheets tools are missing, do not write: tell John the sheet was
not updated and why. Never replace the sheet with a new file; the link must stay the same.

## 6. Report

In a few lines: what is in the PR (with its link), what was skipped and why, the new "Tests live"
count out of 1,000, and anything John has to decide.
