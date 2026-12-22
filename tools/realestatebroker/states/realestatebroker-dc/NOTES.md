# District of Columbia real estate broker: unfinished

Stopped on December 22, 2026 to save credits. Do not wire this bank: its sources have not all been reviewed and no difficulty record exists.

## Done

- Bank of 115 questions, 18 of them adapted from the national set, with row.json.
- 4 rounds of options-only, beginner and blind reads. First round: options-only 0.30, blind 0.95. The last round listed nothing.
- The evidence ledger is filled, and every quote and calculation passed the checker.
- The subject reader had just started packet-1.json; none of its 115 reviews is filled.

## Remains

1. The full independent subject read of packet-1.json (tools/evidence/README.md, step 5) and mistakes.json, then any fixes with a re-read.
2. `verify.py record` and `verify`.
3. The difficulty record, filled by script from the answers in `wip/r*/` and from mistakes.json.
4. The second full source read (`state-second-read`).
5. The hand-off checks in tools/statefamily/SEPARATE-MACHINE.md, then delete `wip/` and this file.

`wip/` holds what a new run needs: evidence.json, the review packets, mistakes.json where written, and each round's packets, keys and answers.

## Questions the readers flagged (47)

REBRDC-AGENCY-008, REBRDC-AGENCY-010, REBRDC-AGENCY-016, REBRDC-AGENCY-018, REBRDC-AGENCY-024, REBRDC-AGENCY-043, REBRDC-AGENCY-044, REBRDC-AGENCY-045, REBRDC-AGENCY-050, REBRDC-AGENCY-052, REBRDC-AGENCY-053, REBRDC-AGENCY-055, REBRDC-AGY-001, REBRDC-AGY-003, REBRDC-AGY-004, REBRDC-BRK-001, REBRDC-BRK-003, REBRDC-BRK-005, REBRDC-COM-003, REBRDC-CON-003, REBRDC-CON-005, REBRDC-CON-007, REBRDC-CON-008, REBRDC-CON-009, REBRDC-CON-010, REBRDC-FIN-002, REBRDC-FIN-014, REBRDC-FIN-041, REBRDC-LIC-001, REBRDC-LIC-003, REBRDC-LIC-004, REBRDC-MATH-041, REBRDC-PRACT-023, REBRDC-PRACT-043, REBRDC-PRACT-048, REBRDC-PRO-004, REBRDC-PRO-007, REBRDC-PRO-009, REBRDC-PROP-020, REBRDC-PROP-024, REBRDC-PROP-045, REBRDC-TITLE-001, REBRDC-TITLE-016, REBRDC-TITLE-041, REBRDC-TITLE-045, REBRDC-TITLE-047, REBRDC-VALUE-020

## Exam facts found

Checked 2026-12-22. ENTRY LICENCE: realestate-dc covers salesperson, so use Broker (the same exam serves independent brokers). VENDOR/BULLETIN: PSI Services LLC, 'Real Estate License Examination Candidate Information Bulletin' (District of Columbia), updated 6/3/2026, https://test-takers.psiexams.com/api/content/bulletin/5587 . FORMAT: Broker General 75 items (80 points), 120 min; Broker State 40 items (40 points), 90 min; combined 115 items (120 points), 210 min; up to 10 non-scored items with added time. National broker items may be worth up to 2 points. PASS: 75% correct; the failed portion must be passed within six months of the first. Fee printed $79. NATIONAL BROKER OUTLINE: property ownership 10%; land use controls 5; valuation 8; financing 9; contracts 19; agency 13; property disclosures 7; property management 5; transfer of title 6; practice 12; calculations 6. STATE BROKER OUTLINE (40): I Duties and powers of the Commission 5 (12.5%; includes Guaranty and Education Fund); II Licensing requirements 6 (15%; eligibility and types of licenses are broker only); III Statutory requirements governing licensees 24 (60%: advertising/technology, broker/salesperson relationship, commissions, disclosure, documents, monies, fair housing/ADA, tenant's right to purchase, agency, property disclosures, environmental issues); IV Responsibilities specific to brokerage practice 5 (12.5%, broker only: corporations, place of business, supervision). STATE SHARE: 40 of 115 items (35%). REQUIREMENTS: 135-hour broker course, two years as a licensed salesperson, both portions (https://dlcp.dc.gov/realestatecommission ). LAW: D.C. Code 47-2853 series, e.g. https://code.dccouncil.gov/us/dc/council/code/sections/47-2853.182 ; rules 17 DCMR chapter 26 https://dcregs.dc.gov/Common/DCMR/RuleList.aspx?ChapterNum=17-26 and chapter 27 https://www.dcregs.dc.gov/Common/DCMR/RuleList.aspx?ChapterNum=17-27 . Rule texts are Word downloads through each section's 'View text' button (an ASP.NET postback); 17-2601 Licensure of Real Estate Brokers downloaded without a login. No 2027 replacement notice found.

## Notes from the builder

Files written:
- /home/user/driving-test-app/tools/realestatebroker/states/dc.json
- /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-dc/sources.md
- /home/user/driving-test-app/docs/realestatebroker-state-sources/dc.md
- /home/user/driving-test-app/data/realestatebroker-dc-questions.json
- /root/tt-work/scratch/realestatebroker/dc/row.json
- /root/tt-work/scratch/realestatebroker/dc/evidence.json

For the reviewer:
- 17 DCMR chapters 26 and 27 are served only as Word downloads, which the source check cannot open, and I found no PDF or HTML copy that could be cited. No question rests on them. Supervision factors, online advertising disclosures, continuing education hours and the 135-hour course are therefore not asked. The District questions cite the D.C. Code on code.dccouncil.gov, whose section pages print no reading date.
- The code gives two maximum fines ($5,000 in 47-2853.17 and $2,500 in 47-2853.197), so no question asks for a maximum fine.
- The two tenant purchase questions (PRO-003, PRO-004) use the sections as amended by D.C. Law 26-80 and read live. I found no January 1, 2027 change on any cited D.C. Code page.
- The task said the same exam serves independent brokers. I could not find that in the bulletin, so dc.md leaves it out.
- General counts are the bulletin percentages scaled to 75. Three areas tied at half a question, and the spare one went to property ownership.
- I did the beginner reread myself and rewrote or replaced the guessable items. No independent blind review, difficulty record or evidence ledger has been made yet.
- Some reused questions read close to the same national question in other broker states, and a few new ones are close to other broker state banks (FIN-014 matches the Rhode Island draft word for word). Two that paraphrased salesperson-bank questions were replaced.

## Notes from the last evidence check

I started from the scratch evidence.json, then added a citation to 12 questions whose explanation or premise went beyond the existing quotes: FIN-002 (also dropped one weak fragment quote), BRK-003, BRK-004, CON-001, CON-004, CON-008, CON-009, COM-001, PRO-008, LIC-001, AGENCY-045 and PRACT-048. I also corrected the locators for D.C. Code 47-2853.197. The same edits are in the scratch evidence.json. No question text changed, and neither sources.md needed an edit because every cited URL was already listed. No web searches were used. There are no citations to fda, cdc, osha or hhs. For the independent reader: general-principle questions cite the California DRE reference book chapters, as the other states' ledgers do, and FIN-019 cites a CFPB web page that shows only a fixed "last reviewed" date of Apr 3, 2024. Opening from GitHub was not tested. Nothing was committed.
