# Texas home inspector: unfinished (stopped Dec 22 2026)

Do not wire or publish. 200 questions, 28 of them adapted from the shared national set.

## Done

- Bank, sources, exam facts and `row.json` written.
- The options-only, beginner and blind reads are settled after five rounds. 69 different questions were
  flagged and settled across those rounds.
- Evidence ledger filled, and every quote matched to its source. It holds no review verdicts yet.

## Remaining

1. The independent source review of all 200 questions. It was stopped partway and no verdict was saved.
2. Difficulty record (`audits/difficulty/nhie-tx-questions.json` does not exist yet), with
   independent defences where the check asks for them.
3. The second full source read, then verify and wire.

## Notes

- Right numbers by rank among four-number questions: 14, 39, 34, 18 of 105 (70% in the middle).
- The form is the real one: 175 national and 25 Texas questions.
- The builder was told of a proposed 2026 change to 22 TAC 535.227 and report retention. Check the rule text again before resuming.

## Before resuming

- The readers' raw packets and answers are private work files and are not in this repo
  (docs/difficulty.md). Without them, the options-only and beginner reads have to be run again for
  the difficulty record.
- Never edit `sources.md` after the source review starts: every review is tied to that file.
- The four-option number check: count at which rank (lowest to highest) the right number sits. A
  bank whose keys sit in the middle far more often than half the time can be guessed.
- `row.json` leaves `idBase` out. Nothing is wired: no row in `lib/stateVariantSpecs.json`.
