# Florida Real Estate Broker exam (accessed 2026-12-22)

This is the Florida row of `realestatebroker`. The Florida form follows the twelve content
areas and percentages in the state's own broker booklet. Florida gives one exam with one
passing score, not separate national and state parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Department of Business and Professional Regulation (DBPR) and the Florida Real Estate Commission (FREC) | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |
| Exam name | Florida Real Estate Broker Examination | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |
| Test company | Pearson VUE | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |
| Questions | 100 multiple choice | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |
| Time | Three and a half hours | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |
| Passing score | 75 points of 100 | https://www2.myfloridalicense.com/servop/testing/documents/RE_broker_cib.pdf |

## Exam outline

Candidate booklet effective March 2024. The three short tests divide up the full form.

| Area | Topic | Practice items |
|---|---|---:|
| I | Real estate brokerage business | 43 |
| II | Valuing real property | 9 |
| III | Listing and selling real property | 6 |
| IV | Contracts | 11 |
| V | Financing | 4 |
| VI | Closing transactions | 12 |
| VII | Federal income tax laws | 5 |
| VIII | Investment | 4 |
| IX | Zoning and planning | 1 |
| X | Environmental issues | 1 |
| XI | Property management | 1 |
| XII | The real estate market | 3 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-fl/sources.md)
give the source of each question. Of 100 practice questions, 3 use national questions
with Florida overrides and 97 are new. The
[editable rows](../../tools/realestatebroker/states/fl.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-fl.json` lists 100 general questions of 21 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRFL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
