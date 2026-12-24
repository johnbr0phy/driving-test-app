# Virginia Class A Contractor Business and Law exam (accessed 2026-12-22)

This is the Virginia row of `contractorlaw`. The form follows the topic counts of the three
parts that a Class A designated employee takes. Class B takes the first two parts only, and
Class C does not take these exams.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Board for Contractors, at the Department of Professional and Occupational Regulation (DPOR) | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Exam name | Contractor examination for the designated employee, Class A: Virginia, General and Advanced portions | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Questions | 98 scored: 24 Virginia, 50 General and 24 Advanced | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Time | 208 minutes: 48 Virginia, 100 General and 60 Advanced | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Passing score | 18 of 24, 35 of 50 and 17 of 24, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Open book | Yes. Candidates bring their own bound references | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Fee | $85 for three portions, $72 for two, $40 for one | https://test-takers.psiexams.com/api/content/bulletin/475 |
| Score validity | One year | https://test-takers.psiexams.com/api/content/bulletin/475 |

There is no single official pass mark. The three marks add up to 70 of 98, about 71%, which the
site uses as a practice target.

## Exam outline

Bulletin dated 6/5/2024. The board page showed no notice of a replacement exam on 2026-12-22. The
three short tests divide up the full form.

| Topic | Virginia part | General part | Advanced part |
|---|---:|---:|---:|
| Regulation of Contractors | 7 |  |  |
| Board Rules and Regulations | 5 |  |  |
| Building Codes | 5 |  |  |
| Transaction Recovery Fund | 5 |  |  |
| Erosion and Sediment Control | 2 |  |  |
| Lien Laws |  | 1 | 1 |
| Business Organization |  | 2 |  |
| Estimating & Bidding |  | 10 | 1 |
| Contract Management |  | 10 | 4 |
| Project Management |  | 7 | 1 |
| Risk Management |  | 3 | 2 |
| Safety |  | 5 | 2 |
| Labor Laws |  | 3 | 4 |
| Financial Management |  | 5 | 5 |
| Federal & State Taxes |  | 4 | 4 |
| Total | 24 | 50 | 24 |

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-va/sources.md) give the
source of each question. Of 98 practice questions, 19 use national questions with Virginia
overrides and 79 are new. The [editable rows](../../tools/contractorlaw/states/va.json) identify
the source of each inherited item. Rebuild with
`python3 -I tools/statefamily/build.py contractorlaw`.

The bulletin's reference list names older editions (2014 board rules and older erosion
materials). The questions follow the law in force on 2026-12-22. Recheck in 2027.

## Questions added from other banks

`data/universal/contractorlaw-va.json` lists 33 general questions of 4 other contractor state banks and 43 of the
national bank by ID, which with the 26 new questions below bring the practice bank to 200. The counts above are for the 98 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLVA-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.

## New state-law questions (Dec 24 2026)

26 questions on state law, written for this bank: Virginia: Regulation of Contractors 7, Virginia: Board Rules and Regulations 5, Virginia: Building Codes 5, Virginia: Transaction Recovery Fund 5, Virginia: Erosion and Sediment Control 2 and Virginia: Lien Laws 2. Their IDs
(`CBLVA-LIC-008` to `CBLVA-LIC-014`, `CBLVA-RUL-006` to `CBLVA-RUL-010`, `CBLVA-COD-006` to `CBLVA-COD-010`, `CBLVA-FND-006` to `CBLVA-FND-010`, `CBLVA-ERO-003` to `CBLVA-ERO-004` and `CBLVA-LIE-003` to `CBLVA-LIE-004`) sort after the ones in the full-length exam, so that exam keeps its questions.
They cite documents already in the item references file. The passages are in
`audits/evidence/contractor-business-law-va-questions.json`, because that file's own list of questions
stops at the full-length exam.
