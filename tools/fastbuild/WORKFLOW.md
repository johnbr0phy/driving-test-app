# Fast build workflow

How Tigertest builds new v1 practice tests. This is the reference for running, reviewing and
changing the pipeline.

- Entry point: the `fast-build` skill (`.claude/skills/fast-build/SKILL.md`).
- Engine: the saved workflow `.claude/workflows/fast-build-tests.js`.
- Builder brief: `tools/fastbuild/BUILDER.md`.
- Rebuilt on Dec 4 2026, after a run that needed three fix passes per bank. The section "Why it is
  built this way" lists each failure and the step that now prevents it.

Before running the engine, apply the [priority guide](../../docs/exam-priorities.md).
After a deferral, keep the research and schedule the highest ranked eligible
replacement through the full flow. Count only successful builds toward the target.

## Minimum bank size

Every new exam or state version needs **at least 200 distinct questions**. Check feasibility
before drafting. Add forms or drills for shorter exams. Defer the pick if the official
sources cannot support 200. Repeated questions, extra IDs and reshuffled choices add nothing
to the count. A category or a draft sample can be smaller during review.

## The flow

```mermaid
flowchart TD
  P[Picks] --> D[Duplicate check]
  D --> R[Research: sources.md + facts.py with passages]
  R --> FG{Fact gate}
  FG -- cut facts --> RF[Replace facts] --> FG
  FG -- pass --> W[Write questions from approved facts]
  W --> OO{Options-only gate}
  OO -- fail --> OF[Fix from the fact sheet] --> OO
  OO -- pass --> BR{Blind read + novice read}
  BR -- findings --> BF[Fix against sources] --> RR{Re-read changed items}
  RR -- not clean --> BF
  RR -- clean --> SR{Subject reader}
  BR -- clean --> SR
  PB[Prebuilt: options-only + novice] --> SR
  SR -- objections --> SF[Fix, re-read changed items] --> SR
  SR -- clean --> E{Both records verified?}
  SR -- 2 fix rounds --> X
  E -- yes --> I[Integrate: scaffold, checks, commit, eight at a time]
  E -- no --> X
  OO -- 3 rounds failed --> X[Defer: commit research]
  FG -- segment short after 2 rounds --> X
  BR -- under floor, or 3 fix rounds --> X
  I --> L[Learn: new rules]
  X --> L
```

Each exam runs through the steps on its own, in parallel with the others. Only exams that pass
every gate reach Integrate.

## Steps

| # | Step | Who (model) | Writes | Done when |
|---|---|---|---|---|
| 1 | Duplicate check | script runner (Sonnet) | nothing | `check-duplicates.ts` clears the id |
| 2 | Research | builder (Fable) | `sources.md`, `facts.py`, `spec.json` | `check_facts.py --evidence` and `review.py quotes` PASS |
| 3 | Fact gate | fresh reader (Fable) | nothing | no fact fails the level test |
| 4 | Write | builder (Fable) | `q_<segment>.py`, the bank | `check_bank.py --require-facts` ALL PASS |
| 5 | Options-only gate | reader, checker (Sonnet); fixer (Fable) | fixes only | `options_only.py score` PASS |
| 6 | Reads | blind reader (Fable), novice reader and checker (Sonnet); fixer (Fable) | fixes only | disagreements settled, no giveaway left, the last re-read of changed items clean, agreement at or above the floor |
| 6b | Evidence | collector, subject reader per 100 questions, fixer (Fable); verifier (Sonnet) | evidence and difficulty records | every final item accepted, strict verification passes |
| 7 | Integrate | one agent per eight exams (Fable) | wiring, commits, deferred research | `automerge-checks.sh` PASS, pushed after each group |
| 8 | Learn | one agent (Fable) | `BUILDER.md`, this file | rules committed, run logged |

### 1. Duplicate check
The script matches names, state versions and site searches. It does not know when two
licences share one official paper. The builder checks that in step 2. The same step runs one
search per exam for a retirement notice on the owner's own pages and drops retired exams.

### 2. Research and the fact sheet
Follow [Current exam sources](../../docs/current-exam-sources.md) on every run, including cached,
resumed and prebuilt banks. Reopen the exam owner's outline, format and notices and each
controlling official text and change history for the target sitting. In the fenced `source-review`
block in `sources.md`, record an exam row and one row per distinct changing authority or topic
with both URLs, date checked, edition, applicable effective dates and any conflict decision.
Require `python3 -I tools/check_sources.py <id> --new` to pass before any questions, including samples.

The builder writes `facts.py`: one plain sentence per fact, with a type and a source tag. It writes
no questions yet.

- `EVIDENCE` in `facts.py` holds the passage behind each fact: URL, edition, locator and quote,
  copied while the page is open. `review.py quotes` checks each quote against the live page, so a
  source the verifier cannot open is found here and not after the bank is written. Sheets from
  before Dec 21 2026 have none; the collector then finds the passages in step 6b.
- At least 60% as many facts per category as the category's pool. A fact carries at most two
  questions.
- Definitions at most 30% of the sheet.
- `check_facts.py` rejects trivia patterns: document numbers, course codes, accreditation dates
  and single-study statistics.

The builder stops if it finds no official source, or if the exam is the same paper as an exam
Tigertest already has.

### 3. Fact gate
A fresh reader applies the level test from `BUILDER.md` section 2 to every fact. A fact fails
when it is:

1. Common sense. An untrained adult would get it right.
2. Not used on the job or in the real exam. Examples: regulation numbers, codes, course history.
3. Above the candidate's level. Examples: planner, designer or approver figures.
4. One study's result.
5. Unstable, or source-dependent with no source named.

The reader starts at the official index and independently checks the texts and change notices.
Cut facts missing from the cited passage, superseded for this sitting, disputed without
resolution or dependent on unread amendments. A narrower stem cannot cure a missing source.

The builder drops the cut facts and adds one only where a category would fall under its count. A
second round reads only the facts the builder added; when the fix only removed facts, there is no
second round. In the last round the facts that still fail are dropped and the exam goes on (since
Dec 7 2026). The exam is deferred only when `check_facts.py` then finds a category short, and the
deferral names each failing fact and the test it failed.

### 4. Write
The builder writes every question from an approved fact. Each source tag starts with its fact
id (`"F012 HSE L74 para 81"`). Wrong options come from the same sheet: the neighbouring number,
the step before or after, the rule for the other case. The builder covers the stems and rereads
the options before handing off. Run `python3 -I tools/audit_question_lengths.py <bank>`
on the built question file to catch wordy outliers. Cut repeated wording where the tested decision
and all plausible mistakes survive. Preserve material conditions, units and authentic scenarios.
Recheck that length no longer gives the key away.

The builder ends with `review.py packets`, which writes the readers' files. Every fixer does the
same after its last edit. No agent runs only to start a script, and no reader is told where the
bank is.

### Sample, between the fact gate and the full write
The writer first writes about 40 questions across every category. Three options-only readers and a
checker read them (`review.py sample`). If more than 15% give the key away, whoever found it, the
writer gets one fix and a fresh read; a sample that still fails defers the exam with 160 questions
unwritten. A sample that passes stays as the first questions of the bank, and its giveaway shapes go
into the writer's prompt. The 15% is a first setting (Dec 21 2026: cfer's whole bank had 25% in round
1 and 17% in round 2, and never passed the gate). A resumed exam has no sample.

### 5. Options-only gate
A reader sees only the options and picks the answer a test-wise guesser would pick. Each round
reads the whole bank, because the ceiling is a share of the bank, and has four parts:

1. **Read.** The reader tags each pick K (recognises a true fact), S (surface cue) or G (guess).
   Two scouts read the same options beside it. One reader notices only part of the cues: on Dec 21
   2026 fortianalyzer and cfer were deferred after three rounds, and all 47 cues that were new in
   rounds 2 and 3 sat on questions nobody had changed. Scouts' cues are confirmed and fixed with the
   rest, but the gate passes or fails on the first reader alone, on the same limits as before.
2. **Confirm.** The checker, a second reader, judges each S flag on the whole question. Only confirmed cues
   count, because S flags vary a lot between readers.
3. **Score.** The checker runs `review.py score`, which uses `options_only.py`, with the confirmations in place.
4. **Fix.** The fixer acts on the score:
   - Over the ceiling: items the reader recognised get a different approved fact. Rewriting only
     the wrong options does not fix this.
   - Confirmed cues: all four options get one shape.

After three failed rounds, the exam is deferred. Confirmed cues left in a passing bank (up to 3%)
go to the first fix in step 6. This read is also the choices read of the difficulty record.

### 6. Blind and novice reads
Use a new shuffle for each review and keep its private key with that run. A fixed shuffle once
gave the same answer letters across two different banks (fdnyf02 and faaamg, Dec 13 2026).
If the reviewer notices a repeated pattern, regenerate the files and send them to a fresh reader.

Two readers work side by side. A blind reader answers the final bank from subject knowledge alone. A
novice reader says of each question whether a test-wise beginner could answer it without the
knowledge it tests, and by which shortcut ([the difficulty review](../../docs/difficulty.md)). If
blind agreement is under the floor, the exam is deferred at once. The fixer then works through the
results:

- **Disagreements and flagged items:** check each against the source. Fix a wrong key or make an
  ambiguous item single-answer. Keep a key the source confirms: a reader who does not know a
  specific rule is not a reason to change it.
- **Giveaways and ambiguities the novice names:** every one is rewritten.
- **Rereads:** rewrite in plain words, same fact and key.
- **Changed items:** fresh options-only, novice and blind reads on those items only. The script finds
  them by a hash of stem, options and key, so a fixer cannot forget one, and a cue or giveaway left
  unchanged stays on the list. A
  confirmed giveaway or a new disagreement gets another fix and another re-read. The exam passes
  only when a re-read comes back clean; after three fix rounds it is deferred.
- **A reader that wrote no complete answers file** is run once more. A score from a missing or
  half-written file is not a review.

### 6b. Final evidence

