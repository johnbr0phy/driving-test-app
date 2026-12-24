# Nebraska Real Estate Broker exam (accessed 2026-12-22)

This is the Nebraska row of `realestatebroker`. The form follows the scored counts of
the Pearson VUE national broker outline and the Nebraska broker outline.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Nebraska Real Estate Commission (State Real Estate Commission in the statutes) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092800.pdf |
| Exam name | Nebraska real estate broker exam, national and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092800.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/ne/realestate.html |
| Questions | 130 scored: 80 national and 50 Nebraska | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092801.pdf |
| Unscored questions | 5 national and 5 to 10 Nebraska in the outlines; the handbook table says 5 to 10 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092801.pdf |
| Time | 4 hours: 2.5 hours national and 1.5 hours Nebraska | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092800.pdf |
| Passing score | 75% on each part (60 of 80 national and 38 of 50 Nebraska) | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092800.pdf |
| Retake | A broker candidate who fails must retake the entire test | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/092800.pdf |
| Exam fee | $150, paid to the Commission (fee schedule updated January 2026) | https://nrec.nebraska.gov/sites/default/files/doc/Commission/fees.pdf |

An old Commission page and a January 2019 PSI handbook still surface in searches and
describe a broker simulation exam. The current handbook lists only the 80 and 50 item
exam. The Commission exam sheet, updated June 2026, sends candidates to Pearson VUE:
https://nrec.nebraska.gov/sites/default/files/doc/Application/examinationprocess.pdf

## Exam outline

Outlines 092801 (April 2025): national broker outline effective April 1, 2025, and
Nebraska broker outline effective September 1, 2023. The Nebraska outline gives
licensing 7 to 8 items and requirements governing licensees 17 to 18; this form uses 7
and 18. The three short tests divide up the full form.

| Outline area | Topic | Scored items |
|---|---|---:|
| National I | Real property characteristics, legal descriptions and use | 10 |
| National II | Ownership, transfer and recording of title | 8 |
| National III | Property value and appraisal | 10 |
| National IV | Contracts and agency | 15 |
| National V | Real estate practice | 12 |
| National VI | Property disclosures and environmental issues | 9 |
| National VII | Financing and settlement | 8 |
| National VIII | Math calculations | 8 |
| Nebraska I | Duties and powers of the Commission | 5 |
| Nebraska II | Licensing | 7 |
| Nebraska III | Requirements governing licensees | 18 |
| Nebraska IV | Agency | 15 |
| Nebraska V | Additional topics | 5 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-ne/sources.md) give the
source of each question. Of 130 practice questions, 8 use national questions with
Nebraska overrides and 122 are new. The [editable
rows](../../tools/realestatebroker/states/ne.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-ne.json` lists 70 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRNE-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
