# Louisiana Real Estate Broker exam (accessed 2026-12-22)

This is the Louisiana row of `realestatebroker`. The form follows the scored counts of the
Pearson VUE national broker outline and the Louisiana state outline.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Louisiana Real Estate Commission (LREC) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Exam name | Louisiana real estate broker exam, national and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Questions | 135 scored: 80 national and 55 Louisiana, plus 10 to 15 unscored | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Time | 240 minutes for both parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Passing score | Scaled score of 75 on each part, which is not a percentage or a number correct | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Fee | $81 for the first attempt, $96 for a repeat | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091900.pdf |
| Retake | A candidate who fails one part retakes only that part | https://cdn.prod.website-files.com/6696cedcb19f4a286c91f2e8/6b29a264666a1b08df916876_2612%20LREC_%20Rules.pdf |
| National outline | Broker outline effective April 1, 2025 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091901.pdf |
| State outline | Effective September 1, 2021, shared by salespersons, brokers and instructors | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091901.pdf |

## Exam outline

Handbook 091900 is dated July 2024 and outlines 091901 April 2025. Both are linked from
https://www.pearsonvue.com/us/en/la/realestate.html. The state outline publishes ranges, and
the form uses the middle of each one. The 75% shown in practice is our target, because the
real score is scaled. The three short tests divide up the full form.

| Outline area | Topic | Scored items |
|---|---|---:|
| National I | Real property characteristics, legal descriptions and property use | 10 |
| National II | Forms of ownership, transfer and recording of title | 8 |
| National III | Property value and appraisal | 10 |
| National IV | Real estate contracts and agency | 15 |
| National V | Real estate practice | 12 |
| National VI | Property disclosures and environmental issues | 9 |
| National VII | Financing and settlement | 8 |
| National VIII | Real estate math calculations | 8 |
| Louisiana I | Duties and powers of the commission (range 4 to 6) | 5 |
| Louisiana II | Licensing requirements (range 7 to 9) | 8 |
| Louisiana III | Statutory requirements governing licensees (range 13 to 15) | 14 |
| Louisiana IV | Louisiana civil law system (range 13 to 15) | 14 |
| Louisiana V | Louisiana law of agency (range 13 to 15) | 14 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-la/sources.md)
give the source of each question. Of 135 practice questions, 16 use national questions
with Louisiana overrides and 119 are new. The
[editable rows](../../tools/realestatebroker/states/la.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-la.json` lists 65 general questions of 18 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 135 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRLA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
