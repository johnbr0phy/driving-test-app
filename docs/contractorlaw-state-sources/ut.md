# Utah Contractors Business and Law (accessed 2026-12-22)

This is the Utah row of `contractorlaw`. Utah uses its own outline, delivered by Prov. Practice has one item per question of the real form.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Utah Division of Professional Licensing (DOPL) | https://adminrules.utah.gov/Rule/284 |
| Vendor | Prov, Inc. | https://provexam.com/CIBs/Utah/UtahContracting |
| Bulletin | Contracting Business and Law Candidate Information Bulletin, UT UtahContracting CIB 2026.12.17, version 1.25, effective October 31, 2026, last revised December 17, 2026 | https://provexam.com/CIBs/Utah/UtahContracting |
| Exam name | UT Contractors Business and Law | https://provexam.com/CIBs/Utah/UtahContracting |
| Questions | 60 | https://provexam.com/CIBs/Utah/UtahContracting |
| Time | 120 minutes | https://provexam.com/CIBs/Utah/UtahContracting |
| Passing score | 70% (42 correct) | https://provexam.com/CIBs/Utah/UtahContracting |
| Materials | Open book | https://provexam.com/CIBs/Utah/UtahContracting |
| Fee | $85.00 | https://provexam.com/CIBs/Utah/UtahContracting |
| Languages | English and Spanish | https://provexam.com/CIBs/Utah/UtahContracting |
| Retakes | The bulletin sets a 180-day wait before each attempt after a third failure. Rule R156-55a says 30 days after each of the first three failures and six months after that | https://provexam.com/CIBs/Utah/UtahContracting and https://adminrules.utah.gov/Rule/284 |

The bulletin announces no transition or replacement of this exam and gives no figure for the share of Utah law.

## Exam outline

| Subject | Practice items |
|---|---|
| Business Organization | 4 |
| Licensing | 10 |
| Estimating and Bidding | 6 |
| Contract Management | 6 |
| Project Management | 5 |
| Labor Laws | 6 |
| Lien Laws | 3 |
| Financial Management | 6 |
| Risk Management | 5 |
| Tax Laws | 5 |
| Safety | 4 |

Licensing and Lien Laws are Utah law, 13 of 60. Practice also uses Utah law for business filings, public bids, retention, late payment, limits on lawsuits, excavation notices, payday and new hire rules, payment bonds, workers' compensation, state withholding, sales tax and injury reporting. The outline does not say which of its questions are state law.

## January 1, 2027 change

[H.B. 40 (2026)](https://le.utah.gov/Session/2026/bills/enrolled/HB0040.pdf) rewrites and renumbers Title 58, Chapter 55 on January 1, 2027. The new text leaves the exam to rule, and R156-55a still names the Utah Contractor Business and Law Examination. The exam is treated as current. Every licensing item gives the same answer under the text before and after that date, and no item names a section number.

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-ut/sources.md) document the source of each question. Of 60 practice questions, 17 adapt national questions and 43 are new. The [editable rows](../../tools/contractorlaw/states/ut.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Utah sources: Utah Code [Title 58, Chapter 55](https://le.utah.gov/xcode/Title58/Chapter55/C58-55_1800010118000101.html), [Title 38, Chapter 1a](https://le.utah.gov/xcode/Title38/Chapter1A/C38-1a_1800010118000101.pdf) and [Title 34A, Chapter 2](https://le.utah.gov/xcode/Title34A/Chapter2/C34A-2_1800010118000101.pdf), and [Rule R156-55a](https://adminrules.utah.gov/Rule/284), effective August 7, 2026.

## Recheck

- In January 2027: the Prov bulletin and Rule R156-55a, for changes that follow H.B. 40.
- After the 2027 General Session: any amendment to the chapters cited.
- Social Security, Medicare and FUTA rates for 2027.

## Questions added from other banks

`data/universal/contractorlaw-ut.json` lists 53 general questions of 4 other contractor state banks and 58 of the
national bank by ID, which with the 29 new questions below bring the practice bank to 200. The counts above are for the 60 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLUT-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.

## New state-law questions (Dec 24 2026)

29 questions on state law, written for this bank: Licensing 22 and Lien Laws 7. Their IDs
(`CBLUT-UTLIC-011` to `CBLUT-UTLIC-032` and `CBLUT-UTLIEN-004` to `CBLUT-UTLIEN-010`) sort after the ones in the full-length exam, so that exam keeps its questions.
They cite documents already in the item references file. The passages are in
`audits/evidence/contractor-business-law-ut-questions.json`, because that file's own list of questions
stops at the full-length exam.
