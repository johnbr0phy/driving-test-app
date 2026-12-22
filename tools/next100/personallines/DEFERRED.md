# Personal lines insurance: deferred 2026-12-22

The bank passed every review gate and all 200 sources were verified, but it failed the blocking
stem length check at integration: median 27 words a stem against a limit of 20, with 167 of 200
stems over 20. Every topic is over. The earlier bank and its records are in commit 7bd11b0ad.

What the next run does first: the facts are approved and need no more work. Every question in the
q_*.py files is named here for one fault, its length. Rewrite each stem to state only the fact or
situation and the ask:

- 20 words or fewer wherever the question allows, none over 32, median 18 or less.
- Keep every condition the key depends on (the form, the endorsement, the limit, the deductible).
  Cut names, background, restated rules and second sentences that change nothing.
- A case that cannot fit without losing a condition becomes a direct question on the same
  approved fact, or a simpler case with fewer figures. Do not move the length into the options.
- Do not bring back a giveaway: a shorter stem must not echo the key or hand over the rule.
- Check with python3 -I tools/check_stem_length.py data/personal-lines-insurance-questions.json.
  It must not print LONG. Its exit code is 0 either way, so read the line.
- Never copy or paraphrase a question of the pnc, txpersonal or flpersonal banks.
