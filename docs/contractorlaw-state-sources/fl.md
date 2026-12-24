# Florida Contractor Business and Finance exam (accessed 2026-12-22)

This is the Florida row of `contractorlaw`. Florida contractors take one Business and Finance
exam next to their trade exam. The practice form follows the state's own six content areas.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Department of Business and Professional Regulation (DBPR), Construction Industry Licensing Board | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Exam name | Business and Finance (outline title: Business and Financial Management) | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Test company | Pearson VUE delivers it by computer; Professional Testing, Inc. registers candidates and develops the exam | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Questions | 120 multiple choice, plus possible unscored pilot questions | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Time | 6.5 hours, open book | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Passing score | 70 percent | https://www2.myfloridalicense.com/servop/testing/documents/const_cib.pdf |
| Outline | Revised October 2009, still linked from the current exam page | https://www2.myfloridalicense.com/servop/testing/documents/bus_fin_eci.pdf |
| References | Lists posted for 2026 and 2027 | https://www2.myfloridalicense.com/servop/testing/documents/Business%20and%20Finance%20CBT%20Reference%20List%20-%20Even.pdf and https://www2.myfloridalicense.com/servop/testing/documents/Business%20and%20Finance%20CBT%20Reference%20List%20-%20odd.pdf |

## Exam outline

Each percentage may vary by 3 points either way. The three short tests divide up the full form.

| Area | Topic | Percent | Practice items |
|---|---|---:|---:|
| A | Establishing the contracting business | 11% | 13 |
| B | Managing administrative duties | 26% | 31 |
| C | Managing trade operations | 10% | 12 |
| D | Conducting accounting functions | 32% | 39 |
| E | Managing human resources | 6% | 7 |
| F | Complying with government regulations | 15% | 18 |

## Sources and state mapping

The [item references](../../tools/contractorlaw/states/contractorlaw-fl/sources.md)
give the source of each question. Of 120 practice questions, 27 use national questions
with Florida overrides and 93 are new. The
[editable rows](../../tools/contractorlaw/states/fl.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py contractorlaw`.

## Not modelled

- The 60-question, 3.5-hour Service Pool form.
- Chapter 61G4, Florida Administrative Code: the official site refused automated reading.
  Questions rest on the statutes instead.
- The paid reference books and AIA documents on the reference list.

## Questions added from other banks

`data/universal/contractorlaw-fl.json` lists 31 general questions of 4 other contractor state banks and 49 of the
national bank by ID, which bring the practice bank to 200. The counts above are for the 120 questions of
the full-length practice exam, which stays as it was: the added questions (IDs `CBLFL-X...`) are in
the training sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. State license, lien, bid, workers' compensation and
payment rules are never shared. The independent state-fit review of the list is recorded in its
`review` field; while that is null the list is unreviewed.
