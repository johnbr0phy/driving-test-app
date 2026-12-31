---
name: codex-fast-build
description: Build or repair Tigertest v1 practice exams in Codex. Use for fast-build requests, state variants, translations and question bank quality passes. Includes source verification and independent choices-only and keyless reviews.
---

Follow [the Codex build guide](../../../docs/codex-build-tests.md) from the repository root.
Read the project rules and exam-specific notes first. Leave the Claude command, its
workflow and the shared builder unchanged.

For any added, repaired or restored practice language, follow the [full translation workflow](../../../docs/claude/v1-engine.md#full-translations) before independent review. Run the preflight once the actual target-language loader is supported. Reuse proven display text, group repeats, and fix material defects rather than rewriting sound translations. The final bilingual review and content-hash gate still apply.

For counts and replacements, apply the [priority guide](../../../docs/exam-priorities.md).
Compare expected incremental Premium contribution worldwide, account for existing
buyers and use the evidence score when data is sparse. Replace every deferred slot
from the global ranking and apply the same quality checks to the replacement.

1. Identify new builds versus corrections and the source builder for each bank.
   Plan at least 200 distinct questions per new bank, including each state version.
   Keep individual forms short. Defer a pick if the sources cannot support 200.
   Save the base bank before a correction. Edit sources and regenerate the bank.
2. Prepare a private review with `python3 -I tools/codex/review_bank.py prepare` as
   documented in the guide. Include all inherited rows. Keep the keys and source
   material away from the anonymous readers.
3. Check choices alone, verify the sources and collect independent keyless answers.
   Resolve every disagreement using the primary references. Repair flawed items at
   source. Rebuild and review changed items again.
4. For a new standalone v1 bank, use the original review. Have an independent
   reader check each question against its fact and flag beginner shortcuts. Group
   findings into one repair pass and use `--previous` for changed items only.
   Finish with `verify <bank> <run> --new <id>`. Commit the generated summary under
   `audits/build/`. This is the default for these builds.
   For corrections, state copies, translations and banks with detailed records, use
   the [full protocol](../../../tools/evidence/README.md) and plain `verify`. Follow
   the [difficulty guide](../../../docs/difficulty.md) for new questions on that path.
5. Require a successful `verify` for every final bank, run the repository checks
   and report the results and remaining limitations in the PR. If a reader or source
   is unavailable, report the gap and leave the review incomplete.
