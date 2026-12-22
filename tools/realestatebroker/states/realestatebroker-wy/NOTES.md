# Wyoming real estate broker: unfinished

Stopped on December 22, 2026 to save credits. Do not wire this bank: its sources have not all been reviewed and no difficulty record exists.

## Done

- Bank of 130 questions, 15 of them adapted from the national set, with row.json.
- 6 rounds of options-only, beginner and blind reads. First round: options-only 0.35, blind 0.90. The last round listed nothing.
- The evidence ledger is filled, and every quote and calculation passed the checker.
- The first subject read covered all 130 questions. It objected to four, which were corrected and passed the beginner, options-only and blind reads. The second subject read, on packet-2.json, was cut off with no review filled. mistakes.json is from the first read.

## Remains

1. A subject read of packet-2.json. PROP-056, OFF-011, MATH-051 and MATH-055 need a fresh read; the other reviews can be carried over from packet-1.json by script where the revision is the same. Do not overwrite the ledger with evidence.json: the ledger holds extra citations.
2. `verify.py record` and `verify`.
3. The difficulty record, filled by script from the answers in `wip/r*/` and from mistakes.json.
4. The second full source read (`state-second-read`).
5. The hand-off checks in tools/statefamily/SEPARATE-MACHINE.md, then delete `wip/` and this file.

`wip/` holds what a new run needs: evidence.json, the review packets, mistakes.json where written, and each round's packets, keys and answers.

## Questions the readers flagged (36)

REBRWY-ACT-002, REBRWY-ACT-003, REBRWY-ACT-009, REBRWY-ACT-010, REBRWY-ACT-011, REBRWY-ACT-015, REBRWY-ACT-016, REBRWY-AGENCY-007, REBRWY-AGENCY-008, REBRWY-AGENCY-016, REBRWY-AGENCY-036, REBRWY-AGENCY-054, REBRWY-AGENCY-055, REBRWY-AGENCY-056, REBRWY-AGENCY-059, REBRWY-ENV-056, REBRWY-ENV-057, REBRWY-FIN-056, REBRWY-LIC-001, REBRWY-LIC-002, REBRWY-LIC-003, REBRWY-LIC-004, REBRWY-OFF-001, REBRWY-OFF-003, REBRWY-OFF-004, REBRWY-OFF-006, REBRWY-OFF-008, REBRWY-OFF-011, REBRWY-PRACT-005, REBRWY-PRACT-051, REBRWY-PRACT-052, REBRWY-PROP-056, REBRWY-TITLE-016, REBRWY-TOP-002, REBRWY-TOP-007, REBRWY-VALUE-009

## Exam facts found

Checked 2026-12-22. ENTRY LICENCE: realestate-wy covers salesperson. The broker exam is the exam for an Associate Broker licence, and a Responsible Broker must meet all Associate Broker requirements plus experience and a management course (Commission rules ch. 1 s. 3(b), (c)), so name it the Wyoming broker exam. VENDOR/BULLETIN: Pearson VUE, 'Wyoming Real Estate Candidate Handbook' #095100, December 2026 (rev12/2026), https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/095100.pdf ; outlines #095101 (04/2025) https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/095101.pdf ; vendor page (updated 2026-09-09) https://www.pearsonvue.com/us/en/wy/realestate.html . FORMAT: National Broker 80 scored items, 2.5 hours (the entry version sources record 5 pretest); Wyoming Broker 50 scored + 5 to 10 pretest, 1.5 hours. Total 130 scored, 240 min. PASS: scaled 75 on the general and on the state part; a failed part must be passed within six months of the first, then apply within 90 days. NATIONAL BROKER OUTLINE (effective April 1, 2025, 80): 10/8/10/15/12/9/8/8 (property and use; ownership and title; value; contracts and agency; practice; disclosures and environmental; financing and settlement; math). STATE BROKER OUTLINE (effective January 1, 2021, still printed in the December 2026 handbook; ranges, 50): I Agency's powers 2 to 5; II Licensing 4 to 6; III Requirements governing licensees 14 to 16; IV Additional topics 11 to 13 (Recovery and Education Fund, land description, landlord/tenant, foreclosure and redemption, statute of frauds, BPOs); V Broker responsibility and office management 14 to 16, broker only (company management, trust accounts, funds holder agreements, place of business, recordkeeping, supervision of branch offices and multiple companies). The exact split inside the ranges is ours (for example 3/5/15/12/15). STATE SHARE: 50 of 130 (38%). LAW: Wyoming Statutes Title 33 (ch. 28) official PDF https://wyoleg.gov/statutes/compress/title33.pdf ; Commission rules page https://realestate.wyo.gov/real-estate-professionals/rules-regulations links the all-chapters PDF on the agency's Google Drive, downloaded without a login: https://drive.google.com/uc?export=download&id=1IsanbJqI7qHgNrIbJXa2VAWoA08od3m0 . CAUTIONS: rules.wyo.gov did not connect from this machine, so the rule text comes from the Commission's own linked PDF (file made April 2022, linked as its current rules); the entry version cited Justia for the statutes, use the wyoleg.gov title PDFs instead. No 2027 replacement notice found.

