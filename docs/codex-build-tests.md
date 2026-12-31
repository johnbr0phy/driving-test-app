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
   The final command below runs `npm run verify:exams` for the supplied IDs. It opens
   each new exam's pages and answers test 1 through to results.
6. **Check [current exam sources](current-exam-sources.md)** for every pick, including resumed
   builds. Open the owner's index, outline, bulletin, change notices and applicable primary
   texts during this run. Record the `source-review` block in `sources.md` and run
   `python3 -I tools/check_sources.py <id> --new` before drafting. If a required source cannot
   be read, mark the pick failed with the reason. Never write from prep sites or memory.
7. **Stop means stop.** Commit what is complete, push, and report done / half built / not started.

### Minimum size for every new bank

Plan **at least 200 distinct, reviewed questions per exam and per state version** in both
engines. For a short exam, add forms or drills. If there is too little official material,
defer the exam and select another. Reusing questions across forms, changing their IDs or
reordering the choices cannot increase the count. Keep stems and answers short.

The full fast-build check with `--new` checks the planned pool. Final private verification
and the pre-push and CI evidence checks count the actual questions. The minimum applies to
new banks. Existing exams can still receive corrections and translations.

## Codex fast-build for v1

1. Check for an existing family and jurisdiction before reserving an ID. Run the duplicate
   checker. For a state variant, use the existing state machinery and check local exceptions
   to each national rule. For a correction, start from the merged branch and save the original
   bank for the identity check below. The new-build skip rules above do not apply to repairs.
2. For standalone exams, follow the primary-source, outline and fact gates in
   [the builder guide](../tools/fastbuild/BUILDER.md). Record exact references and make
   a second reader check the facts before writing. For an original standalone v1 bank,
   keep the fact sheet, dated source list and question tags. Use `check_facts.py`
   without `--evidence`. The saved passages and repeated live quote checks in the
   shared guide apply only to the full protocol. Drop unsupported facts.
   Run `python3 -I tools/fastbuild/build_bank.py tools/next100/<id>` and validate with
   `python3 -I tools/fastbuild/check_bank.py tools/next100/<id> --require-facts` (add `--new`
   for a new bank).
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
Know the error behind each competing choice as you write it. Record each error
on the full review path. The independent reviewers still make their own judgments.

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
- Read the source passage before writing. A section title, an incomplete
  formula or a sentence that stops just before the exception cannot establish a key.
  Check the complete provision. Keep the relevant text with the claim on the full path.
  Recheck the document after extraction to catch unstable source links early.

### Independent review

Prepare the packets from a finished v1 bank. Use a new directory on each attempt.
For a new standalone v1 exam use the following commands with its ID and bank path.

```bash
id=example
bank=data/example-questions.json
work=$(mktemp -d)
python3 -I tools/codex/review_bank.py prepare "$bank" "$work/run"
```

For a correction, use the bank from the base commit instead.

```bash
bank=data/life-health-ks-questions.json
work=$(mktemp -d)
git show "origin/main:$bank" > "$work/before.json"
python3 -I tools/codex/review_bank.py prepare "$bank" "$work/run" --before "$work/before.json"
```

Give each anonymous reader only their assigned `rev/` directory. Use fresh readers who
have seen neither the answers nor earlier findings. Keep the private keys with the coordinator.
The independent source reader needs the full items and references but never an anonymous packet.

1. **Choices alone.** Give `options/rev/blind.json` to a fresh reader. Follow the
   [options-only format](../tools/options_only.py) and save `answers.json` beside it.
   Revisit every correct surface guess with a second reader. A real giveaway needs
   rewriting. For a false positive, record the question ID, `cue: false` and a specific
   `why` in `surface_resolutions`. Check scores on the entire bank. A low aggregate
   never excuses a weak item. Run
   `python3 -I tools/codex/review_bank.py check-options "$bank" "$work/run"`
   before handing out the blind packet.
2. **Sources and difficulty.** Have an independent reader check `items.json` against the
   approved facts and official references. Independently search for superseding versions,
   check the effective dates in the controlling text, and verify the source review covers
   all changing topics. Resolve conflicts or drop the claims. Check for beginner shortcuts.
   Run this alongside the keyless read, keeping the readers separate. Use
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
   and flag unclear wording and shortcuts a beginner could exploit. Settle each finding
   against the official source. Collect the findings before editing. Fix them together,
   rebuild once and use `--previous` below for the changed questions.
4. **Record evidence.** In `review.json`, fill `sources` with contiguous ranges in bank order,
   each with `first` and `last` question IDs and a precise `reference` to the section(s)
   checked. Cover every item exactly once. Record topic coverage in `outline`, each
   flagged ID's disposition in `decisions` and support for retained keys in
   `blind_resolutions`. If the shortest-choice strategy gains more than four marks per
   50, explain the check in `length_review`. Correct weak distractors without padding.
5. **Verify a new standalone v1 bank.** After the last edit use the final packet
   directory. The command scores both reads, checks source coverage and writes a short
   summary under `audits/build/`. Commit it with the bank, facts and source files.

```bash
python3 -I tools/codex/review_bank.py verify "$bank" "$work/run" --new "$id"
```

This finishes the original review. No separate novice packet, written account of every
wrong option, per-question quote ledger or live document replay is required. CI checks
the scores and the revision of the bank, fact sheet, source list and question tags.
Report these as private review results. A retrospective audit can still check the
primary documents independently.

**Corrections and other formats.** For existing banks, state copies, translations
and banks with detailed records, keep the [full evidence protocol](../tools/evidence/README.md).
For new single-answer questions on this path, follow the [difficulty guide](difficulty.md).
Use the finished options-only answers with `--options "$work/run/options"`. Stage the
applicable detailed records. For v1 run the following command after recording evidence.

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
Private packets stay outside the checkout. Include verified counts and any remaining gaps in the PR.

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

Run `python3 -I tools/check_sources.py <id> --new` for each new exam and the appropriate
`validate_bank.py` (v1) or `validate_v2_bank.py` (v2) per test. Verify state source maps
and run `python3 -I tools/statefamily/build.py <family> --check` for state versions.

Commit the completed batch. Run the repository checks once on the clean branch.
For new v1 exams pass the actual IDs, separated by commas. Push mode runs the full
suite, then the browser check for those IDs, then checks the commit and base again
before pushing. If the base advances and still merges cleanly, the script reruns
the evidence, difficulty and open PR checks once against the new base. A conflict,
changed checkout or another base change during the retry blocks the push.
Save the no-flag command for checks during development.

```bash
EXAMS="$id" bash scripts/automerge-checks.sh --push
```

For a batch without new v1 exams run `bash scripts/automerge-checks.sh --push`.
Vercel previews are off, so do not wait for one: say in the PR that the production build and the
landing screenshots are not checked. Steps 5 (progress sheet) and the `--mark` commands need the
database key: skip them and list the ids in the PR body so a desktop Claude session can record
them.

## Report

A few plain lines for John: the PR link, each test in it, each id skipped or failed and why, and
whether the second review was done. No em-dashes; "Tigertest" spelled that way.