Follow [the verification guide](../evidence/README.md) on the **finished bank**, including every
`prebuilt` bank (it gets step 5 and the novice read first). `tools/fastbuild/review.py` does the
mechanical work. Rerun `python3 -I tools/check_sources.py <id> --new` on final sources and
after any source edit.

1. **Collect.** `review.py seed` copies each fact's saved passage to its questions. The collector adds
   passages for conditions, wrong options and explanations the fact's passage does not cover, and
   the calculations. `review.py subject` checks every quote and calculation and writes one file per
   100 questions, with the text around each quote.
2. **Read.** One fresh subject reader per question. Starting at the official index, the reader
   independently verifies the edition and changes, including the legal provision and effective date
   for any penalty. It checks the authority, the conditions in the stem,
   the key, why each other option fails and every claim in the explanation, and recomputes the
   numbers. In the same read it names the mistake behind each wrong option and defends each question
   a reader got right from the options alone. Until Dec 21 2026 this took a source check by two readers and
   then a third full read.
3. **Fix.** An objection goes to a fixer, at most twice. Changed items get fresh options-only, novice
   and blind reads (step 6), then the subject reader reads only the questions whose wording or
   evidence changed. An edit to `facts.py` or `sources.md` sends the whole bank back to the reader, so
   the fixer uses spare approved facts instead and names any wrong fact in its notes.
4. **Record.** `review.py record` writes `audits/evidence/<bank>` and `audits/difficulty/<bank>` and
   verifies the complete bank. It fails when any question is unread, changed since its read or
   objected to. Commit both files with the bank. Keep packets private.

A missing reader, unreadable source, remaining objection or failed command defers the exam. Never
patch an answer during integration.

### 7. Integrate
Exams are wired eight at a time. One agent scaffolds each passed exam in its group, records its
review, and commits it alone. It rebuilds the generated files, runs
`bash scripts/automerge-checks.sh --push` on the final committed group, then the next group starts.
The command checks source evidence first and only pushes if all checks pass, so a run that is stopped
keeps every finished group. No landing screenshots: the try card replaces them. The scaffolder
takes the nearest free theme colour when the spec's is taken. A build never edits
`lib/testSearch.ts`. A last step commits `tools/next100/<id>/` for every deferred exam, with a
`DEFERRED.md` saying why.

The PR is opened by the coordinator only after the Learn step has returned, always against main.
Nothing is pushed to a branch whose PR is already merged, and no build branch is stacked on
another build branch.

### 8. Learn
One agent reads every fault the gates caught. A fault that came up in two or more exams, or that
cost a deferral, gets one of these:
- a dated rule in `BUILDER.md`, or
- a sharper version of an existing rule, or
- a described step under "Open changes" below, when the fix is a missing step.

It adds one line to the run log at the end of this file.

## Resuming a deferred exam

An exam that passed the fact gate and was deferred with its questions written goes in both `ids`
and `resume`. Recheck current sources in step 2 before reuse, even with `factsReady`. If a source
change affects the bank, send the affected facts back through the fact gate and revise their
questions. Otherwise address only the gaps and giveaways in DEFERRED.md. Use `factsReady`
only when a question gate stopped the exam and the facts still hold. Every later gate runs in full. Do not
resume an exam deferred by the fact gate itself: its sheet was never approved.

## Gates

| Gate | Pass | Rounds before deferral | Where it is set |
|---|---|---|---|
| Current sources | `check_sources.py <id> --new` passes before writing and on final sources | resolve or omit unsupported claims, defer if required coverage is lost | `tools/check_sources.py` |
| Fact sheet format | `check_facts.py` PASS | builder fixes | `check_facts.py` |
| Fact level | no fact fails the level test; the last round drops what still fails | 2, then deferred only if a category is short | `GATE.factRounds` |
| Bank checks | `check_bank.py --require-facts` ALL PASS | builder fixes | `check_bank.py` |
| Options-only overall | at or under the live-bank ceiling (82%); aim for 75% or lower | 3 | `tools/options_only.py` |
| Confirmed surface cues | at most 3% of items | (same rounds) | `tools/options_only.py` |
| Blind agreement | at or above 0.90 on the first full read, every disagreement settled against sources | fix and re-read changed items until clean, at most 3 | `GATE.blindFloor`, `GATE.readFixRounds` |
| Novice read | no giveaway or ambiguous item left; read beside the options-only round. At most 4 questions still listed after the fix rounds are replaced with new ones, which get the same fresh reads | (same rounds), then 3 replace rounds | `docs/difficulty.md`, `GATE.readFixRounds`, `GATE.replaceMax`, `GATE.replaceRounds` |
| Subject reader | no objection to any item | 2 fixes, each re-read | `GATE.evidenceFixRounds` |
| Final records | every final item passes live verification and the difficulty check | defer on any gap | `tools/evidence/verify.py`, `tools/evidence/difficulty.py` |
| Site checks | `automerge-checks.sh` PASS | integration fixes | `scripts/automerge-checks.sh` |

The reviewer models set the scale. The 82% ceiling was calibrated on Sonnet options-only
readers. A stronger reader recognises more true facts from the options alone. Keep
`surfaceModel` at its default unless you mean to change the scale, and say so in the PR.
On Dec 12 2026 every role ran on one model, because the cheaper reader model was not available in
that environment. A stronger surface reader shifts the 82% calibration: it scores more items as
known from the options alone, so that run's options-only scores are not on the same scale as
earlier runs. Compare such scores only with runs that used the same reader, and say in the PR
that the reader changed.

## Why it is built this way

The Dec 4 2026 run built 8 exams the old way. Every bank needed one to four fix passes, and one
was deferred. Each row is a failure from that run and the step that now prevents it.

