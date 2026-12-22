# North Carolina home inspector: unfinished (stopped Dec 22 2026)

Do not wire or publish. 200 questions, 27 of them adapted from the shared national set.

## Done

- Bank, sources, exam facts and `row.json` written.
- The options-only, beginner and blind reads are settled after four rounds. 67 different questions were
  flagged and settled across those rounds.
- Evidence ledger filled, and every quote matched to its source. It holds no review verdicts yet.

## Remaining

1. The independent source review of all 200 questions. It was stopped partway and no verdict was saved.
2. Difficulty record (`audits/difficulty/nhie-nc-questions.json` does not exist yet), with
   independent defences where the check asks for them.
3. The second full source read, then verify and wire.

## Notes

- Right numbers by rank among four-number questions: 22, 34, 35, 17 of 108 (64% in the middle).
- The Board publishes 200 questions and a 70% pass mark but no count per block: the split is ours.
- HINSPNC-BLD-014 was questioned again in the last round and kept because its source confirms the key.

## Before resuming

- The readers' raw packets and answers are private work files and are not in this repo
  (docs/difficulty.md). Without them, the options-only and beginner reads have to be run again for
  the difficulty record.
- Never edit `sources.md` after the source review starts: every review is tied to that file.
- The four-option number check: count at which rank (lowest to highest) the right number sits. A
  bank whose keys sit in the middle far more often than half the time can be guessed.
- `row.json` leaves `idBase` out. Nothing is wired: no row in `lib/stateVariantSpecs.json`.