## Notes from the builder

Files:
- /home/user/driving-test-app/tools/realestatebroker/states/wy.json
- /home/user/driving-test-app/tools/realestatebroker/states/realestatebroker-wy/sources.md
- /home/user/driving-test-app/docs/realestatebroker-state-sources/wy.md
- /home/user/driving-test-app/data/realestatebroker-wy-questions.json
- /root/tt-work/scratch/realestatebroker/wy/row.json
- /root/tt-work/scratch/realestatebroker/wy/evidence.json

Form:
- National counts are the outline's own: 10/8/10/15/12/9/8/8.
- The Wyoming outline prints only ranges. The split inside them is ours: 3/5/16/11/15. It differs from the 3/5/15/12/15 example in the task but fits every range.
- 4 training sets, 3 short tests and the full exam make 8 dashboard steps. Set 1 is Wyoming license law and brokerage office.
- The real pass mark is a scaled 75 on each part. The row uses passPct 75, like the Wyoming salesperson row, and the passLine says it is scaled.

Checks:
- Median stem is 17 words and the longest is 27. 27 of the 130 stems run over 20 words.
- Length rank is 31% against a 40% limit, and no answer patterns were found.

Sources:
- The Commission's rules PDF is cited at its drive.usercontent.google.com address, because the verifier refuses the drive.google.com link (it redirects to another host). It opened here without a login. I could not test it from GitHub, so watch that host on the first CI run.
- That PDF was made in April 2022 and is still the one the Commission links as its current rules.
- Statutes are cited to the wyoleg.gov title PDFs. The January 1, 2027 notes in title 39 cover only game and fish land and state land, and no question rests on them.

Beginner reread: this was my own pass, not an independent one. I replaced or reworded the questions I judged guessable or too close to a salesperson bank question, and spread the numeric keys so they are not mostly middle values. An independent novice read is still needed.

I used no web searches.

## Notes from the last evidence check

The ledger already existed from the first packet, so I updated REBRWY-PROP-056 and REBRWY-OFF-011, whose questions had been rewritten, with the evidence for their new wording. I kept the ledger's extra citations on PROP-055, VALUE-015, PRACT-057, FIN-052 and LIC-003, which evidence.json lacks, so do not overwrite the ledger with evidence.json.

Four questions differ from packet-1 and need a new read: PROP-056, OFF-011, MATH-051 and MATH-055. In the two math items only the wrong options changed. packet-2 has empty verdicts for all 130.

PROP-056 was the only item the first reader objected to. Its new stem follows W.S. 34-1-154(a).

No source document changed between the two packets. The source lists needed no edit: every cited URL is already in the Wyoming sources.md. No blocked hosts are cited, and a word search of the items found no other state or board named. 52 general citations in the ledger use the California Department of Real Estate Reference Book, as in the other states' ledgers. The Commission rules are cited to the Google Drive PDF linked from the Commission's rules page. I did not test whether the sources open on GitHub.
