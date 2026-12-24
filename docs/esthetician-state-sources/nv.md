# Nevada esthetician theory and state law tests (accessed 2026-12-22)

State version `esthetician-nv` of `esthetician`. It follows Nevada's own Pearson VUE outline, not the NIC outline. It combines two separate computer tests: theory and state law. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Nevada State Board of Cosmetology | https://www.nvcosmo.com/theory-test |
| Vendor | Pearson VUE | https://www.pearsonvue.com/us/en/nv/cosmetology.html |
| Bulletin | Nevada candidate handbook, publication 202900, stamped rev 02/2026 | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Theory test | NV-EST, 85 questions: 75 scored and 10 unscored pretest | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Theory time | 1 hour 30 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| State law test | NV-LAW, a separate test with 25 scored questions and no pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf and https://www.nvcosmo.com/state-law-test |
| State law time | 30 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Passing score | 75% on each test. NAC 644A.290 also sets at least 75% for theory | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Languages | English, Spanish, Vietnamese, Korean and Simplified Chinese. Translated exams have no pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Practical exam | Nevada also has a practical exam. It is not modelled | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |

No notice of a new vendor or outline was found by December 22, 2026.

## Scored blueprint

Pearson VUE handbook, content outline for esthetician, pages 9 and 10. The outline gives a range for each subject. The practice counts are Tigertest's choice inside those ranges, for 75 theory questions.

| Category | Subject | Official share | Practice items | Practice share |
|---|---|---:|---:|---:|
| `nvEstSafety` | Rules, Regulations, and Safety | 30-40% | 24 | 32% |
| `nvEstScience` | Esthetic Science and Skin Analysis | 15-20% | 12 | 16% |
| `nvEstFacials` | Facials | 20-25% | 15 | 20% |
| `nvEstHairRemoval` | Hair Removal | 16-20% | 12 | 16% |
| `nvEstMakeup` | Makeup | 10-15% | 8 | 10.7% |
| `nvEstElectricity` | Electricity and Electrotherapy | 5-10% | 4 | 5.3% |
| `nvLaw` | Nevada State Law | Separate test | 25 | |

The handbook says there is no content outline for the state law test. The mix of law questions is Tigertest's choice from NRS 644A and NAC 644A. Nevada's sanitation rules (NAC 644A.705 to 644A.780) are mostly under theory safety.

Practice uses `passPct` 75, over 100 questions. On the real exam each test needs 75% on its own.

## Law in force

- [Nevada Revised Statutes, Chapter 644A](https://www.leg.state.nv.us/NRS/NRS-644A.html), revised April 15, 2026.
- [Nevada Administrative Code, Chapter 644A](https://www.leg.state.nv.us/NAC/NAC-644A.html), revised April 13, 2026.
- [Approved Regulation, LCB File No. R021-26](https://c13d79bc-ed41-40cf-89ca-4d170ab6500e.filesusr.com/ugd/505bd6_7c488dbd37a04d0fa57e0b2582f93d5e.pdf), filed April 29, 2026. It amends NAC 644A after that revision. Section 4 sets new training hours for an esthetician's apprentice (300 for facials, down from 400). Section 5 lets an advanced esthetician supervise a salon where only estheticians practice. Section 12 raises the limit for outside restrooms from 100 to 200 feet. Section 14 revises the fine schedule. The PDF prints the regulation first, then the older chapter text (revised date 10-24), so the regulation controls where they differ.
- The questions cite the enrolled bills and the regulation PDF, which are fixed documents, rather than the posted chapters.

## Question sources

The editable file `tools/esthetician/states/nv.json` maps 18 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 82 separate items. 38 of those rest on Nevada law or Board regulations. A national question is reused only when the national source review holds its citation and it is true in Nevada.

The [source list](../../tools/esthetician/states/esthetician-nv/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 10 unscored pretest questions of the theory test.
- The Nevada practical exam.
- The separate Advanced Esthetician exam (NV-AEST) in the same handbook.
- Disincrustation, which the Facials outline names. No open source that states it plainly was found.

## Questions added from other state banks

`data/universal/esthetician-nv.json` lists 100 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHNV-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
