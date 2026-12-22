# ISTQB CT-AI v2.0 (istqbai): unfinished, stopped 2026-12-22

Stopped on John's change of plan (credits). It failed no gate for good; it is not ready to wire.

## Done
- Research: ISTQB CT-AI v2.0 syllabus and the ISTQB Exam Structure Tables (sources.md, spec.json, topics.json).
- Fact sheet: 175 facts, through the fact gate. check_facts passes.
- Sample of 46 questions: passed the options-only read (3 of 46 gave the key away, limit 15%).
- All 200 questions written in q_*.py. check_bank --require-facts prints ALL PASS.
- Round 1 options-only and novice reads: FAIL: surface-cue hits 16 > 3% of items. 26 confirmed form giveaways and 55 novice giveaways, 64 different questions, with reasons in round-1-findings.json. None of them is fixed yet.

## Remaining
1. Fix the questions in round-1-findings.json, then repeat the options-only and novice reads on the whole bank.
2. Blind read of the whole bank and its fix rounds. No blind reader has seen any question.
3. Evidence: collector, independent subject reader, strict verification, difficulty record.
4. Wiring by the coordinating session.

The built bank is not committed, because it is unreviewed: `python3 -I tools/fastbuild/build_bank.py tools/next100/istqbai` writes data/istqb-ct-ai-questions.json again.
To resume with the fast-build-tests workflow, copy this file to DEFERRED.md (the name its prompts read) and pass istqbai in ids, resume and factsReady.

## Watch in the blind read
- The key may still stand out by form or common sense: QUA-013, QUA-014, TST-012, TST-029, TST-035, INP-017, INT-028, MOD-018.
- Two questions on one topic could hint at each other: TST-013 and TST-014 (self-learning systems), TST-020 and TST-021 (earlier turns and the context window), TST-018 and TST-019 (the oracle problem).
- The weak sample items you listed (F037, F039, F103, F108, F162, F150) are unchanged. The wrong part names in MOD-002 are still not on the fact sheet.

## Giveaway shapes found in the sample
(1) Names that picture the answer: fuzzy logic for uncertainty (F008), benchmark suites for comparison (F100), Datasheets for Datasets (F160), duplicate and range constraints, functional adaptability under functional suitability (F031), context window for earlier turns (F098), "between fully locked and fully adaptive" (F087). Ask the exception, limit, order or neighbouring case instead.
(2) A fact with two halves (order, speed and clock, control and expertise, safety and security): use a 2 by 2 grid. Do not let the key be the option sharing the most words with the others.
(3) Technique lists as options (F096, F121, F205): the key becomes the meeting point. Ask about one technique.
(4) The key is the end of a scale: F167 (the highest accuracy has the narrowest margin of error) and F066/F067 variants.
(5) "Why" or "what happens if" stems with a common-sense purpose: F092, F128, F130, F178, F197.
(6) The key is the odd one out by kind or word form: one statistical test among metrics, one adjective among nouns, training iterations among structural settings (F050/F051), RL agent among static systems (F090).
(7) The key is the only thorough or two-part option (fresh round of testing; after quality checks, before deployment). Give at least two options the same form.
(8) "Only" limits on the wrong options alone: F102, F113, F179, F210.
(9) A sensible first step as the key: F106, F126, F139.
(10) Smoke, shadow, canary and back-to-back are guessable to any CTFL holder when the stem describes the name. Use the paired risk or the timing.

Weakest sample items to watch in the blind read: F037 (safety standards), F039 (LIME), F103 (red team timing), F108 (safety or security), F162 (documentation part; the wrong part names are not on the fact sheet), F150 (high loss).
