# Building tests with Codex / ChatGPT

Use [`$codex-fast-build`](../.agents/skills/codex-fast-build/SKILL.md) for Codex exam builds
and quality passes. The separate Claude
`/fast-build` command continues to use its own skill and saved workflow. Run the
steps here in your own checkout. Keep working files and answer keys outside the repo.

For a new build, use the requested exam IDs from `tools/queue/backlog.json`.
For delegated choices, counts and replacements use the [priority guide](exam-priorities.md).
Compare worldwide, register vetted new candidates and fill each deferred slot with the
next highest ranked eligible exam. Keep the reason and report the substitution.
Use further four-exam batches as needed. In cloud do not run
`scripts/build-queue.ts` and do not ask for the database key.

## New builds

1. **Read first, in this order:** `AGENTS.md`, `CLAUDE.md`, `.claude/skills/build-tests/SKILL.md`,
   `.claude/skills/exam-bank/SKILL.md`, `.claude/skills/exam-bank/references/wiring.md`,
   `docs/claude/v1-engine.md` (or `v2-engine.md` for a v2 pick). Do not read other exams' banks or
   notes files unless a step tells you to: they are large and cost credits for nothing.
2. **Your own worktree, never John's folder.** Claude sessions edit `~/driving-test-app` live.

   ```bash
   cd ~/driving-test-app && git fetch origin
   mkdir -p ~/tt-work
   git worktree add ~/tt-work/codex-<date> -b codex/build-tests-<date> origin/main
   cd ~/tt-work/codex-<date> && npm ci
   ```

   Commit after each test is complete, so a stopped run loses nothing.
3. **At most 4 tests per run, built one after another.** One PR at the end, titled
   "N new tests: A, B, C" with the table `build-tests/SKILL.md` step 4 describes. Never merge it,
   never push to main. A PR with new tests always waits for John.
4. **Skip an id** that is already in `lib/testCatalog.ts`, has no vetted backlog entry, or already has an
   open PR (`gh pr list --search "<id>"`): a Claude session may be building it. Say so and move on.
5. **`idBase`:** `npx tsx scripts/next-id.ts <examId>` for each v1 pick (a block of 100 from a
   hash of the id, so parallel builds do not pick the same one). Right before opening the PR, run
   `npx tsx scripts/check-open-pr-ids.ts`: it fails if an open PR already took your block or
   question id prefix. Then move and rebuild.
   Also run `EXAMS=<id>,<id> npm run verify:exams`: it opens each new exam's pages and answers
   test 1 through to results. The `Exam pages` PR job runs the same check.
6. **Sources:** only the exam owner's official outline, handbook or primary law, fetched in this
   run and recorded in the bank's `sources.md`. If it cannot be read, mark the pick failed with the
   reason and go to the next. Never write from prep sites, sample questions or memory.
7. **Stop means stop.** Commit what is complete, push, and report done / half built / not started.

## Codex fast-build for v1

1. Check for an existing family and jurisdiction before reserving an ID. Run the duplicate
   checker. For a state variant, use the existing state machinery and check local exceptions
   to each national rule. For a correction, start from the merged branch and save the original
   bank for the identity check below. The new-build skip rules above do not apply to repairs.
2. For standalone exams, follow the primary-source, outline and fact gates in
   [the builder guide](../tools/fastbuild/BUILDER.md). Record exact references and make
   a second reader check the facts before writing. Stop an unsupported exam and record the
   gaps. Run `python3 -I tools/fastbuild/build_bank.py tools/next100/<id>` and validate with
   `python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --require-facts`.
   For state forms, edit the family sources and rebuild with
   `python3 -I tools/statefamily/build.py <family>`. Keep jurisdiction-specific edits in
   state overrides. Check the full rendered form, including inherited rows.
3. Run the private review below on **each** resulting bank. On a new standalone build,
   scaffold only after it passes. For corrections, preserve question IDs, correct answer
   positions, categories, order and state mappings. Rebuild and verify again after fixes.
4. Use the existing wiring checks and the PR steps below. Record counts of reviewed and
   changed rows, disagreements and their resolutions. Keep a missing review visible in a
   draft PR. Never mark a partial review complete.

### First draft checks from the December 2026 reviews

Before handing off a bank, try to answer each item with the intended skill removed.
Record the error behind each competing choice as you write it. The independent
reviewers still make their own judgments.

