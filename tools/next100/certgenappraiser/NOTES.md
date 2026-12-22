# Certified General Appraiser: where this build stands

Unfinished, stopped on 2026-12-22 because builds were paused, not because of a fault. Not wired, no evidence record, no difficulty record. Do not integrate.

The built bank is not committed. `python3 -I tools/fastbuild/build_bank.py tools/next100/certgenappraiser` makes it again from the question files.

## Done

- Research on the AQB Certified General outline effective April 1, 2026, and a fact sheet that passed the fact gate after cuts.
- 200 questions written. `check_bank.py --require-facts` prints ALL PASS.
- Round 1 options-only and novice reads. The options-only gate failed: 16 confirmed surface cues, over the 3% limit (102 of 200 right by options alone, which is within the ceiling).

## Remains

1. Fix the round 1 findings below. The fix was stopped before it changed any file, so every one is still open.
2. Options-only gate again, the blind read of all 200, then fixes and re-reads until clean.
3. The subject read of all 200, the evidence and difficulty records, strict verification, and wiring.

To carry on, run the workflow with this id in `ids`, `resume` and `factsReady`. It looks for a `DEFERRED.md`, so point it to this file.

## Round 1 findings, all open

- Options give the key away: CGAPP-EMG-001, CGAPP-EMG-003, CGAPP-EMG-004, CGAPP-INC-039, CGAPP-MKT-024, CGAPP-PRP-011, CGAPP-REC-003, CGAPP-REC-004, CGAPP-SAL-017, CGAPP-SAL-023, CGAPP-USP-012, CGAPP-USP-015, CGAPP-USP-016, CGAPP-USP-020, CGAPP-USP-030, CGAPP-USP-031
- A beginner can answer it, or it reads two ways: CGAPP-INC-014, CGAPP-REC-001, CGAPP-EMG-002, CGAPP-SAL-002, CGAPP-MKT-012, CGAPP-SAL-015, CGAPP-SAL-013, CGAPP-CST-010, CGAPP-MKT-031, CGAPP-MKT-007, CGAPP-USP-012, CGAPP-SAL-017, CGAPP-PRP-020, CGAPP-MKT-018, CGAPP-MKT-029, CGAPP-MKT-013, CGAPP-USP-015, CGAPP-MKT-020, CGAPP-MKT-017, CGAPP-SAL-023, CGAPP-REC-002, CGAPP-LND-008, CGAPP-SAL-003, CGAPP-CST-008, CGAPP-REC-003, CGAPP-SAL-016, CGAPP-EMG-004, CGAPP-INC-039, CGAPP-LND-004, CGAPP-USP-030, CGAPP-INC-020, CGAPP-INC-012, CGAPP-INC-038, CGAPP-USP-020, CGAPP-LND-006, CGAPP-SAL-022, CGAPP-CST-017, CGAPP-USP-011, CGAPP-USP-028, CGAPP-EMG-001, CGAPP-SAL-019, CGAPP-USP-016, CGAPP-PRP-018, CGAPP-USP-032, CGAPP-MKT-010, CGAPP-INC-022, CGAPP-SAL-011, CGAPP-MKT-024, CGAPP-USP-036, CGAPP-INC-021, CGAPP-MKT-036, CGAPP-REC-004, CGAPP-USP-021, CGAPP-EMG-003, CGAPP-MKT-008
- Flagged as flawed or with two defensible answers: CGAPP-SAL-002

## Watch

- The AQB criteria change on July 1, 2027. Check the outline again before then.
- The USPAP 2024 text comes from a copy in a Nebraska Legislature public document, the source the live appraiser exam uses.

## Backlog entry

Not committed to `tools/queue/backlog.json`. Add this first; the duplicate check and the builder read it.

```json
{
  "id": "certgenappraiser",
  "name": "Certified General Real Property Appraiser exam",
  "owner": "The Appraisal Foundation (Appraiser Qualifications Board)",
  "region": "US",
  "engine": "v1",
  "siblings": [
    "appraiser"
  ],
  "sells": 1.0,
  "search": [
    "certified general appraiser",
    "certified general appraiser exam"
  ],
  "notDuplicate": "The live appraiser test is the Licensed Residential exam. The Certified General exam is a separate National Uniform Examination with its own AQB outline, covering commercial and income property at a higher level.",
  "note": "Build to the current AQB Certified General content outline (110 scored of 125, six hours), not the residential one: weight income capitalization, yield and discounted cash flow, highest and best use, statistics and commercial property as the outline does. Do not reuse or paraphrase questions of data/appraiser-questions.json. USPAP is copyrighted: test its rules from public official sources only, in our own words. Never copy a released or sample appraiser question."
}
```
