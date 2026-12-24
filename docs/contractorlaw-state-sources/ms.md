# Mississippi Contractor Business and Law (accessed 2026-12-22)

This is the Mississippi row of `contractorlaw`. PSI delivers the Law and Business Management Examination to its own Mississippi outline. Practice has one item per scored question. The unscored experimental items and the separate trade exams are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Mississippi State Board of Contractors (the bulletin also writes "Mississippi Contractor Licensing Board") | https://www.msboc.us/wp-content/uploads/2022/02/COMMERCIAL-LAWS-AND-RULES-REVISED-2022.pdf |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Bulletin | State of Mississippi Contractor Examinations candidate information bulletin, updated 11/11/2026 | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Exam name | Law and Business Management Examination | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Questions | 50 scored. One to ten unscored experimental items may be added | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Time | 2 hours | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Passing score | 70% (35 correct) | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Materials | Open book | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Fee | $120 for one examination portion | https://test-takers.psiexams.com/api/content/bulletin/140 |
| Who takes it | All commercial and residential license applicants, next to any trade exam | https://www.msboc.us/general-info/testing/ |

The bulletin's notes about December 31, 2026 and January 1, 2027 belong to trade exams, not to this one. No figure is published for the share of Mississippi law.

## Exam outline

| Subject | Practice items |
|---|---|
| Licensing | 5 |
| Estimating and Bidding | 7 |
| Lien Law | 1 |
| Financial Management | 5 |
| Tax Laws | 5 |
| Labor Laws | 5 |
| Project Management | 5 |
| Contracts | 6 |
| Business Organization | 2 |
| Risk Management | 4 |
| Environmental and Safety | 5 |
| Experimental items (unscored, omitted) | 0 of 1 to 10 |

Licensing and Lien Law are Mississippi law. Practice also uses Mississippi law for public bidding, retainage, payment bonds, home warranties, contractor's tax, unemployment tax, E-Verify, workers' compensation, LLC name reservation and digging notices. The outline does not say which of its questions are state law.

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-ms/sources.md) document the source of each question. Of 50 practice questions, 19 adapt national questions and 31 are new: 30 on Mississippi law and state publications and 1 on bid pricing. The [editable rows](../../tools/contractorlaw/states/ms.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Mississippi sources: the board's [commercial law and rules](https://www.msboc.us/wp-content/uploads/2022/02/COMMERCIAL-LAWS-AND-RULES-REVISED-2022.pdf) (Title 31, Chapter 3) and [residential law and rules](https://www.msboc.us/wp-content/uploads/2024/06/RESIDENTIAL-LAWS-AND-RULES-REVISED-2022-WEBSITE-VERSION.pdf) (Title 73, Chapter 59), both 2022, and enrolled acts on the Legislature's site. The code section indexes through the 2026 session list no later approved change to the text used.

## Recheck

- Acts of the 2027 session on Titles 31, 71, 73, 77 and 85.
- Amendments to the board's rules (30 Miss. Admin. Code Parts 802 and 803) and any new PSI bulletin.

## Questions added from other banks

`data/universal/contractorlaw-ms.json` lists 64 general questions of 5 other contractor state banks and 68 of the
national bank by ID, which with the 18 new questions below bring the practice bank to 200. The counts above are for the 50 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLMS-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.

## New state-law questions (Dec 24 2026)

18 questions on state law, written for this bank: Licensing 15 and Lien Law 3. Their IDs
(`CBLMS-MSLIC-006` to `CBLMS-MSLIC-020` and `CBLMS-MSLIEN-002` to `CBLMS-MSLIEN-004`) sort after the ones in the full-length exam, so that exam keeps its questions.
They cite documents already in the item references file. The passages are in
`audits/evidence/contractor-business-law-ms-questions.json`, because that file's own list of questions
stops at the full-length exam.
