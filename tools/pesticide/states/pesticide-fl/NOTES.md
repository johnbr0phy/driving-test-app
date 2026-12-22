# Florida pesticide applicator: unfinished, do not wire

Stopped on 2026-12-22 before its last reviews. The bank has 100 questions and the four style checks passed after the last edit.

## Done

- Bank, evidence ledger, source lists and `row.json` are written.
- First build review: five read rounds and two source reads. All 100 questions were verified at that point.
- An independent reviewer settled 27 difficulty questions: 23 defended, 4 sent for a rewrite (LIC-006, LAW-003, FRM-002, FRM-009).
- Second full source read: it objected to LAW-002, MGT-002, STO-002 and FRM-002.
- All seven questions above are corrected in the bank. LIC-006 was rewritten twice.

## Remaining

1. Seven questions have no review of their final evidence and text, so `verify.py verify` reports 93 of 100: LIC-006, LAW-002, LAW-003, MGT-002, FRM-002, FRM-009, STO-002. The three packet reads of the second round are in `unfinished/second/r2/`. They are not scored, and the independent source read is missing.
2. PESTFL-LBL-004 still gives a flat 48 hours for Category I and does not leave out fumigants. The other five states had the same fault and it was corrected there (40 CFR 156.208(c)(2)(i), (d) and (e)(1)). Fix it and read it again.
3. `audits/difficulty/pesticide-applicator-fl-questions.json` does not exist yet. Build it from the readers' answers in `unfinished/r1` to `r5` and `unfinished/second/`, with the mistakes and defences in `unfinished/mistakes.json`. The defences of the four rewritten questions were removed on purpose: they need new ones from the independent reader.
4. Record, verify and delete `unfinished/` and this file, then wire the state.

`key.json` in each folder maps the random tokens to question ids.
