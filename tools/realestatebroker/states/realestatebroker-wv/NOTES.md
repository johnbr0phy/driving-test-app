# West Virginia real estate broker: unfinished

Stopped on December 22, 2026 to save credits. Do not wire this bank: its sources have not all been reviewed and no difficulty record exists.

## Done

- Bank of 140 questions, 38 of them adapted from the national set, with row.json.
- 4 rounds of options-only, beginner and blind reads. First round: options-only 0.58, blind 0.93. The last round listed nothing.
- The evidence ledger is filled, and every quote and calculation passed the checker.
- The subject reader had just started packet-1.json; none of its 140 reviews is filled.

## Remains

1. The full independent subject read of packet-1.json (tools/evidence/README.md, step 5) and mistakes.json, then any fixes with a re-read.
2. `verify.py record` and `verify`.
3. The difficulty record, filled by script from the answers in `wip/r*/` and from mistakes.json.
4. The second full source read (`state-second-read`).
5. The hand-off checks in tools/statefamily/SEPARATE-MACHINE.md, then delete `wip/` and this file.

`wip/` holds what a new run needs: evidence.json, the review packets, mistakes.json where written, and each round's packets, keys and answers.

## Questions the readers flagged (30)

REBRWV-AGENCY-005, REBRWV-AGENCY-010, REBRWV-AGENCY-045, REBRWV-AGY-004, REBRWV-COM-003, REBRWV-COM-006, REBRWV-COM-007, REBRWV-COM-009, REBRWV-ENV-008, REBRWV-LIC-002, REBRWV-LIC-004, REBRWV-LIC-006, REBRWV-LIC-011, REBRWV-LIC-013, REBRWV-LIC-014, REBRWV-MGT-001, REBRWV-MGT-005, REBRWV-MGT-014, REBRWV-MGT-018, REBRWV-PRA-001, REBRWV-PRA-002, REBRWV-PRA-006, REBRWV-PRACT-043, REBRWV-PRACT-045, REBRWV-PRACT-047, REBRWV-PROP-044, REBRWV-PROP-045, REBRWV-TITLE-016, REBRWV-TITLE-042, REBRWV-VALUE-017

## Exam facts found

Checked 2026-12-22. ENTRY LICENCE: realestate-wv covers salesperson, so use Broker. VENDOR/BULLETIN: Pearson VUE, 'West Virginia Real Estate Commission Candidate Handbook' #094900, February 2026 (footer rev01/2026), https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094900.pdf ; outlines #094905 (04/2025) https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094905.pdf ; vendor page https://www.pearsonvue.com/us/en/wv/realestate.html . FORMAT: National Broker 80 scored + 5 pretest, 150 min; State Broker 60 scored + pretest (handbook table says 5, outline says 5 to 10), 90 min. Total 140 scored, 240 min. PASS: Broker 75 scaled on each part (handbook p. 9; salesperson is 70). Failed part only is retaken; 90-day or two-attempt authorization. Fee printed $59 per part. NATIONAL BROKER OUTLINE (effective April 1, 2025, 80): property characteristics/legal descriptions/use 10; ownership, transfer, recording 8; value and appraisal 10; contracts and agency 15; practice 12; disclosures and environmental 9; financing and settlement 8; math 8. STATE BROKER OUTLINE (own separate broker outline, effective January 1, 2024, 60): I General powers and duties of the Commission 9; II Licensing 14; III Real estate practice (scope and fees, advertising) 11; IV Agency relationships 4; V West Virginia fair housing 4; VI Broker management (trust funds, place of business, brokerage operation, HR management) 18. STATE SHARE: 60 of 140 (43%). LAW: W. Va. Code 30-40 opens at https://code.wvlegislature.gov/30-40/ ; Commission law book with statute and 174 CSR legislative rules, official PDF https://rec.wv.gov/media/46/download?inline (cover July 2025, file made September 8, 2026, includes new 174-1-21 Broker Supervision, in effect June 4, 2026: https://rec.wv.gov/article/174-1-21-new-rule ). CAUTIONS: the law book PDF text layer is garbled, so render pages to images or OCR; apps.sos.wv.gov did not connect from this machine; the old Lawbook%202025.pdf URL in the entry sources is now 404. No 2027 replacement notice found on the vendor or Commission page.

## Notes from the builder

Files written:
- /home/user/driving-test-app/tools/realestatebroker/states/wv.json
- /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-wv/sources.md, plus a row.json copy there, as Kentucky and Oregon have
- /home/user/driving-test-app/docs/realestatebroker-state-sources/wv.md
- /home/user/driving-test-app/data/realestatebroker-wv-questions.json
- /root/tt-work/scratch/realestatebroker/wv/row.json and evidence.json

Source choices to know about:
1. code.wvlegislature.gov prints today's date on its pages and PDFs, so statutes are cited to the enrolled acts on www.wvlegislature.gov (SB 453 of 2002, HB 3203 of 2023, HB 5632 and SB 300 of 2024, SB 747 of 2025). The build script checks that every statute quote also appears in the current Code read 2026-12-22.
2. The Commission's law book PDF has an unreadable text layer. The rules are cited to law.cornell.edu, which other ledgers already use for state regulations. I compared 174 CSR 1 from section 7.3 to 21 with the law book's page images and they match. Series 2 and 4 passages were not compared that way; the late-fee figures match the Commission's fee page.
3. The new supervision rule, 174 CSR 1-21 (effective June 4, 2026), is cited to the Commission's own PDF, https://rec.wv.gov/media/157/download?inline.
4. apps.sos.wv.gov fails TLS verification from this machine and is not cited.
5. The 2026 bills I looked up had not become law: SB 672 is listed as vetoed, and SB 671, HB 5091 and HB 4636 show no final passage. I found no law change dated January 1, 2027.

Set 1 is state law: Commission, licensing and broker management, 41 questions. The row gives eight dashboard steps: 4 sets, 3 short tests and the full exam. The handbook pass mark is a scaled 75 on each part, and practice uses 75 percent.

I did the beginner read myself and rewrote the weak rows. No separate blind or novice reader has seen this bank yet.

## Notes from the last evidence check

Files written: audits/evidence/realestatebroker-wv-questions.json and, in /root/tt-work/scratch/realestatebroker/wv/, evidence.json, packet-1.json and my helper scripts. Neither sources.md needed a change.

I read all 140 items against their quotes and added or widened passages on 10 where part of the explanation or premise was uncited: TITLE-016, COM-002, LIC-005, LIC-006, LIC-012, PRA-002, FHA-001, MGT-001, MGT-004, MGT-012.

Two packet runs gave identical records for the 130 unedited questions, so their documents hashed the same both times.

For the reader:
- MGT-014 says "the 2026 supervision rule". The cited rule text (rec.wv.gov/media/157) supports the answer but does not print its June 4, 2026 effective date. That date appears only on Commission web pages saved in the scratch src folder. I did not cite those pages, to avoid a page whose text changes.
- The Cornell LII pages for 174 CSR show the current rule and the previous quarter's version on one page. I checked that every quote is in the current text. A quarterly update there would change the page hash and need a new review.
- No other evidence ledger in the repo cites www.wvlegislature.gov or rec.wv.gov. They open here, but I could not test them from GitHub.

No web searches were used.
