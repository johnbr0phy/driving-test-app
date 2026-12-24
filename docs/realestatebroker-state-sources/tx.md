# Texas Real Estate Broker exam (accessed 2026-12-22)

This is the Texas row of `realestatebroker`. The Texas form follows the scored counts of
the Pearson VUE national broker outline and the Texas broker state law outline.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Texas Real Estate Commission (TREC) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094400.pdf |
| Exam name | Texas real estate broker exam, national and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094400.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/tx/realestate.html |
| Questions | 130 scored: 80 national and 50 Texas | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094401.pdf |
| Unscored questions | 5 national, and 5 to 10 Texas (the handbook lists 60 Texas items in all) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094401.pdf |
| Time | 240 minutes: 150 national and 90 Texas | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094400.pdf |
| Passing score | 60 of 80 national and 38 of 50 Texas, each part on its own | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094400.pdf |

## Exam outline

Outlines 094401 (January 2026): national broker outline effective March 1, 2025, and Texas
broker state law outline effective April 15, 2020. The three short tests divide up the
full form.

| Outline area | Topic | Scored items |
|---|---|---:|
| National I | Property | 10 |
| National II | Title and transfer | 8 |
| National III | Value and market analysis | 10 |
| National IV | Contracts and agency | 15 |
| National V | Real estate practice | 12 |
| National VI | Disclosures and environmental issues | 9 |
| National VII | Financing and settlement | 8 |
| National VIII | Math calculations | 8 |
| Texas I | Commission duties and powers | 3 |
| Texas II | Licensing | 4 |
| Texas III | Standards of conduct | 9 |
| Texas IV | Agency and brokerage | 10 |
| Texas V | Contracts | 8 |
| Texas VI | Special topics | 6 |
| Texas VII | Case studies | 10 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-tx/sources.md)
give the source of each question. Of 130 practice questions, 31 use national questions
with Texas overrides and 99 are new. The
[editable rows](../../tools/realestatebroker/states/tx.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-tx.json` lists 70 general questions of 19 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRTX-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
