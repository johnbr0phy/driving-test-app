# Idaho Real Estate Broker exam (accessed 2026-12-22)

This is the Idaho row of `realestatebroker`. The form follows the topic counts of the
Pearson VUE content outlines for the national and Idaho parts of the broker exam.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Idaho Real Estate Commission, at the Division of Occupational and Professional Licenses (DOPL) | https://dopl.idaho.gov/rec/rec-statutes-rules-and-guidance/ |
| Exam name | Idaho real estate broker exam, national/general and Idaho state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091300.pdf |
| Who takes it | Applicants for an associate broker or designated broker license | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091300.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/id/realestate.html |
| Questions | 130 scored: 80 national and 50 Idaho | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091306.pdf |
| Pretest questions | 5 national and 5 to 10 Idaho, not scored | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091306.pdf |
| Time | 4 hours: 150 minutes national and 90 minutes Idaho | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091300.pdf |
| Passing score | Scaled score of 75 on a 0 to 100 scale, not a percentage correct | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091300.pdf |
| Fee | $83 for each attempt | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091300.pdf |

## Exam outline

Handbook #091300 is dated July 2024. Outlines #091306 are dated 04/2025: the national broker
outline took effect April 1, 2025, and the Idaho outline July 15, 2017. The Idaho outline
gives percentages, turned here into items out of 50. Pretest questions and the scaled score
are not modelled. The three short tests divide up the full form.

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
| Idaho | Duties and powers of the Real Estate Commission (4%) | 2 |
| Idaho | Licensing requirements (4%) | 2 |
| Idaho | License law and rules (30%) | 15 |
| Idaho | Brokerage representation, agency law (20%) | 10 |
| Idaho | Calculations and closing costs (10%) | 5 |
| Idaho | Idaho principles and practices (12%) | 6 |
| Idaho | Brokerage management, broker only (20%) | 10 |

## Law used

Idaho Code is cited to the Legislature's chapter PDFs of July 1, 2026. Only one license law
section was amended in 2026 (54-2012), and no question rests on it. The Commission's rules
are IDAPA 24.37.01, in the text effective July 1, 2025. The Commission says it is not
engaged in rulemaking for 2026-2027. No notice of a replacement exam was found.

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-id/sources.md)
give the source of each question. Of 130 practice questions, 27 use national questions
with Idaho overrides and 103 are new. The
[editable rows](../../tools/realestatebroker/states/id.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-id.json` lists 70 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRID-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
