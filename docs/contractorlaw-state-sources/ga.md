# Georgia Contractor Business and Law (accessed 2026-12-22)

This is the Georgia row of `contractorlaw`. Georgia uses its own Business & Law outline, delivered by PSI. Practice has one item per scored question. The unscored experimental questions and the separate trade exams are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | State Licensing Board for Residential and General Contractors | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Vendor | PSI | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Bulletin | Residential and General Contractors candidate information bulletin, copyright 2025, updated 4/28/2025 | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Exam name | Business & Law Exam | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Questions | 50 scored. One to ten unscored experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Passing score | 70% (35 correct) | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Materials | Open book | https://test-takers.psiexams.com/api/content/bulletin/972 |
| Who takes it | Every residential and general contractor applicant for licensure, once for all of these licenses, next to a separate trade exam | https://test-takers.psiexams.com/api/content/bulletin/972 |

The bulletin announces no transition or replacement of this exam. No figure is published for the share of Georgia law.

## Exam outline

| Subject | Practice items |
|---|---|
| Licensing Requirements | 5 |
| Estimating and Bidding | 7 |
| Business Organization and Financial Management | 7 |
| Tax Laws | 5 |
| Labor Laws | 5 |
| Project Management and Lien Law | 6 |
| Contracts | 6 |
| Risk Management | 4 |
| Environmental and Safety | 5 |
| Experimental items (unscored, omitted) | 0 of 1 to 10 |

Licensing Requirements is Georgia law. Practice also uses Georgia law for liens, public bids and bonds, prompt payment, retainage, warranties, defect claims, sales tax withholding, state payroll tax filing, pay dates, workers' compensation and erosion control. The outline does not say which of its questions are state law.

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-ga/sources.md) document the source of each question. Of 50 practice questions, 18 adapt national questions and 32 are new: 31 on Georgia statutes and rules and 1 on bid pricing. The [editable rows](../../tools/contractorlaw/states/ga.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

Main Georgia sources: the [board rules, Department 553](https://rules.sos.ga.gov/Download_pdf.aspx?dept=Departments&amp=&pdf=Department+553+RULES+OF+STATE+LICENSING+BOARD+FOR+RESIDENTIAL+AND+GENERAL+CONTRACTORS&amp=&st=GASOS&amp=&year=2026), current through rules filed December 4, 2026, and the [official code of Title 43, 2025 Supplement](https://www.legis.ga.gov/api/document/docs/default-source/joint-features-document-library/t43-ch33-51-%28v30a%29-pdf.pdf), sections 43-41-1 to 43-41-18. Where an older board rule differs from the amended statute, practice follows the statute.

## Recheck

- Whether a 2026 or later act changed Chapter 41 of Title 43.
- The next supplement to each code volume, and any new PSI bulletin.

## Questions added from other banks

`data/universal/contractorlaw-ga.json` lists 63 general questions of 5 other contractor state banks and 68 of the
national bank by ID, which with the 19 new questions below bring the practice bank to 200. The counts above are for the 50 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLGA-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.

## New state-law questions (Dec 24 2026)

19 questions on state law, written for this bank: Licensing Requirements 15 and Project Management and Lien Law 4. Their IDs
(`CBLGA-GALIC-006` to `CBLGA-GALIC-020` and `CBLGA-PRL-001` to `CBLGA-PRL-004`) sort after the ones in the full-length exam, so that exam keeps its questions.
They cite documents already in the item references file. The passages are in
`audits/evidence/contractor-business-law-ga-questions.json`, because that file's own list of questions
stops at the full-length exam.
