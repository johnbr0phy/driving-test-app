# Kentucky state version: review record (2026-12-12)

All reviews are model reviews; no human expert review is claimed.

## Build
- Research and the 50 Kentucky items were written from the PSI Kentucky candidate information bulletin (updated 10/1/2023), the KREC sales associate licensing steps, KRS Chapter 324 and 201 KAR 11:121, all read on 2026-12-12 (see ky.md).
- 80 national items picked at PSI's general-portion weights (same picks as Maryland, with RE-PRAC-022 in place of RE-PRAC-021). RE-CON-022 and RE-PRAC-009 conflict with Kentucky law and were not used.
- Three national explanations overridden for Kentucky law (RE-PRAC-002, RE-PRAC-005, RE-PRAC-022); questions, options and keys unchanged.

## Checks (all on data/real-estate-ky-questions.json)
- validate_bank.py: PASS (130 rows; letters A 36, B 31, C 34, D 29; key longest 21%; key over 1.2x 15%).
- check_option_reuse.py --list: OK (no shared option sets; echo gain -2.6 marks per 50; no echo-keyed ids).
- check_answer_patterns.py: no answer patterns (an early "broker" tell was fixed by rewording keys and adding the word to wrong options).
- check_stem_length.py: median 15 words; 0% of options start with The/A/An.
- check_length_rank.py: ranks 25/30/26/19%, OK.
- check_plain_language.py (warning only): grade 7.7, filler 0.40 per 100 words.

## Source reread
Every Kentucky item was reread against its cited section, asking whether a well-prepared candidate could defend a different option. Changes made in that pass:
- REKY-KYAGY-005: stem reworded so the key does not echo "licensee".
- REKY-KYCOM-004: no "revoked" distractor, since KRS 324.420(3) allows permanent revocation as well as suspension.
- REKY-KYAGY-007: every option is a single-family sale through a licensee, so the KRS 324.360(1) scope cannot make a second option defensible.
- REKY-KYLIC-002: no builder's-employee option, since KRS 324.030 exempts an owner's regular employees.
- RE-CON-040 keeps its national explanation: the Kentucky Guide to Agency Relationships applies to prospective clients, and the open-house visitor is a customer.

## Doubts
- KRS 324.085 was read in its version effective 7/15/2026 (12 hours per two-year period, 6 in the first year). REKY-KYLIC-006 and -007 depend on it; the 12-hour total is the same under the earlier yearly rule.
- KRS 324.360 sets the seller disclosure scope as single-family dwellings; 201 KAR 11:121 Section 4 extends the licensee's duty to duplexes through fourplexes, condominiums and townhouses. No item turns on the difference.
- Statutes and the regulation were read through a page-summarizing fetch tool, not saved as files; quotes of key numbers were requested and checked.

## Not yet done
Blind key review and options-only review (tools/options_only.py) by a separate reviewer.
- Blind key review (2026-12-12, separate reviewer without the key, checked against the official text): 50 of 50 Kentucky items matched the key; 2 medium-confidence picks (KYPM-002, KYPM-003 rest partly on KRS 383.580 from knowledge).
- Options-only review (2026-12-12): 97 of 130 (75%, ceiling 82%). 1 surface-cue hit, on national RE-CON-034 (live item, left as is). PASS.
- State answer letters reshuffled after review so keys no longer run A, B, C, D in file order.
