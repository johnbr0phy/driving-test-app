# Delaware Real Estate Broker exam (accessed 2026-12-22)

This is the Delaware row of `realestatebroker`. The form follows the scored topic counts
of the Pearson VUE national broker outline and the Delaware outline, broker-only section
included.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Delaware Real Estate Commission, at the Division of Professional Regulation | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Exam name | Delaware real estate broker exam, general and state parts | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Test company | Pearson VUE | https://www.pearsonvue.com/us/en/de/realestate.html |
| Questions | 130 scored: 80 national and 50 Delaware | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090802.pdf |
| Pretest questions | 5 national and 10 Delaware, not scored | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090802.pdf |
| Time | Four hours for the whole exam; no split by part is published | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Passing score | Scaled score of 70 on a scale of 0 to 100, not a percentage correct | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Retakes | Only the failed part, within one year of finishing the pre-licensing education; after 3 failed attempts the course is retaken | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Fee | $88 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |
| Licensed elsewhere | Only the Delaware part, with a waiver of the general part from Pearson VUE | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf |

## Exam outline

Handbook #090800 is dated January 2026 and the outlines #090802 April 2025. The national
broker outline took effect April 1, 2025. The Delaware outline took effect June 1, 2020
and gives brokers ten questions that salespersons do not get. The three short tests
divide up the full form.

| Outline area | Topic | Scored items |
|---|---|---:|
| National | Property characteristics, legal descriptions and use | 10 |
| National | Ownership, transfer and recording of title | 8 |
| National | Property value and appraisal | 10 |
| National | Contracts and agency | 15 |
| National | Real estate practice | 12 |
| National | Disclosures and environmental issues | 9 |
| National | Financing and settlement | 8 |
| National | Real estate math calculations | 8 |
| Delaware | Duties and powers of the Commission | 4 |
| Delaware | Licensing requirements | 3 |
| Delaware | Statutory requirements governing licensees | 17 |
| Delaware | Additional state topics | 16 |
| Delaware | Broker only | 10 |

## Sources and state mapping

The [item
references](../../tools/realestatebroker/states/realestatebroker-de/sources.md) give the
source of each question. Of 130 practice questions, 10 use national questions with
Delaware overrides and 120 are new. The [editable
rows](../../tools/realestatebroker/states/de.json) identify the source of each inherited
item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

Recheck in 2027: 24 Del. C. § 2902 gains a new text on February 26, 2027 that brings
wholesaling into real estate services, and parts of the landlord-tenant code change on
March 9, 2027.

## Questions added from sibling state banks

`data/universal/realestatebroker-de.json` lists 70 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 130 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRDE-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