- On timing questions, distinguish the preferred time from the last permissible
  time. State whether the preferred time is possible. Give competing dates on both
  sides of the boundary. A date unavailable under the stem cannot be a credible
  alternative. See the corrections in #1393 and #1404.
- For applied decisions, keep the same job, stage and task in all four choices.
  An answer can stand out through one matching unit or noun, or by being the only
  action that uses both pieces of evidence. Check the options again with that noun
  hidden. See #1405.
- For probability questions, test whether ordering, an obvious bound, the sum of
  the weights, matching factors or the repeated parts of a pair reveal the answer.
  A learner who knows one intermediate value should still need the remaining step.
  Check that wrong expressions represent distinct results with the given inputs.
  When two endpoints occur in a subtraction, associate each endpoint explicitly
  with its value before explaining the subtraction. Found in Exam P, December 2026.
- Read each saved passage on its own before writing. A section title, an incomplete
  formula or a sentence that stops just before the exception cannot establish a key.
  Check the complete provision and retain the operative language with the claim.
  Recheck the document after extraction to catch unstable source links early.

### Independent review

Prepare the packets from a finished v1 bank. Use a new directory on each attempt.
Omit `--before` for a new bank. For a correction, use the bank from the base commit.

```bash
bank=data/life-health-ks-questions.json
work=$(mktemp -d)
git show "origin/main:$bank" > "$work/before.json"
python3 -I tools/codex/review_bank.py prepare "$bank" "$work/run" --before "$work/before.json"
```

Use readers who have not written or seen the answers, including findings from earlier audits.
Pass them just their assigned `rev/` directory. Only the coordinator may see the private keys.

1. **Choices alone.** Give `options/rev/blind.json` to a fresh reader. Follow the
   [options-only format](../tools/options_only.py) and save `answers.json` beside it.
   Revisit every correct surface guess with a second reader. A real giveaway needs
   rewriting. For a false positive, record the question ID, `cue: false` and a specific
   `why` in `surface_resolutions`. Check scores on the entire bank. A low aggregate
   never excuses a weak item. Run
   `python3 -I tools/codex/review_bank.py check-options "$bank" "$work/run"`
   before handing out the blind packet.
2. **Sources and difficulty.** Read `items.json` beside the official references. Use
   `audit.json` to locate inherited content, key echoes, repeated tasks, missing time limits
   and shifts in certainty. These signals cannot establish correctness. For **every** row,
   identify the rule being tested, what the stem needs to state, why the other three
   choices fail and whether the explanation preserves the rule's exceptions. Verify
   every calculation and check nearby items for contradictory instructions.
   - An owner need not be the payee. A symptom alone need not satisfy the required
     duration or certification. State every condition required for the conclusion.
   - For a sequence, distinguish "first", "before" and "immediately before". Check the
     full sequence and any safety limits against the local rule, including in the explanation.
   - A different name or word order can hide a repeated calculation. Use a distinct
     decision or skill. Check the actual subtopics of each domain against the outline.
   - Read the question with the options visible. A reader should need subject knowledge
     even when a single option repeats an acronym, describes the only hazard, or is shorter.
3. **Keyless answers.** A different fresh reader answers every item in
   `blind/rev/questions.json`, following the [blind format](../tools/blind_answers.py).
   Save `answers.json` beside it. Recompute quantities, identify alternative correct answers
   and mark unclear wording for a rewrite. Settle each disagreement or note at the source.
4. **Record evidence.** In `review.json`, fill `sources` with contiguous ranges in bank order,
   each with `first` and `last` question IDs and a precise `reference` to the section(s)
   checked. Cover every item exactly once. Record topic coverage in `outline`, each
   flagged ID's disposition in `decisions` and support for retained keys in
   `blind_resolutions`. If the shortest-choice strategy gains more than four marks per
   50, explain the check in `length_review`. Correct weak distractors without padding.
