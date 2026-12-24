# South Carolina Contractor Business Management and Law (accessed 2026-12-22)

This is the South Carolina row of `contractorlaw`. South Carolina uses its own Business Management and Law outline for commercial contractors, delivered by PSI. Practice has one item per scored question. The unscored experimental questions, the trade exams, the Alarm Code of Laws exam and the Residential Builders Commission exams are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Carolina Contractor's Licensing Board (Department of Labor, Licensing and Regulation) | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Bulletin | Commercial Contractor Candidate Information Bulletin, updated 9/15/2026 | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Exam name | Business Management and Law for Commercial Contractors | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Questions | 50. One to ten unscored experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Time | 125 minutes | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Passing score | 35 correct (70%) | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Materials | Open book | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Exam fee | $78 | https://test-takers.psiexams.com/api/content/bulletin/432 |
| Who takes it | All commercial contractor candidates except fire alarm and burglar alarm candidates, next to the trade exam for the license | https://test-takers.psiexams.com/api/content/bulletin/432 |

The bulletin announces no transition or replacement of this exam. Its code edition changes of November 1, 2026 and July 1, 2027 are listed under the trade exams. No figure is published for the share of South Carolina law.

## Exam outline

| Subject | Practice items |
|---|---|
| Business Management | 2 |
| Estimating and Bidding | 10 |
| Contracts and Agreements | 12 |
| Project Management | 5 |
| Insurance and Bonding | 2 |
| Safety Recordkeeping and Reporting | 1 |
| Labor Laws and Employment Regulations | 3 |
| Financial Management | 7 |
| Tax Laws | 3 |
| Liens | 3 |
| Environmental Laws and Regulations | 2 |
| Experimental items (unscored, omitted) | 0 of 1 to 10 |

Liens is state law by title. There is no licensing subject. Practice also uses South Carolina law for license group limits and finances, state bidding, prompt payment, retainage, defect claims, time limits for suits, excavation notices, permits, workers' compensation, wages, nonresident withholding, sales and use tax and stormwater controls, each under the listed subject it fits.

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-sc/sources.md) document the source of each question. Of 50 practice questions, 11 adapt national questions and 39 are new: 38 on South Carolina statutes and regulations and 1 on bid pricing. The [editable rows](../../tools/contractorlaw/states/sc.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main South Carolina sources: [Title 40, Chapter 11](https://www.scstatehouse.gov/code/t40c011) (contractors), [Title 29, Chapter 5](https://www.scstatehouse.gov/code/t29c005) (mechanics' liens), [Title 29, Chapter 6](https://www.scstatehouse.gov/code/t29c006) (payments) and the [Procurement Code](https://www.scstatehouse.gov/code/t11c035). Where an older board regulation differs from the amended statute, practice follows the statute.

## Recheck

- Whether a 2027 act changes Chapter 11 of Title 40, the license group figures or the Procurement Code limits.
- Any new PSI bulletin for commercial contractors.

## Questions added from other banks

`data/universal/contractorlaw-sc.json` lists 65 general questions of 6 other contractor state banks and 76 of the
national bank by ID, which with the 9 new questions below bring the practice bank to 200. The counts above are for the 50 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLSC-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.

## New state-law questions (Dec 24 2026)

9 questions on state law, written for this bank: Liens 7 and Environmental Laws and Regulations 2. Their IDs
(`CBLSC-SCLIE-004` to `CBLSC-SCLIE-012`, without 008 and 010, and `CBLSC-SCENV-002` to `CBLSC-SCENV-003`) sort after the ones in the full-length exam, so that exam keeps its questions.
They cite documents already in the item references file. The passages are in
`audits/evidence/contractor-business-law-sc-questions.json`, because that file's own list of questions
stops at the full-length exam.
