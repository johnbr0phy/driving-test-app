# New York home inspector: unfinished (stopped Dec 22 2026)

Do not wire or publish. 100 questions, 19 of them adapted from the shared national set.

## Done

- Bank, sources, exam facts, `row.json` and evidence ledger written.
- Five read rounds settled, then a full source review: 100 of 100 verified at that point.
- The difficulty record was refused: 25 correct options-only picks needed a defence. A fresh
  reviewer defended 6 and called 19 giveaways, 15 of them because the right number was a middle
  value in 45 of 52 number questions.
- 24 questions were then rewritten. The right numbers now sit at ranks 14, 12, 14, 12.
- Fresh reads of those 24: beginner read found no giveaway, blind read 22 of 24.
- 49 different questions were flagged across all rounds, the source review and the difficulty review.

## Remaining

1. HINSPNY-STR-003: the blind reader could argue a second answer ("At wall mid-height"). Name the
   source brief in the stem or replace that option, then read it again.
2. Source review of the 24 rewritten questions (their old verdicts are out of date):
   LAW-004, 005, 007, 009, 010, 011, 014; EXT-002, 003, 004; STR-003, 005, 006; INT-004, 005;
   VEN-004, 006; ELE-002, 003, 008; HVC-002, 003, 006; PLB-002.
   The mistakes behind the new wrong options are the writer's own reading and need checking.
3. Difficulty record (`audits/difficulty/nhie-ny-questions.json` does not exist yet).
4. The second full source read, then verify and wire.

The state publishes no question count, weights or pass mark: the 100-question form and its split are ours.

## Before resuming

- The readers' raw packets and answers are private work files and are not in this repo
  (docs/difficulty.md). Without them, the options-only and beginner reads have to be run again for
  the difficulty record.
- Never edit `sources.md` after the source review starts: every review is tied to that file.
- The four-option number check: count at which rank (lowest to highest) the right number sits. A
  bank whose keys sit in the middle far more often than half the time can be guessed.
- `row.json` leaves `idBase` out. Nothing is wired: no row in `lib/stateVariantSpecs.json`.
