---
name: codex-fast-build
description: Build or repair Tigertest v1 practice exams in Codex. Use for fast-build requests, state variants and question bank quality passes. Includes source verification and independent choices-only and keyless reviews.
---

Follow [the Codex build guide](../../../docs/codex-build-tests.md) from the repository root.
Read the project rules and exam-specific notes first. Leave the Claude command, its
workflow and the shared builder unchanged.

For counts and replacements, apply the [priority guide](../../../docs/exam-priorities.md).
Compare expected incremental Premium contribution worldwide, account for existing
buyers and use the evidence score when data is sparse. Replace every deferred slot
from the global ranking and apply the same quality checks to the replacement.

1. Identify new builds versus corrections and the source builder for each bank.
   Save the base bank before a correction. Edit sources and regenerate the bank.
2. Prepare a private review with `python3 -I tools/codex/review_bank.py prepare` as
   documented in the guide. Include all inherited rows. Keep the keys and source
   material away from the anonymous readers.
3. Check choices alone, verify the sources and collect independent keyless answers.
   Resolve every disagreement using the primary references. Repair flawed items at
   source. Rebuild and review changed items again.
4. After the last edit, apply [the evidence protocol](../../../tools/evidence/README.md)
   to every bank, including inherited questions. Collect exact primary passages and
   calculations. Generate a packet and use a fresh independent reader for the verdicts.
   Record the verdicts and verify the whole bank. Replace unsupported items from
   approved facts, rebuild and repeat the affected reviews, or defer the exam.
   Commit the verified evidence file with each passing bank.
   A new bank also needs the [difficulty record](../../../docs/difficulty.md). Reuse the
   finished choices-only answers with `--options` and let the evidence reader write the
   mistakes and defences in the same read. Only the novice read is extra.
5. Require a successful `verify` for every final bank, run the repository checks
   and report the results and remaining limitations in the PR. If a reader or source
   is unavailable, report the gap and leave the review incomplete.
