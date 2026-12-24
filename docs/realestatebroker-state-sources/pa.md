# Pennsylvania Real Estate Broker exam (accessed 2026-12-22)

This is the Pennsylvania row of `realestatebroker`. The form follows the item counts of
the Pearson VUE broker outlines for the national and Pennsylvania parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | State Real Estate Commission, Pennsylvania Department of State | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Exam name | Pennsylvania real estate broker exam, national and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Questions | 120 scored: 80 national and 40 Pennsylvania | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093901.pdf |
| Unscored questions | The outlines give 5 national and 10 Pennsylvania pretest questions; the handbook table gives 5 to 10 a part | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093901.pdf |
| Time | 210 minutes: 150 national and 60 Pennsylvania | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Passing score | 75% on each part, each part on its own | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Retakes | Only the failed part is retaken; a passed part is good for 3 years | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |
| Fee | $52 national, $49 Pennsylvania, or $52 for both on one order | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf |

The handbook is #093900, October 2026
(https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093900.pdf).
The outlines are #093901, March 2026
(https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093901.pdf).

## Exam outline

National broker outline effective April 1, 2025; Pennsylvania broker outline effective
March 16, 2026. The three short tests divide up the full form. Unscored pretest
questions are not modelled.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Real property characteristics, legal descriptions and property use | 10 |
| National | Forms of ownership, transfer and recording of title | 8 |
| National | Property value and appraisal | 10 |
| National | Real estate contracts and agency | 15 |
| National | Real estate practice | 12 |
| National | Property disclosures and environmental issues | 9 |
| National | Financing and settlement | 8 |
| National | Real estate math calculations | 8 |
| Pennsylvania | Real Estate Commission | 4 |
| Pennsylvania | Licensure | 6 |
| Pennsylvania | Agency and disclosure | 10 |
| Pennsylvania | Regulations governing the activities of licensees | 10 |
| Pennsylvania | Miscellaneous acts and forms | 5 |
| Pennsylvania | Brokerage management | 5 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-pa/sources.md) give the
source of each question. Of 120 practice questions, 3 use national questions with
Pennsylvania overrides and 117 are new. The [editable
rows](../../tools/realestatebroker/states/pa.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-pa.json` lists 80 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 120 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRPA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
