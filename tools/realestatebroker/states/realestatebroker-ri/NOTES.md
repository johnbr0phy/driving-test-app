# Rhode Island real estate broker: unfinished

Stopped on December 22, 2026 to save credits. Do not wire this bank: its sources have not all been reviewed and no difficulty record exists.

## Done

- Bank of 140 questions, 17 of them adapted from the national set, with row.json.
- 3 rounds of options-only, beginner and blind reads. First round: options-only 0.44, blind 0.91. The last round listed nothing.
- The evidence ledger is filled, and every quote and calculation passed the checker.
- The subject reader reviewed all 140 questions in packet-1.json and objected to one, REBRRI-TOP-009. Its stem was corrected and passed the beginner, options-only and blind reads. mistakes.json is written.

## Remains

1. A new packet, then a fresh subject read of REBRRI-TOP-009 only: the other 139 reviews can be carried over by script where the revision is the same.
2. `verify.py record` and `verify`.
3. The difficulty record, filled by script from the answers in `wip/r*/` and from mistakes.json.
4. The second full source read (`state-second-read`).
5. The hand-off checks in tools/statefamily/SEPARATE-MACHINE.md, then delete `wip/` and this file.

`wip/` holds what a new run needs: evidence.json, the review packets, mistakes.json where written, and each round's packets, keys and answers.

## Questions the readers flagged (43)

REBRRI-ACT-001, REBRRI-ACT-005, REBRRI-ACT-012, REBRRI-ACT-013, REBRRI-ACT-015, REBRRI-ACT-019, REBRRI-ACT-020, REBRRI-ACT-021, REBRRI-ACT-022, REBRRI-AGENCY-010, REBRRI-AGENCY-043, REBRRI-AGENCY-047, REBRRI-AGENCY-049, REBRRI-BRK-005, REBRRI-BRK-006, REBRRI-BRK-012, REBRRI-DUT-001, REBRRI-ENV-006, REBRRI-ENV-012, REBRRI-ENV-014, REBRRI-ENV-042, REBRRI-FIN-002, REBRRI-FIN-014, REBRRI-LIC-003, REBRRI-LIC-004, REBRRI-LIC-006, REBRRI-MATH-042, REBRRI-MATH-043, REBRRI-MATH-044, REBRRI-MATH-046, REBRRI-PRACT-012, REBRRI-PRACT-021, REBRRI-PRACT-043, REBRRI-PRACT-044, REBRRI-PRACT-049, REBRRI-PROP-003, REBRRI-PROP-043, REBRRI-PROP-047, REBRRI-TOP-012, REBRRI-VALUE-006, REBRRI-VALUE-021, REBRRI-VALUE-041, REBRRI-VALUE-044

## Exam facts found

Checked 2026-12-22. ENTRY LICENCE: realestate-ri covers salesperson, so use Broker. VENDOR/BULLETIN: Pearson VUE, 'Rhode Island Real Estate Candidate Handbook' #094000, January 2026, https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094000.pdf ; outlines #094001 (10/2025) https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094001.pdf ; vendor page https://www.pearsonvue.com/us/en/ri/realestate.html . FORMAT: RI Broker National 80 scored + 5 pretest, 2.5 hours; RI Broker State + 10 pretest, 1.5 hours. CONFLICT: the handbook's Available Exams table prints 50 state questions for brokers, while the outline (in both the handbook and #094001) prints 60 scored items for the broker state exam with counts that sum to 60. Use the outline's 60 and record the conflict. Total 140 scored, 240 min. PASS: scaled 70 on each portion (handbook; recorded in the entry version sources); only the failed portion is retaken. Fee printed $53 national, $50 state. NATIONAL BROKER OUTLINE (effective April 1, 2025, 80): 10/8/10/15/12/9/8/8 (property and use; ownership and title; value; contracts and agency; practice; disclosures and environmental; financing and settlement; math). STATE BROKER OUTLINE (effective August 21, 2025, 60): I Duties and obligations under licensing law 2 (3%); II Licensing requirements 6 (10%); III Statutory requirements governing licensees 22 (37%); IV Additional topics 18 (30%: Fair Housing Practices Act 34-37, landlord-tenant 34-18, 2-1 agricultural functions/wetlands, fire safety 23-28.1, OWTS, Cesspool Act 23-19.15, nonresident withholding 44-30-71.3, lead disclosure 216-RICR-50-15-3, sales disclosure 5-20.8, condominiums 34-36.1, relationships 5-20.6); V Broker only 12 (20%: place of business, office policies/records/supervision, commingling, escrow accounts, license required for ownership 5-20.5-27, investigations and hearings, sanctions). STATE SHARE: 60 of 140 (43%). LAW: R.I. Gen. Laws 5-20.5 https://webserver.rilegislature.gov/Statutes/TITLE5/5-20.5/INDEX.htm (5-20.5-4 requires a written exam for brokers, plus 90 hours and two years as a salesperson); rule 230-RICR-30-20-2 https://rules.sos.ri.gov/regulations/part/230-30-20-2 ; DBR page https://dbr.ri.gov/divisions/commlicensing/realestate.php . All opened. No 2027 replacement notice found.

