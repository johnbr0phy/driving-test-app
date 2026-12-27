---
name: fast-build
description: Leaner, script-heavy way to build Tigertest v1 practice tests. Builders research first and write a fact sheet that a fresh reader gates, then write questions only from approved facts; an options-only gate with confirmed cues and one blind review follow; a scaffolder script does all app wiring. The default way to build tests since 2026-12-03: use it when John says "fast build", "/fast-build", "build tests", "build the next N" or "start the builds". Fall back to /build-tests only for v2 exams, translated banks or anything tools/fastbuild/README.md lists as not covered.
---

# Fast build

A sibling of `/build-tests` with the same quality bar and fewer tokens. Nothing in the original
flow changes; the two can be used side by side. Fast build is the default (John, 2026-12-03). v1 exams only: a pick that needs v2 or a translated bank goes to `/build-tests`.

The whole flow, its gates and why each step exists: `tools/fastbuild/WORKFLOW.md`. Read it
before running or changing the pipeline. Apply [Current exam sources](../../../docs/current-exam-sources.md)
on every run, including cached research, resumed and prebuilt exams. The builder and independent
source reader must check the applicable edition and changes before relying on saved work.

What is different:
- **Facts first** (Dec 2026). Research ends in a fact sheet (`facts.py`), a fresh reader cuts
  facts that are common sense, trivia, planner-level, single-study or unstable, and every
  question is written from an approved fact (`check_bank.py --require-facts`).
- **Options-only gate before the other reads**, with every surface flag confirmed by a second
  reader. A blind reader and a novice reader then read the final bank once, side by side.
- **Each question is read once per purpose** (Dec 21 2026). The options-only read is also the
  choices read of the [difficulty record](../../../docs/difficulty.md), and one subject reader checks
  source, key, stem, wrong options and explanation. After a fix only the changed questions are read
  again; `tools/fastbuild/review.py` finds them by hash.
- **Evidence after the last edit.** Follow [the verification guide](../../../tools/evidence/README.md).
  The builder saves the passage behind each fact during research; a collector adds what is missing.
  A fresh reader checks each item in context and records the reasons, the mistake behind each wrong
  option and the difficulty defences. The strict verifier runs before wiring.
- Builders read `tools/fastbuild/BUILDER.md` (about 30 KB) instead of the exam-bank skill,
  wiring.md and `tools/next100/BRIEF.md` (about 130 KB).
- Builders write `sources.md`, `facts.py`, `spec.json` and `q_<segment>.py` files only. `tools/fastbuild/build_bank.py`
  makes the bank (no per-exam build.py), `tools/fastbuild/check_bank.py` runs every check with
  quiet output, per category while writing.
- Models follow `/build-tests` (John, 2026-11-27): builders, fixers, integration and the blind
  reviewer run on Fable; the options-only and novice readers and the checker on Sonnet. No agent
  runs with its model unset. If the Fable allowance runs out, stop starting builds and tell John;
  another builder model is used only when John says so, passed as `buildModel`.
- Same review method: fresh reviewers, keyless files, same scoring and confirm step.
- The scaffolder refuses a spec whose dashboard has fewer than eight steps (sets plus 4 tests).
- `tools/fastbuild/scaffold.ts` writes all wiring from the spec (about 30 files: config,
  unions, dictionaries, both themes, catalog, region, facts, wrappers, landing, docs, search tests,
  SEO dates, generated JSON). idBase is assigned at integration, so builders never collide.

## Run

1. **Picks.** Follow `/build-tests` step 1 and the [priority guide](../../../docs/exam-priorities.md).
   For counts and replacements, rank worldwide by incremental Premium contribution.
   Preserve deferrals and fill each slot with the highest ranked eligible alternative
   through the same checks. Continue in the usual chunks until the count is complete.
   Run `npx tsx scripts/check-duplicates.ts <ids>` first and drop every id it does not clear
   (the workflow runs the same check again before any builder starts). At most 6 a run, and one chunk at a time (John, 2026-12-07):
   build 6, open the PR, get it merged and released, delete the checkout, then start the next 6
   from fresh main. Two limits set this. Web searches are capped at 200 a turn for every agent
   together (a 31-exam run used them up after seven exams, so 23 read no source). And many agents
   at once push the Mac into swap: nine exams used 9 GB of swap, filled the disk, and a batch
   stopped with nothing saved. Before each chunk check `df -h ~`: start only with 15 GB free, and
   tell John if there is less.
