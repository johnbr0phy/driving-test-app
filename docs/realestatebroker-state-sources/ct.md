# Connecticut Real Estate Broker exam (accessed 2026-12-22)

This is the Connecticut row of `realestatebroker`. The form follows the topic weights of the
PSI candidate bulletin for the general and Connecticut portions of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Connecticut Real Estate Commission, in the Department of Consumer Protection (DCP) | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Exam name | Connecticut real estate broker exam, general and state portions | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Test company | PSI | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Questions | 120 scored: 75 general (80 points) and 45 Connecticut | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Two-point questions | Some general questions are scored up to two points | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Unscored questions | 5 to 10 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Time | 180 minutes: 120 general and 60 Connecticut | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Passing score | 75% | https://test-takers.psiexams.com/api/content/bulletin/1007 |
| Fee | $59 | https://portal.ct.gov/dcp/license-services-division/all-license-applications/real-estate-broker---initialexam |
| Both portions | Must be passed within one year of eligibility | https://portal.ct.gov/dcp/license-services-division/all-license-applications/real-estate-broker---initialexam |

## Exam outline

Bulletin updated 11/13/2025. Its table prints "(40 points)" for the 45 state questions,
but the combined line (125 points) and the state outline (45 items) both give 45. The
three short tests divide up the full form. Two-point questions are not modelled: every
practice question counts once.

| Outline area | Topic | Scored items |
|---|---|---:|
| General | Property ownership | 8 |
| General | Land use controls | 4 |
| General | Valuation | 6 |
| General | Financing | 7 |
| General | Contracts | 14 |
| General | Agency | 10 |
| General | Property disclosures | 5 |
| General | Property management | 4 |
| General | Transfer of title | 4 |
| General | Practice of real estate | 9 |
| General | Real estate calculations | 4 |
| Connecticut | I. Licensing requirements | 7 |
| Connecticut | II. Laws governing the activities of licensees | 12 |
| Connecticut | III. Connecticut real estate agency | 10 |
| Connecticut | IV. Connecticut-specific real estate laws | 8 |
| Connecticut | V. Brokers exam only | 8 |

## Changes to watch

From January 1, 2027, Public Act 26-23 renames the salesperson a "real estate agent".
The questions use words that stay right. Recheck the bulletin for new outline wording in
2027.

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-ct/sources.md) give the
source of each question. Of 120 practice questions, 22 use national questions with
Connecticut overrides and 98 are new. The [editable
rows](../../tools/realestatebroker/states/ct.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-ct.json` lists 80 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 120 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRCT-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
