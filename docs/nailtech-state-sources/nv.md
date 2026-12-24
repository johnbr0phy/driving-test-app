# Nevada nail technologist theory and state law tests (accessed 2026-12-22)

State version `nailtech-nv` of `nailtech`. Nevada calls the licensee a nail technologist. The form follows Nevada's own Pearson VUE outline, not the NIC outline. It combines two separate computer tests: theory and state law. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Nevada State Board of Cosmetology | https://www.nvcosmo.com/theory-test |
| Vendor | Pearson VUE | https://www.pearsonvue.com/us/en/nv/cosmetology.html |
| Bulletin | Nevada candidate handbook, publication 202900, stamped rev 02/2026 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Theory test | NV-NT, 60 questions: 50 scored and 10 unscored pretest | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Theory time | 1 hour 30 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| State law test | NV-LAW, a separate test with 25 scored questions and no pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf and https://www.nvcosmo.com/state-law-test |
| State law time | 30 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Passing score | 75% on each test. NAC 644A.290 also sets at least 75% for theory | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf and https://www.nvcosmo.com/state-law-test |
| Languages | English, Spanish, Vietnamese, Korean and Simplified Chinese. Translated exams have no pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Practical exam | Nevada also has a practical exam. It is not modelled | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |

No notice of a new vendor or outline was seen on these pages on December 22, 2026.

## Scored blueprint

Pearson VUE handbook, content outline for nail technologist, PDF pages 11 and 12. The outline gives a range for each subject. The practice counts are Tigertest's choice inside those ranges, for 50 theory questions.

| Category | Subject | Official share | Practice items | Practice share |
|---|---|---:|---:|---:|
| `nvNailSafety` | Rules, Regulations, and Safety | 30-40% | 18 | 36% |
| `nvNailStructure` | Nail Structure and Nail Analysis | 15-20% | 9 | 18% |
| `nvNailServices` | Professional Services | 30-40% | 16 | 32% |
| `nvNailEnhance` | Nail enhancements | 12-18% | 7 | 14% |
| `nvLaw` | Nevada State Law | Separate test | 25 | |

The handbook says there is no content outline for the state law test. The mix of law questions is Tigertest's choice from NRS 644A and NAC 644A. Nevada's sanitation rules (NAC 644A.705 to 644A.780) are mostly under theory safety.

Practice uses `passPct` 75, over 75 questions. On the real exam each test needs 75% on its own.

## Law in force

- [Nevada Revised Statutes, Chapter 644A](https://www.leg.state.nv.us/NRS/NRS-644A.html), revised April 15, 2026.
- [Nevada Administrative Code, Chapter 644A](https://www.leg.state.nv.us/NAC/NAC-644A.html), revised April 13, 2026.
- [Approved Regulation, LCB File No. R021-26](https://c13d79bc-ed41-40cf-89ca-4d170ab6500e.filesusr.com/ugd/505bd6_7c488dbd37a04d0fa57e0b2582f93d5e.pdf), filed April 29, 2026. It amends NAC 644A after that revision. Section 4 sets a nail technologist's apprentice's hours at 1,000 in nail services, 100 in infection control and 100 in cosmetology law. Section 5 says who supervises a salon that offers only nail services. Section 13 covers towels and single-use supplies. Section 14 revises the fine schedule. The PDF prints the regulation first, then the older chapter text (revised date 10-24), so the regulation controls where they differ.
- The questions cite the enrolled bills and the regulation PDF, which are fixed documents, rather than the posted chapters.

## Question sources

The editable file `tools/nailtech/states/nv.json` maps 6 existing questions by `nationalId` to `tools/nailtech/national.json` and holds 69 items written for this form. 42 of the 75 rest on Nevada law or Board regulations. A national question is reused only when the national source review holds its citation and it is true in Nevada.

The [source list](../../tools/nailtech/states/nailtech-nv/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 10 unscored pretest questions of the theory test.
- The Nevada practical exam.
- Two law topics, food sales in a salon (NRS 644A.630) and the criminal penalty (NRS 644A.950). No fixed document that prints them was found.

## Questions added from other state banks

`data/universal/nailtech-nv.json` lists 125 general questions of 35 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILNV-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
