# Alabama Real Estate Broker exam (accessed 2026-12-22)

This is the Alabama row of `realestatebroker`. The form follows the scored counts of the
Pearson VUE national broker outline and the Alabama broker state outline.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Alabama Real Estate Commission (AREC) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |
| Exam name | Alabama real estate broker exam, general and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/al/realestate.html |
| Questions | 120 scored: 80 general and 40 Alabama | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093301.pdf |
| Unscored questions | 5 general and 5 to 10 Alabama (the handbook table says 10 to 15 in all) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093301.pdf |
| Time | 210 minutes: 150 general and 60 Alabama | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |
| Passing score | Scaled 70 on a 0 to 100 scale, not a raw percentage. Failing means retaking the whole exam | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |
| Fee | $73 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |
| Reciprocity | Reciprocal broker applicants take only the 40 Alabama questions, in 60 minutes, for $53 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/093300.pdf |

## Exam outline

Outlines 093301 (02/2026): national broker outline effective April 1, 2025, and Alabama
outline effective February 1, 2026. The three short tests divide up the full form.
Alabama area I has no broker questions.

| Outline area | Topic | Scored items |
|---|---|---:|
| National I | Property characteristics, legal descriptions and use | 10 |
| National II | Ownership, transfer and recording of title | 8 |
| National III | Property value and appraisal | 10 |
| National IV | Contracts and agency | 15 |
| National V | Real estate practice | 12 |
| National VI | Disclosures and environmental issues | 9 |
| National VII | Financing and settlement | 8 |
| National VIII | Math calculations | 8 |
| Alabama I | Purpose of license law and role of the Commission | 0 |
| Alabama II | Licensing requirements | 6 |
| Alabama III | License status | 2 |
| Alabama IV | Broker licenses, company licenses and place of business | 6 |
| Alabama V | Recovery Fund | 1 |
| Alabama VI | Disciplinary actions and process | 3 |
| Alabama VII | Estimated closing statement | 2 |
| Alabama VIII | Trust funds | 3 |
| Alabama IX | RECAD | 5 |
| Alabama X | Violations which may result in disciplinary actions | 12 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-al/sources.md) give the
source of each question. Of 120 practice questions, 32 use national questions with
Alabama overrides and 88 are new. The [editable
rows](../../tools/realestatebroker/states/al.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Next check

Recheck the law before October 1, 2028, when Act 2025-379 takes effect, and whenever
Pearson VUE posts a new outline.

## Questions added from sibling state banks

`data/universal/realestatebroker-al.json` lists 80 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 120 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRAL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