2. **Branch.** `git fetch origin` and branch from `origin/main` as `claude/fast-build-<date>`
   (or the session's assigned branch).
3. **Workflow.** Run the saved workflow `fast-build-tests` with
   `args: {ids: [...], branch: "<branch>", repo: "<checkout path>", prebuilt: [...]}`. Per exam:
   research and fact sheet, fact gate, write, options-only gate, blind and novice reads with
   a fix and re-read loop, then the evidence gate (subject reader, both records, strict verification). Integration agents wire only exams that passed every gate,
   eight at a time with `bash scripts/automerge-checks.sh --push` after each committed group (no screenshots: the try card replaces them), a
   step commits the research of every deferred exam, and a Learn step turns new kinds of fault
   into rules. `resume` lists deferred exams to finish from their kept work (WORKFLOW.md, "Resuming a deferred exam"). `prebuilt` lists exams that passed the earlier reviews in a previous run.
   They still get the options-only and novice reads and the full evidence gate. The checkout must be a worktree under `~/tt-work/` (kept out of Spotlight), never /tmp (a wiped /tmp
   worktree lost a whole run on Oct 31 2026).
4. **PR.** Only after the workflow has returned (Learn included): one PR per chunk against main, "N new
   tests: A, B, C", with the same table as `/build-tests` step 4, the review findings, what is not
   modelled, verified counts and failed ids with reasons. Take the review numbers from the workflow's result, never
   from memory, and claim no re-check the result does not show. No model names in the PR text.
   Then write the PR number into the run's `tools/queue/reviews.json` entries. New tests wait for
   John, unless he has said to deploy the chunks as they finish. After the merge, remove the
   worktree (`git worktree remove`) and `/tmp/fastbuild` before the next chunk. Never push to a branch whose PR is merged, never open a second PR for the same branch,
   and never stack a build branch on another build branch (Dec 4 to 6 2026: #1146 merged with 26
   commits still to come, #1147 targeted a merged branch, #1163 merged mid-work).
5. **Sheet and report.** As `/build-tests` steps 5 and 6.

Without the Workflow tool, do the same by hand, in the same order and with the same models: for
each pick, the research, fact gate, write, options-only, blind, novice and evidence
prompts from `.claude/workflows/fast-build-tests.js`, then the integration and Learn steps
yourself. Keep the order: never write questions before the fact gate passes, never run the blind
review before the options-only gate passes, and never integrate an exam until the full bank
passes strict evidence verification (tools/fastbuild/WORKFLOW.md, "Running it by hand").

## Learn from every review (John, 2026-12-04)

Every time a reviewer catches something, change the first pass so the next build does not make the
same mistake. Before opening the PR, read the review findings across the run and, for each kind of
fault that came up (not each item), add or sharpen a rule in `tools/fastbuild/BUILDER.md` and, when
the fix is a step rather than a rule, in `.claude/workflows/fast-build-tests.js`. Date each new
rule and name the exams that hit it. Commit these changes in the same PR as the tests, and list
them under "Pipeline changes" in the PR body. A fix pass is not done until a fresh options-only
reader passes the bank: the workflow re-checks after the fix and runs a replace pass if it still
fails.

## Scaffolder by itself

Use only once the v1 bank has passed all reviews, including evidence verification.

```bash
npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json --dry-run
npx tsx tools/fastbuild/scaffold.ts tools/next100/<id>/spec.json
```

It validates the spec first (pools sum to 50, every category in one set, hub group exists, icon
exists, hue clash, white-text contrast, Free wording, no em dashes, bank matches pools) and
writes nothing on error. Reruns skip what is already wired.