5. **Verify the final evidence and difficulty.** Apply [the evidence protocol](../tools/evidence/README.md)
   after all edits and before the final private check. Prepare a ledger for the entire
   rendered bank. The collector reads official documents, records exact passages,
   editions and locations, and adds reproducible calculations. Generate a fresh packet.
   A separate reader checks each claim in context, every alternative and the full
   explanation. Record the verdicts. Repair or replace unsupported items at source,
   rebuild and repeat the affected reviews. Defer any bank with unresolved evidence.
   For a new bank run the [difficulty review](difficulty.md) on the same final version:
   `python3 -I tools/evidence/difficulty.py prepare "$bank" "$work/difficulty" --options "$work/run/options"`
   fills the choices packet from step 1, so only the novice packet needs a fresh reader. The
   evidence reader writes the mistakes and defences in the same read. Then run `record`.
   Stage the verified files under `audits/evidence/` and `audits/difficulty/` with the bank. For retrospective
   batches use [verify-banks](../.agents/skills/verify-banks/SKILL.md).
6. **Verify.** Run the command below. Missing responses, stale content, an unresolved
   flag, a requested reread or a failed score block completion. Rebuild and use fresh
   packets when the bank changes. The final command also reopens the official
   documents and checks each quote, calculation and independent verdict. Reviewers
   establish factual support from the cited documents.

```bash
python3 -I tools/codex/review_bank.py verify "$bank" "$work/run"
```

For a recheck, create a new folder using
`python3 -I tools/codex/review_bank.py prepare "$bank" "$work/recheck" --previous "$work/run"`.
When `changed.json` exists in a reader directory, the reader returns picks just for those IDs
in a new `answers.json`. Otherwise the reader answers the full file. Only exact matches,
including explanations, can carry a pick forward. The tool maps the old chosen text to its
new shuffled letter and scores the full bank. Reconfirm source coverage and decisions before
running the checks on the new folder.

Run the isolated regression tests with `python3 -I tools/codex/test_review_bank.py`.
Private packets stay outside the checkout. Shared CI checks published evidence
for new and changed rows. Include verified counts and any remaining gaps in the PR.

### Classroom and accounting cases, December 2026

- In Praxis 5205, specify the observable task. A spoken rime can have different
  spellings. Retelling events in order does not establish their cause. When a pupil
  reads twice, give the time and errors for each trial and say what the teacher
  wants to measure. Check whether a second intervention could also meet that goal.
- In Philippine CPA practice, name the reporting party and the event that starts
  a deadline. Distinguish default terms from negotiated terms. State any opening
  inventory, losses or alternative use of capacity that could change a calculation.
  Before accepting a key, vary each omitted assumption and check if a different
  choice becomes defensible.
- Run each question through the app's option shuffler. A pair of letter examples
  can look like a reference to answer positions. Praxis 5205 used a different letter
  pair to exercise the same skill. Confirm that the correct text stays attached to
  the key and that all four positions are reachable after the change.

## Other exam formats

Keep the existing review procedure for other bank formats. The author cannot act as blind reader.

```bash
python3 -I tools/blind_answers.py make <bank> <dir>
```

Then start a **fresh session with no memory of the build** (a new `codex exec` run, or a subagent
if you have them) that is given only `<dir>/rev/`, answers every question without the key and
recomputes every number. Then `python3 -I tools/blind_answers.py score <dir>` and settle every
disagreement against `sources.md`. A second fresh session does the options-only pass
(`tools/options_only.py`). Run the scripts `build-tests/SKILL.md` step 3 lists
(`check_option_reuse.py`, `check_length_rank.py`, `check_stem_length.py`) and fix what they find
in the bank's source files, never by raising a limit or adding the bank to a baseline.

If you cannot start a fresh session, flag the incomplete second review in the PR body.
Leave the PR in draft and do not record a completed review in `tools/queue/reviews.json`.

Run the [blind difficulty review](difficulty.md) for new questions. Require a fresh novice read, a plausible mistake for each wrong option and an independent investigation of unusually successful guesses. Commit the difficulty record with the bank. Expert agreement alone cannot establish difficulty.

## Before the PR

```bash
bash scripts/automerge-checks.sh
```

Run `tools/check_sources.py` for each bank with a source file and the appropriate
`validate_bank.py` (v1) or `validate_v2_bank.py` (v2) per test. Verify state source maps
and run `python3 -I tools/statefamily/build.py <family> --check` for state versions.
Vercel previews are off, so do not wait for one: say in the PR that the production build and the
landing screenshots are not checked. Steps 5 (progress sheet) and the `--mark` commands need the
database key: skip them and list the ids in the PR body so a desktop Claude session can record
them.

## Report

A few plain lines for John: the PR link, each test in it, each id skipped or failed and why, and
whether the second review was done. No em-dashes; "Tigertest" spelled that way.
