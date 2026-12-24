# Nevada Cosmetologist theory and state law tests (accessed 2026-12-22)

This is the Nevada row of `cosmetology`. It follows Nevada's own Pearson VUE outline, not the NIC outline. It combines two separate tests: theory and state law. The practical exam is outside this bank. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Nevada State Board of Cosmetology | https://www.nvcosmo.com/theory-test |
| Vendor | Pearson VUE | https://www.pearsonvue.com/us/en/nv/cosmetology.html |
| Theory test | 100 scored questions and 20 unscored pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Theory time | 2 hours | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| State law test | A separate test with 25 scored questions and no pretest questions | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| State law time | 30 minutes | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Passing score | 75% on each test. NAC 644A.290 also sets at least 75% for theory | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |
| Languages | English, Korean, Spanish, Vietnamese and Simplified Chinese | https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf |

The handbook is stamped rev 02/2026, and Pearson VUE's Nevada page links to it. Its quick-reference page still prints October 2024. The board's theory page links the [older October 2024 edition](https://www.nvcosmo.com/_files/ugd/f6c339_3d1cd9bdac844a85b9830776a51c6cbc.pdf), which has the same cosmetologist ranges. No notice of a new vendor or outline was found by December 22, 2026.

## Written exam outline

[Pearson VUE handbook, content outline for cosmetologist](https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/202900.pdf). The outline gives a range for each subject. The practice counts are Tigertest's choice inside those ranges, for 100 theory questions.

| Category | Subject | Official share | Practice items |
|---|---|---:|---:|
| `nvSafety` | Rules, Regulations and Safety | 27-32% | 28 |
| `nvTrichology` | Trichology | 5-8% | 5 |
| `nvShampoo` | Shampoo and Scalp Analysis | 4-6% | 4 |
| `nvStyling` | Styling | 5-8% | 5 |
| `nvCutting` | Haircutting | 9-11% | 9 |
| `nvColor` | Haircolor and Lightening | 13-15% | 14 |
| `nvWaving` | Permanent Waving | 12-14% | 12 |
| `nvRelaxing` | Chemical Straightening and Relaxing | 12-14% | 12 |
| `nvSkin` | Esthetics | 5-7% | 5 |
| `nvNails` | Nails | 5-7% | 6 |
| `nvLaw` | Nevada State Law | Separate test | 25 |

The handbook says there is no content outline for the state law test. The mix of law questions is therefore Tigertest's choice from NRS 644A and NAC 644A. The [board's law test page](https://www.nvcosmo.com/state-law-test) gives the same 25 questions and 75% pass mark. Nevada's sanitation rules (NAC 644A.705 to 644A.805) are mostly tested under theory safety. [Approved Regulation R021-26](https://c13d79bc-ed41-40cf-89ca-4d170ab6500e.filesusr.com/ugd/505bd6_7c488dbd37a04d0fa57e0b2582f93d5e.pdf), filed April 29, 2026, amended some of the rules behind these questions. The bank follows the amended text.

## Law in force

- [Nevada Revised Statutes, Chapter 644A](https://www.leg.state.nv.us/NRS/NRS-644A.html), revised April 15, 2026.
- [Nevada Administrative Code, Chapter 644A](https://www.leg.state.nv.us/NAC/NAC-644A.html), revised April 13, 2026.
- [Approved Regulation, LCB File No. R021-26](https://c13d79bc-ed41-40cf-89ca-4d170ab6500e.filesusr.com/ugd/505bd6_7c488dbd37a04d0fa57e0b2582f93d5e.pdf), filed April 29, 2026. It amends NAC 644A after that revision. Section 12 raises the limit for restrooms outside a salon from 100 to 200 feet from its entrance (NAC 644A.715). Section 14 revises the fine schedule (NAC 644A.860). The PDF prints the regulation first, then the older chapter text (revised date 10-24), so the regulation controls where they differ.

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-nv/sources.md) document the source of each question. Of 125 practice questions, 6 use national sources with state-specific overrides and 119 are new. The [editable rows](../../tools/cosmetology/states/nv.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-nv.json` lists 75 general questions of 30 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 125 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMONV-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
