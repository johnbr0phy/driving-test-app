# South Carolina Real Estate Broker exam (accessed 2026-12-22)

This is the South Carolina row of `realestatebroker`. The form follows the topic counts of the
PSI candidate bulletin for the national and South Carolina parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | South Carolina Real Estate Commission, at the Department of Labor, Licensing and Regulation (LLR) | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Exam name | South Carolina real estate broker exam, national and state portions. The entry license is called associate, and broker is the higher license with its own counts and pass marks | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Questions | 125 scored: 75 national (80 points) and 50 South Carolina (50 points) | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Two-point questions | Some national questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Unscored questions | 5 to 10 | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Time | 200 minutes: 120 national and 80 South Carolina | https://test-takers.psiexams.com/api/content/bulletin/440 |
| Passing score | 60 of 80 national points and 36 of 50 South Carolina points, each part on its own | https://test-takers.psiexams.com/api/content/bulletin/440 |

The Commission sends candidates to PSI for the bulletin:
https://www.llr.sc.gov/re/recpdf/Renewal/PSI%20Candidate%20Bulletin.pdf.

## Exam outline

Bulletin updated 8/27/2026. The bulletin gives the national broker part as percentages:
property ownership 10, land use controls 5, valuation 8, financing 9, contracts 19,
agency 13, property disclosures 7, property management 5, transfer of title 6, practice
12 and calculations 6. The counts below apply them to 75 questions. The South Carolina
counts are printed in the bulletin. The three short tests divide up the full form.
Two-point questions are not modelled: every practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property ownership | 8 |
| National | Land use controls | 4 |
| National | Valuation | 6 |
| National | Financing | 7 |
| National | Contracts | 14 |
| National | Agency | 10 |
| National | Property disclosures | 5 |
| National | Property management | 4 |
| National | Transfer of title | 4 |
| National | Practice of real estate | 9 |
| National | Real estate calculations | 4 |
| South Carolina I | Commission and licensing requirements | 10 |
| South Carolina II | Statutes on licensees and non-licensees | 16 |
| South Carolina III | Agency and non-agency relationships | 13 |
| South Carolina IV | Additional statutes and topics | 7 |
| South Carolina V | Closing details | 4 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-sc/sources.md)
give the source of each question. Of 125 practice questions, 11 use national questions
with South Carolina overrides and 114 are new. The [editable
rows](../../tools/realestatebroker/states/sc.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

State law comes from the South Carolina Code of Laws on the General Assembly site,
current through the 2026 session. Recheck Section 40-57-360 on real estate teams, whose
wording changes on May 15, 2027.

## Questions added from sibling state banks

`data/universal/realestatebroker-sc.json` lists 75 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRSC-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
