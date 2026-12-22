# Montana real estate broker: unfinished

Stopped on December 22, 2026 to save credits. Do not wire this bank: its sources have not all been reviewed and no difficulty record exists.

## Done

- Bank of 120 questions, 14 of them adapted from the national set, with row.json.
- 3 rounds of options-only, beginner and blind reads. First round: options-only 0.48, blind 0.93. The last round listed nothing.
- The evidence ledger is filled, and every quote and calculation passed the checker.
- The subject reader had just started packet-1.json; none of its 120 reviews is filled.

## Remains

1. The full independent subject read of packet-1.json (tools/evidence/README.md, step 5) and mistakes.json, then any fixes with a re-read. Check that the mca.legmt.gov and boards.bsd.dli.mt.gov citations open on GitHub.
2. `verify.py record` and `verify`.
3. The difficulty record, filled by script from the answers in `wip/r*/` and from mistakes.json.
4. The second full source read (`state-second-read`).
5. The hand-off checks in tools/statefamily/SEPARATE-MACHINE.md, then delete `wip/` and this file.

`wip/` holds what a new run needs: evidence.json, the review packets, mistakes.json where written, and each round's packets, keys and answers.

## Questions the readers flagged (41)

REBRMT-AGENCY-010, REBRMT-AGENCY-023, REBRMT-AGENCY-030, REBRMT-AGENCY-047, REBRMT-BRK-003, REBRMT-CON-002, REBRMT-CON-004, REBRMT-CON-005, REBRMT-CON-008, REBRMT-CON-020, REBRMT-CON-021, REBRMT-CON-022, REBRMT-CON-024, REBRMT-CON-025, REBRMT-CON-026, REBRMT-ENV-004, REBRMT-ENV-012, REBRMT-ENV-014, REBRMT-ENV-015, REBRMT-ENV-019, REBRMT-ENV-043, REBRMT-FIN-014, REBRMT-FIN-020, REBRMT-LIC-002, REBRMT-PRACT-028, REBRMT-PRACT-032, REBRMT-PRACT-041, REBRMT-PRACT-045, REBRMT-PROP-003, REBRMT-PROP-041, REBRMT-PROP-043, REBRMT-PROP-048, REBRMT-PWR-001, REBRMT-PWR-002, REBRMT-TITLE-001, REBRMT-TITLE-044, REBRMT-TITLE-047, REBRMT-TOP-001, REBRMT-VALUE-003, REBRMT-VALUE-041, REBRMT-VALUE-044

## Exam facts found

Checked 2026-12-22. ENTRY LICENCE: realestate-mt covers salesperson, so use Broker (the supervising broker endorsement has no exam found). VENDOR/BULLETIN: Pearson VUE, 'Montana Board of Realty Regulation Candidate Handbook' #092700, January 2026 (rev01/2026), https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092700.pdf ; outlines #092701 (04/2025) https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092701.pdf ; vendor page (updated 2026-09-09) https://www.pearsonvue.com/us/en/mt/realestate.html . FORMAT: National Broker 80 scored + 5 pretest, 150 min; State Broker 40 scored + 10 pretest (outline says 5 to 10), 90 min. Total 120 scored, 240 min. PASS: 75 scaled on each part, scored separately; only the failed part is retaken. Fee printed $95 per part. NATIONAL BROKER OUTLINE (effective April 1, 2025, 80): 10 property/legal descriptions/use; 8 ownership/transfer/recording; 10 value and appraisal; 15 contracts and agency; 12 practice; 9 disclosures and environmental; 8 financing and settlement; 8 math. STATE BROKER COUNTS (effective January 1, 2025, 40): I Agency's powers 2; II Licensing 2; III Requirements governing activities of licensees 26 (advertising, broker/salesperson relationship, unprofessional conduct, compensation, disclosure, agency duties, documents, monies, listings and buyer brokerage, inducements/ethics); IV Additional topics 4 (E&O, land description, common interest ownership, landlord/tenant, foreclosure and redemption, statute of frauds); V Additional broker topics 6, brokers only (trust accounts, supervision, place of business, recordkeeping, closing statements). STATE SHARE: 40 of 120 (33%). LAW: MCA Title 37 ch. 51 https://mca.legmt.gov/bills/mca/title_0370/chapter_0510/parts_index.html . Board rules ARM 24.210: official PDF as of 2022-09-30 https://boards.bsd.dli.mt.gov/_docs/rre/CH-210-RRE-AS-OF-09-30-2022.pdf , to be read together with later adopted notices listed at https://boards.bsd.dli.mt.gov/realty-regulation/regulations/rule-notices : 24-210-49 https://boards.bsd.dli.mt.gov/_docs/rre/24-210-49adp-arm.pdf (proposal text https://boards.bsd.dli.mt.gov/_docs/rre/24-210-49pro-arm.pdf ), 2025-125.2 https://boards.bsd.dli.mt.gov/_docs/rre/2025-125_2-Rule-Changes-Following-Red-Tape-Relief-Initiative-Review-Implementation-of-House-Bill-615-2023.pdf , 2025-349.2 effective February 21, 2026 https://boards.bsd.dli.mt.gov/_docs/rre/2025-349adp-arm.pdf (proposal text https://boards.bsd.dli.mt.gov/_docs/rre/2025-12-05-2025-349pro-arm.pdf ). CAUTION: 2025-349.2 repealed 24.210.426 (trust accounts) and 24.210.601 and adopted 24.210.427 trust accounts, 24.210.607 salesperson supervision, 24.210.612 substantial equivalency; do not write trust or supervision items from the 2022 PDF alone. https://rules.mt.gov is a script-only site whose text did not load with a plain fetch. No 2027 replacement notice found.