| What went wrong | Example | Prevention |
|---|---|---|
| Keys were common sense, so the options gave the answer away | ukefaw, auasbestos and autraffic scored 86 to 90% options-only | Fact sheet with a level test (step 2) and a fact gate (step 3), before any question exists |
| Rewriting only the wrong options did not fix it | autraffic went from 86% to 80% but gained 109 surface cues | The fixer is told: over the ceiling means change the fact, not the options (step 5) |
| Fixes improvised trivia | regulation numbers, course codes, study results | Replacements come from the approved sheet; `check_facts.py` rejects trivia patterns |
| Fixes overcorrected to planner figures | autraffic blind agreement fell to 157/200 on WA and QLD traffic-volume thresholds | Level test point 3; blind floor of 0.90 defers a bank that is off level |
| The fixer never saw the options-only failure | three banks passed into integration while over the ceiling | The fixer gets the full options-only verdict (step 5) |
| Nobody re-checked a fix | ukpts, ffii and ccsp still failed when re-checked hours later | Every fix is followed by a fresh round; a bank passes only on a fresh read |
| Replaced items had no blind review | autraffic replaced 130 items no blind reader had answered | Options-only runs first; blind review runs once on the final bank; changed facts get a re-read |
| Surface flags were noise | ukpts: 10 flags, then 29 mostly different flags on a near-identical bank | Every surface flag needs a second reader's confirmation |
| A failing exam was already wired in | removing autraffic took hand edits in 26 shared files | Integrate only exams that passed every gate |
| Duplicates under another name | itmoto shares Italy's one A and B quiz list with itpatente | Builder checks "same official paper" in research |
| Copies of official documents | ukpts used RT3170 from a training provider's site | Allowed only word for word, with owner, issue and date recorded |
| Mixed jurisdictions | autraffic mixed WA and QLD figures in a national course | One jurisdiction at a time; a state figure only with the state named |
| Reviewer model changed the scale | an Opus reader recognised more first-aid facts than the Sonnet-calibrated ceiling expects | Reviewer models are fixed by default; overrides are called out |
| The workflow had a fixed repo path | the Dec 4 run could not use it in a cloud session | `args.repo` sets the checkout path |
| A retired exam reached research | az204 (retired by Microsoft on 2026-07-31) cost one research run | The duplicate step searches for a retirement notice first |
| A bank passed every gate but missed most of the subject | fnp: no asthma, COPD, pneumonia or UTI question, 25 on knees and hips; the blueprint lists tasks, and sources that would not open were dropped | `topics.json` with questions per topic and a minimum share of cases, enforced by `check_facts.py` |
| Re-checks re-read the whole bank | one changed fact would have cost two full 200-item reads | Post-fix re-checks read only the changed items |
| Whole exams deferred over a few facts | nine deferrals on Dec 6 2026 over 1 to 4 replacement facts each | The last fact-gate round drops the facts and goes on; only a short category defers |
| Deferred research was lost | aucapstone, nzewrb, ieelect2, cswip (#1170) | A step commits `tools/next100/<id>/` and a `DEFERRED.md` for every deferred exam |
| Nobody read keys and explanations against the sources | 59 issues in the Dec 1 batch, one a wrong key (#1124); about 20 false or outdated lines in awssap (#1167) | A subject reader on every exam (step 6b) |
| The last fix was never read | #1163 and #1164 shipped final edits unread and claimed re-checks | Fix and re-read loop until a read is clean (step 6) |
| A reader wrote no answers | uksiaguard: 59 "disagreements" from a missing file (#1122) | The scorer checks the answers file is complete; one rerun |
| Too easy for the exam's tier | awssap: Associate-level recall in a Professional exam (#1163, #1167) | Level test point 3 cuts facts from the tier below; `caseShareMin` for professional exams |
| PR opened or merged before the run ended | #1146 merged with 26 commits still to come (#1148, #1149); #1147 targeted a merged branch (#1150) | The coordinator opens the PR after Learn, against main; never push to a merged branch |
| Theme colour clashes fixed by hand | #1122, #1124, #1138, #1146, #1164 | The scaffolder takes the nearest free colour |
| A build changed search ranking | #1132 edited `lib/testSearch.ts`, #1133 reverted it | Integration rule: only the exam's own aliases |
| A test with no keyed answers was picked | postal474 | The duplicate step and the builder drop it |
| The same questions were read again for each gate | options twice (gate, difficulty) and sources twice (source check, evidence) | One read per purpose, shared by the gates that need it (Dec 21 2026) |
| A finished bank would have failed at the push | CI has required a difficulty record since Dec 2026 and no build step made one | The novice read (step 6) and the record (step 6b) |
| Model names in commits and PR text | 76 commit trailers since Nov 29 | Integration and Learn prompts ban them; the coordinator writes the PR without them |

## Running it by hand

Without the Workflow tool, run the same prompts from `fast-build-tests.js` in the same order,
with the same models. Three rules hold:

1. Require the current source check and the fact gate to pass before writing questions.
2. Never run the blind review before the options-only gate passes.
3. Run step 6b after the last edit and before integration, even for prebuilt banks.

Run `review.py packets` again after any change to the bank. A score from an old file is not a
pass, and the script refuses one.

## Taking out an exam that was already wired

The scaffolder has no remove mode yet. By hand:

1. Run `git show <the exam's scaffold commit> --stat` to list every file it touched.
2. Delete the exam's own files: `app/<slug>-practice-test/` (exams wired before Dec 2026 also had `app/<slug>/`),
   `lib/banks/<id>.ts`, `docs/exams/<id>.md` and the bank.
3. Remove only that exam's entries from the shared files. Restore punctuation where its line was
   last in a list.
4. Run `scripts/build-training-parts.ts` and `tools/build_exam_sources.py`.
5. Run `automerge-checks.sh`.
6. Keep `tools/next100/<id>/` for the rebuild.

## Cost per exam

First run of the new flow (ai200, Dec 4 2026): about 1.2M tokens for the exam itself. The biggest
parts were research and the fact sheet (about 360k) and writing (about 230k). Every gate passed in
its first round, so there was one fix pass instead of two to four. Cost per exam is about the same
as the old flow's best case, without the old flow's rework, rebuilds and deferrals. The cheapest
next saving is in research: 156 tool calls, mostly page fetches.

Old flow (Dec 4 2026, for comparison):

| Stage | Tokens per exam |
|---|---|
| Build (research and questions) | about 250k to 370k |
| Each reviewer read | about 100k |
| Each fix pass | about 100k to 240k |
| Total with three fix rounds | about 1.0M to 1.5M |

The new flow adds one fact gate read (about 50k to 100k). It is meant to remove most fix rounds.
Check this against the first run's numbers and record them in the run log.

The Dec 21 2026 change has not been measured on a real build. A clean exam of 200 questions
starts 12 agents where it started 15, and those 15 made no difficulty record. Write the
first run's tokens per exam here, with the novice reader's giveaway count: that reader is new and its
strictness is not calibrated. If it sends sound recall questions back, sharpen its prompt.

## Open changes

- Check stem length at the write step, not only in `automerge-checks.sh`. On Dec 12 2026 ukplab1
  (PLAB 1) passed every gate with a median of 21 words per stem and failed the check after wiring;
  148 stems were trimmed after the blind review, so the trimmed wording was never re-read. Run
  `tools/check_stem_length.py` on the bank before the options gate and keep the median at 18 or under.
  Seen again on Dec 13 2026 (cfal2, 76 stems trimmed) and Dec 22 2026: personallines passed every
  gate and was wired with a median of 27 words (167 of 200 stems over 20), then was taken out again.
  Cause: `check_bank.py` does call the script, but with a bank path the script only prints
  `LONG: trim` and exits 0, and `check_bank.py` prints the output of failed checks only, so the
  builder sees `PASS stem length`. Only `--all` can fail. Missing step: the script exits 1 on a named
  bank over the limit and not in `tools/stem_length_baseline.json`, so `check_bank.py` fails at the
  write and after every fix round. The same goes for its The/A/An limit. A one-category run should
  warn, not fail. personallines was finished later on Dec 22 2026 with shorter stems and every read
  and record done again; the script itself still does not fail on a named bank.
- `scaffold.ts` should update the per-region count tests (`tests/uk-basics.test.cjs`,
  `tests/uk-pages.test.cjs`). Adding ukplab1 failed both until the count went from 49 to 50 by hand. Seen again on 2026-12-13 with ukecs (52 to 53).
- Avoid facts whose official sources disagree with each other or with another body's edition. On
  Dec 12 2026 three blind reads in a row picked another answer for UKPLAB-ACU-007 (RCUK 2025 atropine
  500 micrograms; readers recalled the AHA 1 mg) and doubted AZ305-APP-013 (one Microsoft page lists
  only Premium tiers for workspaces, the feature table lists four). Naming the edition in the stem
  did not settle it. Prefer a fact every source agrees on.
- A `--remove <id>` mode for `scaffold.ts`. It would replace the hand steps above.
- A sample gate before the full sheet: the builder writes about 5 facts per category, a fresh
  reader applies the level test, and only then does the builder write the rest. If most of a
  category's sample fails, the builder changes source or the exam is deferred there. On Dec 6 2026
  cosmoinstructor had 52 facts cut in round 1, six segments short, and was deferred in round 2
  with two segments (ROM, COM) still short, after a full research run.
- The picks step should check that an exam's documents can be read without an account. Paid or
  walled code texts stopped nicetfa1 and hazmatops (NFPA), iccb1 (codes.iccsafe.org answers 403)
  and cwi (AWS standards; the free FHWA manual is over the 10 MB fetch limit). A 403 to automated
  reading and a file over the fetch limit both count as "cannot be read".
- A free-disk check inside the workflow: stop starting agents on the first ENOSPC and report
  unsaved exams as "not started". Today the coordinator checks before each chunk.
- Before each chunk the coordinator also checks the plan's builder allowance: on Dec 7 2026 a
  chunk of six started with none left and stopped in research. Do not open the new pages with a
  local dev server on the Mac: one server took it to 10 GB of swap and 2 GB of free disk the same
  night. Check them on the live site after the release.
- A single-source check before Write: count facts per document and stop when one private company's
  documents carry more than a tenth of the sheet. On Dec 8 2026 sgcomgi passed every gate with 107 of
  200 stems on one insurer's policy, because naming the source in the stem satisfied level test 5.
- The workflow cannot see which model an agent really ran on. When the builder allowance runs
  out the coordinator must stop starting builds and ask John, not fall back quietly (Dec 3 to 6
  2026: four runs went on with another model).
- `reviews.json` entries are written with `pr: null`; the coordinator fills the number in after
  opening the PR. A script should do it.
- The production build is checked by the GitHub Actions release build, not a Vercel preview
  (previews are skipped since Nov 2026). Nothing checks it before merge.
- Record the review models per exam in a local, uncommitted log. The repo bans model names in
  pushed files.

- A search budget per exam (Dec 7 2026: 23 of 30 exams were blocked with nothing read). The
  200 web searches of a run are shared by every agent, and the first few research agents used
  them all. The later builders could not search, and they may fetch only URLs their own search
  returned. Three parts: (1) the workflow starts research in waves and gives each exam a fixed
  number of searches (now 10, set by `SEARCH` in the workflow; `BUILDER.md` section 1 says how
  to spend them); (2) the
  picks step records the owner's outline and handbook URLs per exam, and builders may fetch
  those and any link on the owner's own site without a search; (3) when a search is refused
  for budget, the workflow stops starting new research and reports the exams as "not started",
  not failed, so the next run picks them up first. The 23 exams blocked this way need no rebuild
  work: none wrote a file.
- Fact-gate replacements need a search too. coa and sgbcp were deferred on Dec 7 2026 because
  the budget was gone when the gate asked for replacement facts. Keep a reserve (about 20
  searches) for fact-gate rounds, or run the gate's fix step only from sources cached on disk
  and say so in the prompt.
- `check_facts.py` should fail a sheet where any topic has fewer than three facts, or where a
  category with a pool of 12 or fewer has fewer facts than its pool, and warn when a category
  has under 75% of its pool, so a short sheet is caught before the gate (nabnha lost its only
  fact for one topic; coa had four segments short after 39 cuts; in the second Dec 7 2026 run
  coa was one fact short in a pool of 8 and cpo lost all four facts of one topic).
  Done on Dec 21 2026: it fails a topic whose facts cannot carry its `min` questions (two per
  fact), after research and after each gate round. cfer had passed the fact gate with two facts in
  a topic with a `min` of 6, and was deferred only once its whole bank was written.
- A last fact-gate round that leaves one topic empty, or one category one or two facts short,
  should not defer the whole exam (second Dec 7 2026 run: cpo had 33 facts where its category
  needed 22, but the topic 'pumps, piping and meters' had none; coa needed one more ethics
  fact). Two parts: (1) when the category count is met and a topic is empty, the workflow moves
  that topic's questions to the category's other topics in `topics.json`, records it in the
  exam's doc as not covered, and goes on; (2) when a category is at most two facts short, one
  extra round asks the builder for that many facts in that category only, each a number, role
  or case rule from a source already on disk, and the gate reads only those.
- The picks step should check that the documents an exam rests on can be read without an
  account (second Dec 7 2026 run: nicetfa1 rests on NFPA 72 and NFPA 70, which are behind a
  login, so a full research start was spent to find that out). One fetch of the code or
  standard the outline names; when it needs a login or a purchase the exam is listed as
  "needs <document>" for John and not started. The same applies to other paid codes (ICC,
  NFPA, API, ASME). It also applies to a site that blocks automated reading: on Dec 10 2026
  ascpmla was picked again and spent four searches to find ascp.org still returning 403. An exam
  whose `FAILED.md` says `blocked` is not picked again until the named document is in its folder.
  Seen again on Dec 22 2026: nzdg stopped after research. The Land Transport Rule: Dangerous Goods
  2005 is published only on nzta.govt.nz, which serves a bot block page, and legislation.govt.nz
  answers with a challenge; the pages that open cover three of the seven outcomes of unit standard
  16718. The one fetch at the picks step should use the same fetcher as `review.py quotes`.

- Stop re-picking exams the fact gate defers twice on the same soft category (Dec 10 2026).
  coa (deferred Dec 7 twice and Dec 10, history taking one fact short) and cosmoinstructor
  (Dec 6 and Dec 10, five teaching segments short) failed again because their top-up facts were
  cut for the same reasons as the first draft: common sense, or one manual's rule of thumb (BLM,
  NHI, Idaho POST). John decides, per exam: drop it, or build it with the short categories' pools
  cut to what their approved facts carry (the outline weights then no longer match).

- Source list before research, for exams with several papers and for saved drafts (Dec 7
  2026, hutruck). Its 10 searches went on the syllabus, the road and fire law, brakes and cargo,
  so half of the vehicle mechanics paper had no source. The draft listed maker documents for it, but a builder may fetch
  only URLs its own search returned, and the searches did not bring them up. Two parts: (1) the
  picks step lists one readable source per paper or large topic, and an exam with a gap is listed
  as "needs <document>" and not started; (2) John decides whether builders may fetch the URLs
  recorded in a saved draft's `sources.md` or `DEFERRED.md` without a new search. Until then,
  hutruck needs its mechanics source found before it is picked again.
  Dec 8 2026, nodrosje was deferred the same way: one of its four official parts (service,
  communication, passenger safety) had no source after 10 searches. The pages that looked right
  were links on pages it had already read, but its prompt (`FETCH` in the workflow) allows only
  URLs a search returned, while `BUILDER.md` section 1 says to follow links from opened pages. John
  decides whether links found on a page already read may be fetched; then both texts say the same.
  nodrosje passed every gate on its second attempt the same day, once a separate research pass had
  covered the missing part. That supports part (1): find a source for every part before the build.

- A blind read that survives a reader that stops early (Dec 8 2026, nojeger: the reader wrote no
  complete answers file, twice, so a finished bank that had passed the options-only gate and the
  source check was deferred). Three parts: (1) split the questions file into four parts of 50, one
  reader each, every part with its own answers file, saved after every 10 items; (2) a script, not
  the reader, lists the missing items, and the second run answers only those, then the files are
  joined and scored; (3) if it still fails, report the exam as "review not run" with the bank kept,
  so the next run starts at the blind review, not at research. The same split suits the
  options-only reader. nojeger's review was finished and it was wired later the same day.
  Seen again on Dec 22 2026: uscgab and awsdop, two written banks of 200, were deferred the same
  way ("novice or blind read: no complete answers file, twice"). Two of three deferrals in that run
  came from this missing step, none from the banks. Both resume at the reads (`resume` and
  `factsReady`).

  Done on Dec 22 2026. The cause: the reader typed 200 picks as one string of letters, lost count, and
  said "done" in the same step as the write that failed. Every packet reader now saves about 50
  answers at a time next to their item ids and runs `review.py answered` until it prints COMPLETE,
  and a retry runs only the reader that is unfinished.
  Seen again later on Dec 22 2026, at another place: dp600 and sc401 were deferred at the re-read
  of the changed items ("a reader wrote no complete answers file, twice"). Their last packets held
  1 and about 10 questions, and no reader of the three (options-only, novice, blind) left any
  answers file in the round folder, so the readers did not start or stopped before the first write;
  nobody lost count. Three parts are still missing: (1) `readRound` reports which reader left no
  file and what it returned, and that goes into `DEFERRED.md`; (2) a reader with no file at all is
  started again up to three times, since a packet of 10 costs little; (3) such an exam is listed as
  "review not run" and resumes at that re-read, as part (3) above already asks. Both banks were
  edited after their last clean read, so neither can be wired until the re-read runs.
- The Learn step sees at most 40 faults per exam, fact cuts first, so an exam with 40 or more cuts
  shows none of its question faults (sgsecurity on Dec 7 2026: three blind fix rounds, no reason
  given; nodrosje on Dec 8 2026: 36 cuts left room for four question faults). Pass a count of cuts per level test with a few examples, and every question fault.
  Seen again on Dec 22 2026: uscgoiler showed its 40 fact cuts and none of its question faults.
  Seen a third time the same day: onmortgage showed 40 fact cuts and none of the question faults
  that deferred it at the options-only gate.
  A fourth time: careco showed 40 fact cuts and none of the faults of its six fix rounds.

- Clinical exams: the subject reader now sees the passage behind every key (step 6b, Dec 21 2026).
  The fnp rebuild went further, with one reviewer per 50 questions who opened every cited source. Lower
  `PART` in `review.py` for clinical exams if the read misses keys.

- The fact top-up should see the facts already cut (Dec 10 2026: fltlsae and huvadasz were each
  three facts short in one segment, and all five top-up facts of each failed the gate). Its prompt
  says "never a repeat of a fact on the sheet", but the cut facts are no longer on the sheet, so
  the builder wrote most of them again in new words: huvadasz F248 to F252 brought back F066,
  F070, F060, F088 and F073; fltlsae F032 to F034 brought back F007, F025 and F022/F023. Pass the
  top-up, and its gate read, the id, text and reason of every fact cut so far, and have the gate
  cut any new fact that restates one. `BUILDER.md` section 2 now says so too.
- One item still flagged after the last blind fix round should not defer a finished bank (Dec 10
  2026, flcam: every other item was clean; FLCAM-BUD-009, a reserve-waiver timing rule, drew a
  disagreement after three rewordings). After the last round, replace that item with a question
  on another approved fact in the same category, give the new item one options-only and blind
  re-read, and defer only if that fails too.
  Seen again on Dec 22 2026, four times in one run: uscgab (2 novice giveaways left), dp600 (2
  items), awsdop (4) and uscgoiler (4, one a disagreement) were deferred as finished banks of 200
  after three fix rounds. The same step covers novice giveaways: after the last round each item
  still listed, up to about 2% of the bank, is replaced with a question on another approved fact
  of its category (a number, sequence or role), the new items get one options-only, novice and
  blind re-read, and the exam defers only if one of them fails. All four resume at the reads
  (`resume` and `factsReady`) with the items in their `DEFERRED.md`. `BUILDER.md` section 4 now
  tells the fixer to replace, not reword, an item flagged in two rounds.
  Dec 22 2026, third run: uscgab was finished this way. One item that rewording could not fix was
  replaced with another approved fact of its topic, the last re-read was clean, and it is ready.
  The replace step is now in the workflow (`GATE.replaceMax`, `GATE.replaceRounds`). Two finished
  banks still missed it by one question on Dec 22 2026, and both cases are for John:
  - careco used all three replace rounds and was deferred on ONRE-REP-017 alone. The last blind
    reader picked the key; it only noted that another option was "partly defensible". The saved RECO
    Bulletin 3.2 passage states the key. `settle` counts such a flag like a disagreement, and after the
    last round nobody checks it against the source. Missing step: when all that is left is a flag or
    disagreement, a fresh reader compares the item with its passage, and the exam defers only if a
    second option really holds.
  - cfer had 5 questions left where the step takes at most 4, so none was replaced. Four of them were
    harassment questions on facts from one EEOC page. The limit stays unless John changes it; the
    next run replaces the five with questions from other facts, not more wording.
- The fact gate should read only facts that are on the sheet (Dec 22 2026, uscgab resume). Two
  top-up facts, F191 and F192, were sent to the gate while `facts.py` ended at F190 and only
  `sources.md` described them: one gate read could judge nothing, another cut both (a quote
  with no order of steps for a fact typed sequence; common sense and the engine room's part).
  The same two ids were then given to other facts, so the cut list names two facts per id. Before
  each gate read the workflow should run `check_facts.py --evidence` and confirm that every id it
  sends is in FACTS, EVIDENCE and the topic map, and it should refuse an id that is already on the
  cut list. `BUILDER.md` section 2 now says both to the builder.
- `BUILDER.md` is about 37 KB, twice the 19 KB the Learn step is told to keep it under (Dec 22
  2026). Each run adds dated examples and none are removed; the last Dec 22 run cut as much as it
  added, so the size stayed the same. John decides: a pruning pass that
  keeps each rule and its last two examples, or a higher limit.
- A blind agreement just under the floor defers at once with no list of the items (Dec 22 2026,
  sc401: 0.895, one item under 0.90, after a fact gate that cut 25 facts). Its `DEFERRED.md` can
  only say "run the blind read again". The workflow should write the disagreeing item ids and the
  reader's picks into `DEFERRED.md`, and John decides whether a first read within two items of
  the floor may go to the fix rounds (every disagreement is settled against sources there anyway).
  Seen again on Dec 22 2026: huvadasz, 0.885, 23 questions apart. The item ids are now in the
  reason. The Learn step compared all 23 keys with their saved passages: 22 say what the passage
  says, and one (HUVAD-GAZ-010) has a second figure in brackets in the source table that the fact
  leaves out. Nearly all ask for one figure or date from Hungarian hunting law (season dates,
  hours, metres, joules), and the reader marked 15 of its 23 misses low confidence and 6 medium. So here the floor
  measured what the reader remembers of a national rule, not the bank. Missing step: under the
  floor, a reader compares each disagreement with its passage before the exam is deferred; it defers
  when keys are wrong or items have two answers, and goes on to the fix rounds when the source
  confirms them. John decides, since this changes what the floor means. huvadasz needs that
  decision, a new GAZ-010, and then the rest of its reads.
- The picks step should skip exams already recorded as retired. nbrctmc was dropped as retired on
  Dec 7 2026 and picked again on Dec 10 2026 (the NBRC replaces the TMC and CSE in January 2027);
  each time a research start was spent to find it out.

- A `check_bank.py` scan for the two option shapes that drove the Dec 12 2026 options-only rounds,
  as a WARN with the item ids: (1) the key shares the most words with the other three options
  (each wrong option is the key with one element changed); (2) limit words ("only", "only if",
  "never", "must", "unless") on all three wrong options but not the key, or on the key alone.
  In calrbs the gate flagged two items of shape 2, and a bank-wide scan by hand found 8 more.
- The options-only round limit and the run disagree (Dec 12 2026). The gate defers after three
  rounds (`GATE.optsRounds`), but calrbs shipped after a fourth, and ftcegk and texescore needed a
  last re-read after their third. John decides: the limit becomes four rounds, or it stays at three
  and such an exam defers. Both texts then say the same.
  Seen again on Dec 21 2026: fortianalyzer was deferred after three rounds with 12 confirmed cues.
- Readers in a run by hand must write their answers file with a shell command and list it before
  they return (Dec 13 2026: two blind readers returned "done" with no file on disk, and the run
  lost a round to reruns). The scorer's completeness check caught it; the prompt should prevent it.
- The picks step still offered nbrctmc (Dec 13 2026, third time, after Dec 7 and Dec 10). Keep a
  retired list in `tools/queue/` that the picks step reads before it ranks.
  Dec 22 2026: awsans was picked with its last exam day on 2026-12-31 and no replacement named.
  The list should also hold exams with an announced last day, and the picks step should skip any
  whose last day is under six months away.
- A `facts.py` with a plain list (nccercore) breaks when a cut fact is set to None; the issacpt
  rule (None for positional ids) applies only where ids are positional. `check_facts.py` could
  accept both, or the fact gate prompt could name which the sheet uses.
- `check_facts.py` should print the spare facts per category (facts over the 60% minimum) and say
  whether a `perTest` move can clear a short category (Dec 12 2026, careco: REP one fact short,
  every other category at its minimum, so no move could fit). careco is also a case for the one
  extra top-up round for a category at most two facts short, described above.
- The same count per topic, after the fact gate (Dec 22 2026, uscgab: deferred on one question).
  The replace step asks for an approved fact that no question uses, in the same category and topic
  plan. The topic 'engine order telegraph' had 2 approved facts left and 3 questions at a `min` of
  3, the only unused helm fact belonged to another topic, and `check_bank.py --require-facts`
  refused the swap. Two parts: (1) after the gate, `check_facts.py` prints the facts per topic
  beside half the topic's `min` plus one and fails a topic under it, so the top-up happens before
  the write (`BUILDER.md` section 2 now says so to the builder); (2) when the replace step finds no
  unused fact in the topic, the workflow runs one top-up round for that topic through the fact gate
  before it defers. uscgab needs one engine order telegraph fact from NAVEDTRA 14067 chapter 2, or
  John's word that the topic's `min` may drop to 2 (the draft is in its `DEFERRED.md`).
- `check_facts.py` checks the topic plan only when `topics.json` exists, while `BUILDER.md` asks for
  one in every exam (Dec 22 2026: onmortgage reached the options-only gate with no `topics.json`
  and no `TOPICS`). The check should fail a sheet without one.
- A `scaffold.ts --theme-check <hue> <saturation> <lightness>` mode that builders may run, with
  the scaffolder's own clash and white-text rules, in place of the one-line check in `BUILDER.md`
  section 3 (Dec 12 2026: 4 of 5 themes moved 50 to 60 degrees).
- The scaffolder should run every alias phrase with no exam code through the current search
  before wiring, and fail when another exam comes first (Dec 12 2026, pl300 took "data analyst
  certification" from dataplus; found after wiring, and two aliases were dropped by hand).
- The picks step should look for a readable, candidate-level source for every category before
  research (Dec 12 2026, group 6): 4 of 6 picks stopped. nzclass4 is the NZ Class 2 paper;
  autraffic, hutruck and cacsc2 passed check_facts but the fact gate left categories short
  because worker-level content (traffic control tasks, truck engines and brakes, CSI sell-side
  process) is only in paid or unreadable course texts.

- If banks still reach the third options-only round with cues, in that round give every still-cued
  item a spare approved fact of another type (a number, time or step, not a verdict). A script scan
  for the known shapes before the gate (a lone option naming the manufacturer or a regulator, a lone
  yes or no, limit words on three options) would catch part of them earlier.
  Seen again on Dec 21 2026: cfer was deferred a third time, on its second resume. The first reader
  had 7 surface-cue hits and the scouts' cues brought the confirmed giveaways to 26, in every
  category, all shapes `BUILDER.md` section 4 already names. The rules did not stop them: the bank
  predates the Dec 21 rule, and a resume fixes options round by round on the facts it has.
  Two steps are missing:
  - A resume after an options-only deferral starts with a rewrite pass that does not count as a
    round: every item listed in `DEFERRED.md`, and every item whose key is a yes or no verdict, a
    purpose, a consequence or "follow the manufacturer", moves to a number, sequence or role fact
    (after a fact gate top-up when the sheet has too few), and the two scouts read the bank until
    they find nothing new. Only then does round 1 of the gate run.
  - `check_facts.py` should warn when over a third of a category's facts are of type rule or
    condition with a verdict, purpose or duty as the answer, so a sheet that can only give cued
    questions is topped up before any question is written.
  Seen again on Dec 22 2026: onmortgage was deferred after three rounds with 7 surface-cue hits and
  11 confirmed giveaways, 10 of them in ethics, disclosure, fraud, law and licensing. Its fact gate
  had already cut 22 facts as the compliant or sensible answer, and what stayed in those categories
  still gave verdict questions. The warning above would have flagged the sheet; `BUILDER.md` now
  lists these categories under soft subjects. Third exam deferred this way (fortianalyzer, cfer).
  Cleared later on Dec 22 2026: onmortgage passed on its resume. All 11 items in its `DEFERRED.md`
  moved to another approved fact (31 of its 200 questions changed fact in all), which three rounds
  of rewording had not achieved. That supports the first step above.
- The case-share check fits clinical exams only (Dec 22 2026, gcpdevops: deferred with 200
  questions written and every other check passing). `check_facts.py` counts a stem as a case only
  when it names a person (patient, woman, child, student and similar), so a cloud bank with a
  situation sentence in 199 of 200 stems scored 2% against a `caseShareMin` of 0.6, which
  `BUILDER.md` section 2 asks of every professional exam. Builders have met this three ways: awsdop,
  awsdea and az305 set `caseShareMin` to 0 with a note, 20 or more exams (gcworkspace, pcap, feee,
  nabcep, faaiar) carry the figure under a `professionalCases` key that nothing reads, and gcpdevops
  kept 0.6 and failed. John decides: (1) the check also counts a stem with a situation sentence
  before the question (a full stop, then the question) when `topics.json` says the exam's cases
  name no person, or (2) such exams set 0 and the share is left to the readers. Until then a
  builder settles the value before writing and does not change it after a check fails. gcpdevops
  needs only this decision, then the reads.
- Generated files (`lib/examSources.json`, bank sizes, training parts) must be built with no
  untracked exam research in the checkout: `build_exam_sources.py` reads every
  `tools/next100/*/sources.md`, so unbuilt research made the file stale on the PR branch and failed
  CI integrity (Dec 13 2026, publicadjuster research during PR 1277). Move it aside or use a clean
  worktree before regenerating.

## Run log

| Date | Exams | Ready | Deferred | Main fault |
|---|---|---|---|---|
| 2026-12-04 | awssoa, ccsp, ukpts, autraffic, ukefaw, auasbestos, acsmcpt, ffii (old flow, PR #1146) | 7 | autraffic | Common-sense keys, then trivia and planner figures from improvised fixes; fixes not re-checked. This rebuild followed. |
| 2026-12-04 | ai200 (first run of the new flow; az204 dropped as retired) | 1 | none | Fact gate cut 16 of 227 facts (mostly common sense). Options-only passed in round 1 at 66% with 6 confirmed cues; blind 199/200; one fix pass. About 1.3M tokens in total (research 360k, write 230k, reviews and fixes about 600k, the retired az204 research 120k). Builders ran on Opus while Fable was at its limit; readers on Sonnet. |
| 2026-12-06 | parapro, cda, fnp, ftcegk, ukaat3, faaamp, sgbcp | 3 (fnp, ukaat3, faaamp) | parapro, cda, ftcegk, sgbcp (fact gate, 1 to 4 replacement facts still failing after 2 rounds) | Common-sense facts (plain arithmetic, names that give the meaning away, compliant answers); in questions, a second defensible answer (near-miss ranges, near-identical options). Options-only 49 to 63%, blind 0.99+. |
| 2026-12-06 | fnp (rebuilt before merge) | 1 | none | The first bank passed the gates with large topic gaps and recall stems. Rebuilt from a topic plan in four parts of 50. Options-only 62%, blind 200/200; a clinical review opened the source of every key and found no wrong key and five items to tighten. |
| 2026-12-06 | aucapstone, nzewrb, ieelect2, cswip, uk2391 | 1 (uk2391) | aucapstone, nzewrb, ieelect2, cswip (fact gate, 2 to 4 facts still failing after 2 rounds; failing facts not recorded) | Fact gate deferrals again. uk2391 cuts: common-sense compliant answers, document history, one incident or one article's data; in questions, no source named where guidance varies, stems needing a reread. Options-only 53%, blind 0.965. |
| 2026-12-06 | cosmoinstructor, sgbcp, accama, carssteam (never pushed; rescued on Dec 7) | 2 (accama, carssteam) | cosmoinstructor (6 replacement facts, two segments short), sgbcp (1 replacement fact, no segment short) | Common-sense facts again (names and orders that give the answer away), then one source's rule stated as universal. Options-only 42% (accama) and 54% (carssteam). In questions, stems that needed a second read. |
| 2026-12-07 | pipeline change, no build | | | Review of every build PR since Nov 30: fact gate drops instead of deferring, source check for every exam, fix and re-read loop, complete-answers check, grouped integration, deferred research committed, free theme colour, up to 64 exams a run. |
| 2026-12-07 | coa, abo, ncle, nabnha, arrtmammo, nbefuneral, ihsile, cpo, isaarborist, nicetfa1, ncccorigger, hazwoper, hazmatops, flagger, eparrp, waterdist, iccb1, nascla, cwi, fdnyf01, flcam, series57, cble, nnasigning, huhorgasz, huvadasz, huhajo, nzdg, sgbcp, caific (nbrctmc dropped as retired) | 4 (abo, ncle, arrtmammo, nbefuneral) | coa, sgbcp (fact gate: categories short after cuts, no searches left for replacements), nabnha (fact gate: one topic left with no fact); 23 others never started research | The run's shared 200 web searches were used up by the first few exams, so 23 exams read no source and two could not replace cut facts. In the four built banks: common-sense and repeated facts, source-dependent figures with no source named, distractors that were real practices. Options-only 42 to 60%, blind 0.995 to 1. |
| 2026-12-07 | coa, nabnha, sgbcp, ihsile, cpo, isaarborist, nicetfa1, ncccorigger, hazwoper (second run) | 6 (nabnha, sgbcp, ihsile, isaarborist, ncccorigger, hazwoper) | coa (fact gate: ethics segment one fact short, 4 of 5, after 32 cuts), cpo (fact gate: one topic left with no fact after 30 cuts, most of them design-chapter figures), nicetfa1 (blocked: NFPA 72 and NFPA 70 are behind a login) | Common-sense facts in every exam (compliant answers, names and titles that give the meaning away, lists of sensible items), then figures for makers, designers, installers or the employer in a worker's exam (cpo, ncccorigger, ihsile, hazwoper). The source check found keys that did not match the source exactly (wider than the statute, wrong curve, a reversed hand signal) and stems missing a condition. Options-only 50 to 64%, blind 0.975 to 1. |
| 2026-12-07 | 31 picks in one run, then two batches of 9 | 10 (abo, ncle, arrtmammo, nbefuneral, nabnha, sgbcp, ihsile, isaarborist, ncccorigger, hazwoper), plus accama and carssteam wired | nbrctmc retired; nicetfa1, iccb1, cwi blocked (NFPA, ICC and AWS code texts cannot be read); coa and cpo one fact short; 23 picks read no source in the first run (200 shared web searches used up); the third batch saved nothing (9 GB of swap filled the disk) | Limits of the machine, not of the questions: search cap and swap. Now 6 exams a chunk, each chunk deployed and its checkout deleted before the next, per-agent search caps, research saved as it is read, one fact top-up before a deferral. Blind 0.975 to 1.0 on first read, options-only 42 to 64%. |
| 2026-12-07 | fdnys12, nycfood (saved research, finished on the Dec 8 branch) | 2 | none | Fact gate cut 32 facts (fdnys12) and 40 (nycfood). Most were common sense: obvious bans, the cautious step, facts that state their own reason. Then the exam's own manual stated as a universal rule where another code or agency may differ, and in fdnys12 installer and design figures. In fdnys12 questions, keys that stood out by kind, role or detail. Options-only 34% (fdnys12) and 52% (nycfood), blind 0.975 and 0.99 on first read, 3 and 2 fix rounds; source check 4 and 10 findings. |
| 2026-12-07 | sgcomgi, flpersonal, hutruck, sgsecurity (Dec 8 branch, second batch) | 3 (sgcomgi, flpersonal, sgsecurity) | hutruck (blocked in research: no source opened for engine, fuel, electrics, clutch or gearbox, about half of one of its three papers; all 10 searches used) | Common-sense facts again: the fact gate cut 18 (sgcomgi), 19 (flpersonal) and at least 40 (sgsecurity), mostly fair or compliant answers and names that give the meaning away, then one insurer's product figures (sgcomgi) and figures for the employer, designer or insurer. In the insurance questions, stems that did not rule out an exclusion, exception or optional extension, and dense stems. Options-only 56%, 51% and 54%; blind 0.96, 0.99 and 0.94 on first read, 1, 2 and 3 fix rounds; source check 21, 4 and 1 findings. |
| 2026-12-08 | sgcomgi pulled before the PR | flpersonal and sgsecurity shipped | sgcomgi | Found by reading the changed stems: more than half the bank asked about one insurer's wording. No gate looks at how much of a bank rests on one private document. |
| 2026-12-08 | nobat, nomc, nosamfunn, nojeger, nodrosje (Norway) | 3 (nobat, nomc, nosamfunn) | nojeger (blind review: the reader wrote no complete answers file, twice; the bank was not judged), nodrosje (research: no source for parts of the service, communication and passenger safety section; all 10 searches used) | Common-sense facts again: the fact gate cut 32 (nobat), 35 (nomc), 26 (nosamfunn) and 23 (nojeger), mostly safe, fair or compliant answers and names that give the meaning away, then one manual's technique or figure with no source named, and maker or installer figures (nobat). In questions, a wrong option also true under a neighbouring rule and stems or facts missing an exception (nobat, nosamfunn, nojeger); in nomc, keys that stood out by form. Options-only 56%, 34% and 64%; blind 0.99, 0.985 and 0.995 on first read, 2, 2 and 1 fix rounds; source check 1, 7 and 4 findings. |
| 2026-12-08 | nodrosje (Norway, second attempt) | 1 | none | The fact gate cut 36 facts, about two thirds of them common sense (public safety advice, the considerate or compliant answer, facts that state their own reason), then rules for the licence holder, police, doctor or county, and one source's figure or classification. In questions, a main rule stated without its legal exception, no source named where practice varies, a stacked exception clause and an option mixing two claims. Options-only 50%, blind 0.98 on first read, 2 fix rounds; source check 1 finding. |
| 2026-12-08 | nojeger (Norway, finished by hand) | 1 | none | Only the blind read was missing. A reader that saved its answers every 20 items finished all 200 (0.975). The fixes also checked the bank against the hunting law in force from 1 July 2026. Two reworded stems failed the re-read and were replaced from approved facts: shortening a stem had dropped the condition its key needed. |
| 2026-12-08 | quality pass on live tests (`quality-pass-tests.js`): ihsile, nbefuneral, ncccorigger for closeness to the real exam; accama, carssteam for the source check they missed | 5 | none | Accurate questions from side documents, which no gate judged. An audit of all 200 in each listed 46, 39 and 31 to replace and 75, 18 and 47 to reword. The source check found 4 and 2 faults in the other two, one of them a wrong key (accama payback timing). Open: rigger voice questions 005 and 006 overlap; funeral restorative art and embalming chemistry stay thin without the paid texts. |
| 2026-12-10 | fltlsae, flcam, cble, huhorgasz, huvadasz (nbrctmc dropped as retired again) | 2 (cble, huhorgasz) | fltlsae, huvadasz (fact gate: one segment 19 of 22 after a top-up whose five facts all failed, most of them cut facts written again), flcam (blind review: FLCAM-BUD-009 still disagreed after 3 fix rounds) | Common-sense facts again (the compliant answer, an obvious ban, the cautious or humane step, a name that gives the meaning away), then the exam's own admin (admission, certificates, appeals, practical pass rules), worked examples of facts on the sheet, one manual's rule of thumb, and duties of another role (hunt organiser, warden, regulator, adjuster). In questions, stems missing a condition, keys or explanations stronger than the source, and an older version of a rule giving a second answer (cble, flcam). Options-only 52% (cble) and 26% (huhorgasz); blind 0.96 and 0.925 on first read, 2 and 1 fix rounds; source check 3 findings each. |
| 2026-12-10 | ascpmla, cosmoinstructor, coa, cpo | 1 (cpo) | ascpmla (blocked: ascp.org returns 403, MLA guideline not on the blob host), cosmoinstructor (fact gate: five segments short after a top-up, 19 top-ups cut), coa (fact gate: history taking one fact short after a top-up) | Common-sense facts and one manual's rule of thumb or preferred technique, named or not (cosmoinstructor: BLM, NHI, Idaho POST), then duties of the employer, school, owner or prescriber, and facts that restate or mirror another. The top-ups repeated the first round's faults. In cpo questions, giveaway shapes: a lone unconditional or safe-sounding key, the most specific option as key, a key combining two options. Options-only 32%, blind 0.945 on first read, 3 fix rounds; source check 4 findings. |
| 2026-12-12 | pl300, pmhnp, texescore, ftcegk, calrbs, careco | 5 (pl300, pmhnp, texescore, ftcegk, calrbs) | careco (fact gate: REP one fact short, 14 of 15, with every other category at its minimum, so no perTest move could fit) | Option shapes, not facts: in 4 of 6 exams the main surface cue was the key as the meeting point of the wrong options, then limit words ("only", "never") on every wrong option or a lone lenient key (calrbs). Fixed with a 2 by 2 grid of two elements and limits split two and two; calrbs needed 4 options-only rounds, ftcegk and texescore 3 and a last re-read. Blind disputes where the source is newer than common teaching (pmhnp clozapine dose, fixed by naming the label and year) or a recalled menu location (pl300). Integrate: 4 of 5 theme colours moved 50 to 60 degrees; pl300 aliases took "data analyst certification" from dataplus. Every role ran on one model, so options-only scores are not on the earlier scale. |
| 2026-12-12 | aucapstone | 1 | none | Option shapes again: a lone conditional key echoing the stem (options-only gave it away), a centroid key sharing parts with two distractors (fixed with the 2 by 2 grid), hedged or soft-modal keys, a vague catch-all key and a terse key among long variants. The source check found a stem claiming an order (first step) the source does not give, a key and an explanation stronger than or misattributed to the source, and a stem naming one source (NSW) with distractors from another (ERAC). Options-only 57% (ceiling 82%), blind 0.93 on first read, 2 fix rounds, last re-read clean; source check 3 findings. Single exam, no deferral, every kind already covered by a rule, so no rule changed. |
| 2026-12-12 | awsmla, databricksde, terraform, issacpt, eparrp, flagger (group 5) | 4 (awsmla, databricksde, terraform, issacpt) | eparrp (fact gate: REG, WRK and REC each one fact short after a top-up; two facts cut for disagreeing with HUD Appendix 2), flagger (fact gate: 101 of 161 facts cut as planner or designer figures, common sense, maker specs and other roles' duties; 63 short) | Source check found figures scoped to one group stated for all (issacpt: ACSM 2009 rest and speed by training level) and a fact the cited page does not state (issacpt fiber capillaries). Options-only 64%, 74%, 78% and 64% on first read; the issacpt cues were lone unqualified or lenient keys ("Any stage" against three "X only"). Blind 200, 198, 200 and 199 of 200 on first read; 1, 3, 1 and 2 fix rounds. issacpt facts.py uses positional ids, so a dropped fact is set to None, not deleted. AWS MLA-C02 is live in English as a beta only. |
| 2026-12-12 | caific, cacsc2, hutruck, nzclass4, auhr, autraffic (group 6) | 2 (caific, auhr) | nzclass4 (duplicate of nzheavy), autraffic (fact gate: WHS 11 of 20, RSK 10 of 15, STN 14 of 17, COM 11 of 17 after the fix), hutruck (fact gate: MOT 3 of 10, FEK 9 of 17, MUN 5 of 17), cacsc2 (fact gate: ETF 11 of 12, INS 11 of 12, RET 9 of 10 after a top-up) | Common-sense and off-level facts again; caific and auhr kept only by moving perTest toward sourced categories. Source check found a wrong key (auhr warning triangles); blind round 2 found another (caific power of attorney: the exception covers one paragraph only). Options-only 68% and 72% with 3 and 4 confirmed cues; blind 0.965 and 0.98 on first read, 3 fix rounds each. Three auhr items still split a fresh reader after round 3 (bus night rests, vacuum timing, air pressure drop); all match the handbook text. |
| 2026-12-12 | clepalg, postal474 (group 7) | 1 (clepalg) | postal474 (no keyed answers: a work-style assessment) | A math exam. The fact gate cut 27, then 6 more: worked cases and facts that follow in one step from another (a conjugate sum, i times i, the sum of binomial coefficients), a theorem stated without a condition it needs (Rational Zero Theorem without lowest terms), and an off-level fact (modulus from precalculus). The source check found a pattern decimal that could be read as repeating and an explanation that used a rule the sources left out. Options-only 51% with 1 confirmed cue; blind 1.0 on first read, 2 fix rounds on one item (NUM-002: reread, then the key looked longest and irregular). |
| 2026-12-12 | az305, ukplab1, imacma1, attheorie, pccn, cfal2 (group 2 of the next 50) | 3 (az305, ukplab1, imacma1) | attheorie (fact gate: TAU 14 of 15 after a top-up), pccn (fact gate: PRO 18 of 24 and one topic 2 of 4; AACN material may need an account), cfal2 (research: sources short) | Fact gate cuts were common sense and one source's preferred method again. Questions: answers that depend on the edition or on which official page you read (RCUK vs AHA atropine, APIM workspaces tiers, Cosmos DB failover timing), and stems too long for the site (PLAB 1 median 21 words). Options-only 39% (az305), 78% (ukplab1), 57% (imacma1) with 6, 1 and 8 confirmed cues fixed; source check 7, 18 and 6 findings; blind 199/200, 199/200 and 200/200 on first read, 3, 3 and 1 fix rounds. Every role ran on one model. |
| 2026-12-12 | group 3: csetms, parapro, gcpace, az500, awsdea, ukecs | 4 (csetms, parapro, gcpace, awsdea) | az500 (retired by Microsoft on 2026-08-31), ukecs (fact gate: GEN 7 of 15, FIR 19 of 22, ELE 13 of 15 after a top-up; most cuts were common sense or duties of the employer, planner or regulator) | Fact gate cut 42 (csetms), 20 (parapro), 28 (gcpace) and 5 (awsdea). Option shapes again: the key as the odd one out by kind, fact versus opinion items, and a key echoing the stem; parapro needed 2 options-only rounds (69% with 15 confirmed cues, then 64% with 5). Blind disputes on a configurable default (awsdea DQDL where clause, settled against the AWS page) and a loose term (homonym). Integrate: broad search cases and a blurb word took searches from cbest, gcppde and a state exam. Options-only 64 to 72%, blind 0.995 to 1.0 on first read, source check 1 to 8 findings. Every role ran on Opus, so options-only scores are not on the earlier scale. |
| 2026-12-12 | ukcpc2, cam1, itmoto, hkiiqe2, usmle1, amccat | 5 (ukcpc2, cam1, hkiiqe2, usmle1, amccat) | itmoto (duplicate check: Italy sets one quiz list for licences A and B, already live as itpatente) | Facts: the fact gate cut 23 (ukcpc2), 40 (cam1), 21 (hkiiqe2), 34 (usmle1) and 11 (amccat), mostly common sense and figures with no source named; ukcpc2 moved one question from Road to Hours to stay above its minimum. Questions: stems missing the rule set or the group a rule covers (ukcpc2 working time and assimilated rules, cam1 residents), a fact that gave only part of a list and so a wrong key (ukcpc2 Highway Code rule 265), and blind readers picking another text's figure where no source was named (4 exams). Options-only 62%, 76%, 65%, 60% and 72%; blind 0.985, 0.96, 0.985, 0.995 and 0.995 on first read, 2 fix rounds each; source check 16, 8, 5, 2 and 5 findings. Every role ran on one model, so options-only scores are not on the earlier scale. |
| 2026-12-13 | faaamg, fdnyf02, arrtbdo, itil5 | 3 (faaamg, fdnyf02, arrtbdo) | itil5 (public syllabus lacks the operational definitions and measures needed to check answers, gaps saved in DEFERRED.md) | A fixed shuffle repeated the answer order across banks. Switched to a fresh shuffle and repeated F-02 with a new reader. Rechecked replaced questions against their source passages. |
| 2026-12-13 | retry of held: careco, eparrp, attheorie, cacsc2 | 2 (attheorie, cacsc2) | careco (fact gate: F194 to F196 still fail), eparrp (fact gate: REG 28 of 29) | Every role ran on one model, so options-only scores are not on the earlier scale. The first runners wrote questions before the top-up fact gate; the gate then ran and cut 4 cacsc2 facts and 4 items were rewritten. Rewrites for cues and blind findings kept making new cues: attheorie took 4 rounds and ends with 2 unconfirmed S tags (1%). Blind 0.95 (attheorie) and 0.995 (cacsc2), every disagreement settled against the law. |
| 2026-12-13 | retry of held: flcam, coa (picked by sales: US job licences sell most) | 2 (flcam, coa) | none | flcam: FLCAM-BUD-009 rewritten to the 61B-22.003(1)(d) wording, options-only and blind rereads clean. coa: fact gate cut a new HIS fact that named the drug class and so gave its own answer; source check found 27 items with explanations or keys stronger than the source (a reason the source never gives, a figure one handout states two ways, a stem missing the lens type), and two items on contested source figures were replaced after two rereads. Blind 197/200 on first read. Every role ran on one model. |
| 2026-12-13 | top 10 of list 2: nbrctmc, fltlsae, pubadjuster, nasmcnc, ardmsabd, huvagyon, itil4cds, nccercore, cosmoinstructor, pangfweng | 5 (nasmcnc, ardmsabd, pangfweng, fltlsae, nccercore) | nbrctmc (retired, NBRC replaces the TMC in January 2027), itil4cds (blocked: every criterion cites the paid book, practice guides need a subscription), huvagyon (fact gate: five segments short, njt.hu acts read only in parts, written pass mark unconfirmed), pubadjuster (needs a new state family, left for its own build), cosmoinstructor (deferred at the fact gate twice before, held for a decision) | Own ID block 71200 to 71600, checked against main and the open codex branches. Fact gate cut common sense and soft-skill facts again (nccercore 7 in round 2, fltlsae 4). Options-only clean or 1 to 4 confirmed cues per exam on first read; blind 200, 199, 199, 200 and 200 of 200 on first read, the two disagreements settled against the source (an item moved to another fact, an item replaced where two owner pages disagree on a default). Source check plus fixes changed 45 items over 3 re-read rounds, last round clean. Two readers wrote no file and were rerun. Surface roles ran on a different model from the usual one because it was not available, so options-only scores are not on the earlier scale. |
| 2026-12-13 | retry of held: ukecs, cfal2 | 2 (ukecs, cfal2) | none | Every role ran on one model, so options-only scores are not on the earlier scale. Options shapes again: the key as the odd one out by kind, the only hedged or procedural option (ukecs ENV-010 took 4 rounds), a guideline stated as a hard limit, and a fact tag pointing at a page that did not hold the fact (cfal2 F200, F202, F203 re-sourced). Integrate: cfal2 stems were too long for the site (median 21 words), so 76 were trimmed and reread blind (76 of 76 agreed); the UK count tests needed a hand bump. Options-only 68% (ukecs) and 64% (cfal2); source check 12 and 5 findings; blind 180/182 then clean after 4 reread rounds (ukecs), 200/200 with 4 fixes (cfal2). |
| 2026-12-13 | publicadjuster (national part, from the top 10) | 1 (publicadjuster) | none | Built from NAIC models, ISO forms, the New York standard fire policy and the NFIP form, blueprint from five state outlines (no national exam exists). Fact gate cut 24 facts, then 5 of the 20 replacements (common sense, restating another fact, an old form edition). Source check 6 findings (an edition, a missing policy condition, a model's exceptions), options-only 64% with 7 confirmed cues, re-read clean; blind 198 of 200 on first read, both disagreements were NFIP figures the source confirms. State versions (FL, TX, CA) are a separate build. |
| 2026-12-15 | accalw (ACCA Corporate and Business Law, from a search request; TOEFL Listening skipped because it needs audio) | 1 (accalw) | none | Own ID block 4284800 from next-id. Fact gate cut 8 facts. Options-only 76% with 0 cues; the options-only reader ran on a different model from the usual one because it was not available here. Source check found 11 items: one key on a section never brought into force, 8 stems missing a condition, 2 explanations claiming more than the source. Blind 200 of 200 on first read; 2 stems reworded from reader notes and reread clean. Scaffolder mascot anchor fixed for the typed BORROWED_SETS map. |
| 2026-12-21 | fortianalyzer, cfer | 0 | fortianalyzer (options-only: 12 confirmed surface cues after 3 rounds, over 3% of items), cfer (bank checks: the topic 'training and competency records' has 2 approved facts, so 4 questions at most where topics.json wants 6 to 10; every other gate passed) | fortianalyzer: the fact gate cut 31 facts, about 20 of them names that give the answer away (a status, function, widget or column name) and the built-in-item pattern written once per feature, then administrator duties in an analyst exam and quotes narrower than the fact; in questions the key echoed the stem's feature word or was the one broad option. cfer: nothing compares a topic's facts with its minimum questions before the bank is written. Research for both is kept. |
| 2026-12-21 | cfer (resume, one training-records fact added) | 0 | cfer (options-only: 8 confirmed surface cues after 3 rounds, over 3% of items) | The fact gate cut 4 of the added training-records facts (common sense, the manager's or vendor's duty, one restating F150); the topic kept 3 facts. In questions the key stood out by shape: the only option naming the manufacturer or deferring to a regulator, the only hedged, moderate, strict or thorough option, a yes or no verdict against unsafe options, a stem word or synonym echoed in the key. Second options-only deferral of the day; see Open changes. |
| 2026-12-21 | cfer (second resume) | 0 | cfer (options-only: 7 surface-cue hits by the first reader after 3 rounds, over 3% of items; 26 confirmed giveaways left with the scouts' cues) | The same option shapes as the first resume, in all seven categories: the key as the only safe, thorough, most complete, most frequent or most inclusive option, the only one deferring to the manufacturer or an authority, the only hedged or two-part one, the odd one out by kind, the meeting point or narrowest corner of permuted options, a yes or no verdict, a stem word or day number echoed, and an everyday-sense purpose or consequence against contrived wrong options. Rewriting options on the same facts did not clear them; see Open changes for a rewrite pass before round 1 of a resume. |
| 2026-12-22 | faaatp, dp700, uscgab, awsans, awsdop, gcpdevops | 2 (faaatp, dp700) | uscgab, awsdop (novice or blind read: no complete answers file, twice; both banks written), gcpdevops (bank checks: case stems 2% where topics.json wants 60%, because the check counts only stems that name a person), awsans (retired: last exam day 2026-12-31, no replacement) | No deferral came from a bank's content. Fact gate cuts, 18 to 28 per exam: names that give the answer away (permission, view, metric, parameter and mode names in dp700 and awsdop), quotes that stop before the fact's last detail (11 cuts in four exams), another party's duty (air traffic control, the operator, the maker, the master), the tier below, and in uscgab nine facts from a Navy manual the Coast Guard exam is not set from. In questions: a stem word echoed in the key, the key as the odd one out by kind or form, the only option using both stem numbers, items plain logic settles, and distractors from another category. faaatp and dp700: options-only 34% and 32%, blind 0.995 and 0.97, 3 fix rounds each, last re-read clean. See Open changes for the reader file, the case-share check and the retired list. |
| 2026-12-22 | faacfii, uscgab, awsdop, dp600, sc401, uscgoiler (uscgab and awsdop resumed at the reads) | 1 (faacfii) | uscgab, awsdop, dp600, uscgoiler (novice or blind re-read: 2 to 4 items still flagged after 3 fix rounds, every other item clean), sc401 (blind agreement 0.895, under the 0.90 floor) | Four of five deferrals were finished banks with a handful of items a novice could still answer; no step replaces such items (Open changes). Fact gate cuts: names and settings that give the answer away again (dp600, sc401, uscgoiler, faacfii), about 22 of 40 uscgoiler cuts and 14 of 25 sc401 cuts common sense, quotes narrower than the fact in all four new exams (13 cuts), the controller's or administrator's duty, Navy-manual figures in a Coast Guard exam again, and in sc401 a retiring feature and a topic outside the outline. In questions: the stem or the term's name giving the key, the key as the only option fitting the stem's actor or product, a 2 by 2 grid where common sense settles one half, a stem word echoed in the key, two-part options needing a reread. faacfii: options-only 54%, blind 0.99, 16 novice giveaways on the first read, 2 fix rounds, subject reader 2 objections settled. |
| 2026-12-22 | uscgab (third run, resumed at the reads) | 1 (uscgab) | none | One exam, so no fault came up in two exams; every question fault was a shape the card already names. Fact top-up: F191 and F192 reached the gate before they were in `facts.py`, were cut, and their ids were reused (Open changes). In questions: the stem or order name restating the key ("Hold" and cannot slip, clockwise and right-laid), the key as the only option naming the stem's action, the largest figure as key, distractors that were opposites of the key or unrelated to the stem; one item could not be fixed by rewording and was replaced from another approved fact. The subject reader found 3 stems missing a deciding condition (International or Inland Rules, distance from land, build date) and one explanation claiming too much. Options-only 46%, blind 0.995 and 6 novice giveaways on the first read, 4 fix rounds, last re-read clean; evidence 200 of 200 verified, difficulty 200 of 200 recorded. |
| 2026-12-22 | uscgoiler, uscgab, dp600, sc401 (three resumed at the reads), onmortgage, nzdg | 1 (uscgoiler) | uscgab (one question not replaced: its topic had no unused approved fact), dp600, sc401 (re-read of the changed items: no reader left an answers file, twice), onmortgage (options-only: 7 surface-cue hits after 3 rounds, 11 confirmed giveaways), nzdg (blocked: the Dangerous Goods Rule is only on nzta.govt.nz, which blocks automated reading) | Three of five deferrals were steps, not content: a re-read that never ran (dp600, sc401) and a replacement with no spare fact in its topic (uscgab); see Open changes. onmortgage: the fact gate cut 40 facts, 22 of them the compliant or sensible answer, then licence and employer admin, private lending outside the level 1 licence and facts restating another; its ethics, disclosure and fraud questions stayed guessable. Question faults in the four resumed banks were shapes the card already names: the stem or a term's name giving the key, the key as the only option with a qualifier, a source or the stem's subject, the most complete or extreme option, filler distractors, stems needing a second read. uscgoiler: options-only 56%, blind 1 and novice 11 giveaways on the first full read, 2 fix rounds, subject reader 4 objections settled, 200 of 200 verified. |
| 2026-12-22 | onmortgage (resumed from its options-only deferral) | 1 (onmortgage) | none | One exam and no deferral, so no fault met the bar for a new rule, and the card already names nearly all of them. The main fault was again the key guessable without the knowledge: everyday-word definitions, the safest or most complete option, the term's plain meaning, the stem paraphrasing the key term, wrong options nobody would pick. Fixed by moving 31 questions, the 11 deferred ones included, to other approved facts and using the rule for the neighbouring case as wrong options. New here, one exam only: a stem whose listed steps gave away the next one. The subject reader raised 7 objections, all settled (a missing condition, a defensible wrong option, an explanation claiming too much, an outdated fact). Options-only 56%, blind 0.97 and 36 novice giveaways on the first full read, 3 fix rounds, last re-read clean; evidence 200 of 200 verified, difficulty 200 of 200 recorded. |
| 2026-12-22 | cfer, careco, huvadasz (three earlier deferrals, retried) | 0 | cfer (5 novice giveaways left after 3 fix rounds, one over the replace limit; 4 are harassment questions), careco (one flagged question, ONRE-REP-017, after 3 fix and 3 replace rounds), huvadasz (blind agreement 0.885, under the 0.90 floor) | Main fault: facts and keys that common sense gives away. The fact gate cut at least 40 facts in careco, 36 of them the compliant, consenting or disclosing answer, and 32 in huvadasz, 17 of them common sense, then the hunt organiser's or an authority's duty, quotes narrower than the fact and figures only one text gives. In cfer questions: the key as the safest or most inclusive option, the stem or the term's name giving the key, wrong options nobody would pick. Two deferrals look like gate steps rather than bad banks: the saved passage confirms the careco key and 22 of the 23 huvadasz keys the reader missed (Open changes). |
| 2026-12-22 | personallines | 0 (passed every gate, wired, then taken out) | personallines (stem length: median 27 words against a limit of 20, found only after wiring) | Main fault: stems too long. `check_bank.py` reported `PASS stem length` because the script never fails on a named bank (Open changes). The fact gate cut 14 facts: 7 quotes that did not carry the whole fact (5 of them a policy's exclusion list item copied without its "we do not cover" lead-in), 4 common sense, 3 where standard texts or states differ. In questions, shapes the card already names: the key as the odd one out, the only sensible or safest option, the everyday sense of the term, the stem handing over the rule or figure; also scenarios with too many figures and steps. The subject reader raised 8 objections, all settled (a missing limit, waiting period or base policy in the stem, a wrong option the source leaves open). Options-only 48%, blind 0.98 and 21 novice giveaways on the first full read, 3 fix rounds, last re-read clean; evidence 200 of 200 verified, difficulty 200 of 200 recorded, all to be redone once the stems are shortened. |
| 2026-12-22 | personallines (resumed from its stem-length deferral) | 1 (personallines) | none | One exam and no deferral, so no fault met the bar for a new rule, and the card already names nearly all of them. Main fault: the key guessable from the shape of the options: the odd one out among near-variants (also in NOT questions), the overlap of the other options' features, the stem restating the rule, common-sense scenarios. Second: cases the learner could not settle on one read, or with a deciding fact left out (who owns which car, too many changes in one stem, an unclear "it", who the named insured is, an unstated family-member exception). Fixed with a neighbouring term or common mistakes as options, a two-rule calculation, or a direct question on another approved fact. The subject reader raised 4 objections, all settled: among them a wrong option defensible under a neighbouring rule (warranty), an explanation wider than the one policy form cited and, new here in one exam only, a figure tied to a form edition the cited source never names. Options-only 46%, blind 0.985 and 7 novice giveaways on the first full read, 4 fix rounds, last re-read clean; evidence 200 of 200 verified, difficulty 200 of 200 recorded. |