## Notes from the builder

Files written:
- /home/user/driving-test-app/tools/realestatebroker/states/ri.json
- /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-ri/sources.md
- /home/user/driving-test-app/docs/realestatebroker-state-sources/ri.md
- /home/user/driving-test-app/data/realestatebroker-ri-questions.json (this state's bank only; build.py itself was not run)
- /root/tt-work/scratch/realestatebroker/ri/row.json (4 sets, 3 short tests and the full exam make 8 dashboard steps; Rhode Island license law is set 1; idBase left out)
- /root/tt-work/scratch/realestatebroker/ri/evidence.json (all 140 questions). Build scripts are in ri/build/.

State question count: the handbook's exam table prints 50 state questions for brokers, but the outline says 60 and its topic counts add up to 60. I used 60 and recorded the conflict in the docs and the row note.

Pass mark: 70 is a scaled score, not a percentage, so passPct 70 is a practice line. The row's passLine says "scaled 70".

Laws changing January 1, 2027: R.I. Gen. Laws 5-20.5-1, 5-20.5-2, 34-18-20 and 45-24-41 already show amendments effective then, so no question rests on them. The wholesaling question idea was dropped for this reason.

Lawyer-at-closing question (REBRRI-ACT-021): it cites a Rhode Island Supreme Court opinion PDF on courts.ri.gov and a bulletin PDF on dbr.ri.gov. Both opened with the repo checker here, but I could not test them on GitHub.

DBR page: dbr.ri.gov/divisions/commlicensing/realestate.php answered 403 to a header-only request here. It appears only in the docs facts table as the regulator link, not as evidence for any question.

Web searches used: 2 of 6. Not run: the separate novice, blind and difficulty reviews. I did one beginner reread myself and replaced or rewrote the giveaway items I found.

## Notes from the last evidence check

Files:
- Ledger: /home/user/driving-test-app/audits/evidence/realestatebroker-ri-questions.json (author builder-realestatebroker-ri, 140 items, 233 citations).
- Packet: /root/tt-work/scratch/realestatebroker/ri/packet-1.json, ready for a fresh reader.
- Source list: /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-ri/sources.md gained two entries, 16 CFR 310.4 and the CFPB page on paying down a mortgage. The shared tools/realestatebroker/sources.md needed no change.

What I added to the builder's evidence:
- 16 citations for claims in 16 questions that had no passage behind them: PROP-003, VALUE-006, VALUE-021, VALUE-044, AGENCY-049, PRACT-041, PRACT-044, PRACT-048, ENV-006, ENV-012, ENV-014, FIN-002, MATH-045, MATH-047, BRK-005 and BRK-007.
- Calculations for 23 questions, rewritten in the format the verifier checks.

For the reader:
- The general national questions cite the California Department of Real Estate Reference Book, as the other state versions do. No question text was edited.
- MATH-046: rounding 824.6 up to 825 units rests on the statute's 'fractional part' wording, not on a recorded calculation.
- Five web pages were each fetched twice (two General Assembly sections, two CFPB pages, one EPA page) and came back identical. I could not test whether any source opens from GitHub.
- The CFPB and EPA pages print a last-modified date, so a republish would mean a new review.
- No web searches were used.