## Notes from the builder

Format, fee and pass mark were confirmed in handbook #092700 (rev. January 2026) and outline #092701 (04/2025).

Rules:
- The proposal text for Notice 2025-125 (record retention and advertising) is not linked on the Board's notices page. I found it at https://boards.bsd.dli.mt.gov/_docs/rea/2025-125pro-arm.pdf.
- Questions on trust accounts, ending supervision, advertising and records use the rules adopted in 2025 and 2026, not the 2022 PDF. Each cites the proposal text plus its adoption notice.
- Supervision levels, broker experience points and unprofessional conduct still rest on the 2022 ARM PDF, because no later notice changed the paragraphs used.

For the readers and whoever wires it:
- Every reused national question has a Montana override. Most have reworded stems or options, and all have new explanations, because several originals named the California department.
- General real estate facts are cited to the California reference book PDFs, as in the other states. No question, option or explanation names another state.
- The bank's median stem is 18 words, exactly at the limit, and no stem is over 27 words.
- Quotes were checked only from this machine, not from GitHub.
- No independent blind or novice read has been run; I reread every row as a beginner and rewrote the ones I could guess.

row.json has 4 sets, 3 short tests and the full exam (8 steps). Set 1 holds all 40 Montana questions. idBase is left out. A copy of row.json is also in tools/realestatebroker/states/realestatebroker-mt/.

Files:
- /home/user/driving-test-app/tools/realestatebroker/states/mt.json
- /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-mt/sources.md
- /home/user/driving-test-app/docs/realestatebroker-state-sources/mt.md
- /home/user/driving-test-app/data/realestatebroker-mt-questions.json
- /root/tt-work/scratch/realestatebroker/mt/row.json
- /root/tt-work/scratch/realestatebroker/mt/evidence.json

## Notes from the last evidence check

- Main risk: many citations are to mca.legmt.gov. Plain curl gets a bot-check script there, though the verifier's own fetch loads every page. I could not test from GitHub, and no earlier ledger in the repo cites this site or boards.bsd.dli.mt.gov, so confirm both open in the PR check.
- Added citations: about 20 for conditions or explanation claims that had no quote, on PROP-041, TITLE-042, TITLE-045, VALUE-042, PRACT-032, ENV-012, ENV-019, FIN-041, FIN-043, FIN-045, FIN-046, PWR-001, TOP-001, TOP-004, CON-013, CON-023, LIC-002, AGENCY-021 and BRK-006. I also replaced the MATH-041 quote with a direct one.
- Sources: MCA 71-1-301 and 70-26-102 were added to /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-mt/sources.md. The Reference Book chapters now carry their full publisher name there and in the ledger. These sources.md edits were made directly, so rerunning the scratch docs.py may overwrite them. The shared tools/realestatebroker/sources.md is unchanged.
- For the reader to weigh: LIC-002, CON-007, CON-009, CON-010, CON-022 and CON-026 cite the Board's September 30, 2022 rule text. The 2025 and 2026 adoption notices I read do not list 24.210.606, 611 or 641 as changed. The source list says a September 2024 notice moved paragraph letters in 641, so those locators avoid the letters, except CON-009, which cites the old letter (p).
- For the reader to weigh: AGENCY-021 supports commingling directly, but its source only says conversion depends on the facts.
- The bank file was not edited. No web searches were used.
