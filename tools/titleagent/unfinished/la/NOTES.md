# Louisiana title insurance agent: unfinished

Stopped on December 22, 2026, to save credits. **Do not wire this bank.** It has not had its source read.

Exam: PSI Series 111, 50 questions, 60 minutes, 70% to pass (`exam-facts.md`). Bank: 50 questions, set 1 on Louisiana law.

## Done

- First draft failed the blind read at 0.84 (limit 0.85). It was repaired against its sources, and the whole bank was read again by fresh readers.
- Second run, round 1: blind 0.94, options-only 0.60. Rounds 2 and 3 reread the changed questions. Round 3 ended with nothing flagged.
- Every question has citations in `evidence.json`. The builder found every quote on its live page.
- `row.json` is ready for `lib/stateVariantSpecs.json`, without an `idBase`.

## Remaining

1. Move the files back: `bank.json` to `data/title-agent-la-questions.json`, `ledger.json` to `audits/evidence/title-agent-la-questions.json`, `la.json` to `tools/titleagent/states/la.json`, `sources.md` and `row.json` to `tools/titleagent/states/titleagent-la/`, `exam-facts.md` to `docs/titleagent-state-sources/la.md`.
2. Finish the evidence ledger. The step that fills it from `evidence.json` was stopped before it reported, so run `verify.py packet` again (`tools/evidence/README.md`, steps 1 to 4).
3. Independent source read of all 50 questions, then fix and reread what it objects to.
4. Evidence and difficulty records. The readers' answers are in `reads/`: use the latest round that read each question.
5. Second full source read (`state-second-read` workflow). It found faults in every other state of this family.

## Check in the source read

`TIALA-GEN-003` was flagged as guessable in round 1 and left as it was, because the shortcut leads to a wrong option.
