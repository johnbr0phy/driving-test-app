# Maryland Real Estate Broker exam (accessed 2026-12-22)

This is the Maryland row of `realestatebroker`. The form follows the topic counts of the
PSI candidate bulletin for the national and Maryland parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Maryland Real Estate Commission, at the Maryland Department of Labor | https://labor.maryland.gov/license/mrec/mrecexam.shtml |
| Exam name | Maryland real estate broker exam, national and state portions | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Questions | 115 scored: 75 national (80 points) and 40 Maryland (40 points), plus one to ten unscored items | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Two-point questions | Some national broker questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Time | 120 minutes: 90 national and 30 Maryland | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Passing score | 56 of 80 national points and 28 of 40 Maryland, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/529 |
| Exam fee | $44 | https://labor.maryland.gov/license/mrec/mrecexam.shtml |
| Apply by | Within one year of passing | https://test-takers.psiexams.com/api/content/bulletin/529 |

## Exam outline

Bulletin cover updated 8/15/2024. Each national weight is rounded to whole questions out
of 75. The three short tests divide up the full form. Two-point questions are not
modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 8 |
| National | Land use controls and regulations | 4 |
| National | Valuation and market analysis | 6 |
| National | Financing | 7 |
| National | Contracts | 14 |
| National | General principles of agency | 10 |
| National | Property disclosures | 5 |
| National | Leasing and property management | 4 |
| National | Transfer of title | 4 |
| National | Practice of real estate | 9 |
| National | Real estate calculations | 4 |
| Maryland | Duties and powers of the Real Estate Commission | 5 |
| Maryland | Licensing requirements | 8 |
| Maryland | Brokerage relationships | 7 |
| Maryland | Supervision | 6 |
| Maryland | Business conduct | 9 |
| Maryland | Ethics | 5 |

The national weights are 10, 5, 8, 9, 19, 13, 7, 5, 6, 12 and 6 percent.

## Currency

The bulletin and the exam page carry no notice of a new outline. The Commission's
[October 2026 minutes](https://labor.maryland.gov/license/min/realestate-oct2026.shtml)
and [November 2026 minutes](https://labor.maryland.gov/license/min/realestate-nov2026.shtml)
report 2026 PSI results for the broker exam. Both also record an urgent review of the Code
of Ethics (COMAR 09.11.02), with listening sessions in January 2027. Neither gives
any amended text, so the ethics questions rest on the code in force. Recheck them in 2027.

Statutes are cited to the General Assembly's files for the 2027 Regular Session, which
carry the 2026 amendments. Every quoted passage was also found in the live statute text on
2026-12-22.

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-md/sources.md)
give the source of each question. Of 115 practice questions, 14 use national questions
with Maryland overrides and 101 are new. The
[editable rows](../../tools/realestatebroker/states/md.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-md.json` lists 85 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRMD-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
