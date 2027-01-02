# California Qualified Applicator core exam (accessed 2027-01-02)

State version `pesticide-ca` of `pesticide`. It covers the core exam of the California Department of Pesticide Regulation (DPR), titled "R - Laws, Regulations, and Basic Principles of Safe and Effective Pesticide Use (Core Exam)". Applicants for the Qualified Applicator Certificate (QAC), the Qualified Applicator License (QAL) and the pest control aircraft pilot certificates take it. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | California Department of Pesticide Regulation | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Vendor | PSI, computer based, scheduled after DPR has the application and payment | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Exam information sheet | Undated, PSI site list updated 8/1/2023 | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Outline | Exam Knowledge Expectations, core exam, undated, 11 pages | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/knowledge_cat_r.pdf |
| Question count | Not published | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Time | Not published | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Passing score | 70 percent | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf and 3 CCR 6504(c), https://www.cdpr.ca.gov/laws-and-regulations/california-code-of-regulations-title-3-food-and-agriculture-division-6-pesticides-and-pest-control-operations/chapter-3-pest-control-operations/ |
| Exam fee | $115 for each exam | https://www.cdpr.ca.gov/wp-content/uploads/2025/03/exam_info.pdf |
| Content rule | California pesticide laws and regulations, and the federal core standards in 40 CFR 171.103(c) | 3 CCR 6504(b)(1), https://www.cdpr.ca.gov/laws-and-regulations/california-code-of-regulations-title-3-food-and-agriculture-division-6-pesticides-and-pest-control-operations/chapter-3-pest-control-operations/ |
| Category exam | A QAC or QAL also needs at least one category exam. It is not modelled | 3 CCR 6504(b)(2), https://www.cdpr.ca.gov/laws-and-regulations/california-code-of-regulations-title-3-food-and-agriculture-division-6-pesticides-and-pest-control-operations/chapter-3-pest-control-operations/ |

## Practice blueprint

The outline lists what to know, chapter by chapter, from two books: The Safe and Effective Use of Pesticides (2016) and DPR's Laws and Regulations Study Guide (3rd edition, 2020). It gives no weights. The 100-question length and the counts below are Tigertest's choice, spread over every chapter, and are never presented as official.

| Category | Label | Outline area | Practice items |
|---|---|---|---:|
| `pestCALicense` | California: Agencies, Licensing and Businesses | Laws guide: Introduction, Chapter 3 and Pest Control Business license | 12 |
| `pestCAPermits` | California: Labels and Restricted Materials | Laws guide: Chapters 1 and 2 | 10 |
| `pestCAWork` | California: Pest Control Work Requirements | Laws guide: Chapter 4 | 10 |
| `pestCASafety` | California: Handler and Fieldworker Safety | Laws guide: Chapters 5 and 6 | 12 |
| `pestCAEnviro` | California: Protecting the Environment | Laws guide: Chapter 7 | 6 |
| `pestMgmt` | Pest Management & Identification | Safe and Effective Use: Chapters 1 and 2 | 6 |
| `pestForm` | Pesticides & Formulations | Safe and Effective Use: Chapter 3 | 5 |
| `pestLabel` | Pesticide Labels | Safe and Effective Use: Chapter 11 | 5 |
| `pestHazard` | Human Hazards & First Aid | Safe and Effective Use: Chapters 5 and 12 | 7 |
| `pestPpe` | Personal Protective Equipment | Safe and Effective Use: Chapter 6 | 4 |
| `pestEnv` | Environmental Hazards & Drift | Safe and Effective Use: Chapters 4 and 10 (drift) | 6 |
| `pestStore` | Storage, Spills & Fires | Safe and Effective Use: Chapters 7 and 12 | 5 |
| `pestApply` | Equipment, Calibration & Mixing | Safe and Effective Use: Chapters 8, 9 and 10 | 12 |

The counts are for the full practice exam. The practice bank has 200 questions: those 100, another 50 on California rules, and 50 chosen from the national bank by ID (`data/universal/pesticide-ca.json`). California rules make up 100 of the 200. Training set 1, the free set, holds all 100 in two named parts. The dashboard has nine steps: five training steps, three short tests and the full exam. Practice uses `passPct` 70.

## Law in force

- [3 CCR Division 6](https://www.cdpr.ca.gov/laws-and-regulations/california-code-of-regulations-title-3-food-and-agriculture-division-6-pesticides-and-pest-control-operations/), as posted by DPR and read again January 2, 2027. The questions cite chapters 1 to 4.
- DPR's [list of proposed and adopted regulations](https://www.cdpr.ca.gov/laws-and-regulations/proposed-and-recently-adopted-regulations/), read January 2, 2027. The last adopted rules with a listed date took effect July 1, 2026. Four proposals could change questions when adopted: DPR 26-001 (treated seeds), 26-002 (enforcement response), 26-004 (service container labels) and 26-005 (decontamination sites).
- DPR's [notice of new laws](https://www.cdpr.ca.gov/2026/12/17/new-laws-on-the-horizon-what-you-need-to-know/), read January 2, 2027. AB 1864 brings private schools with six or more pupils into the schoolsite rules from December 31, 2026. AB 1440 keeps cholinesterase monitoring in force through January 1, 2030.
- [DPR Laws and Regulations Study Guide](https://www.cdpr.ca.gov/wp-content/uploads/2025/01/laws_regs_study_guide.pdf), 3rd edition, 2020. It is cited only for agency roles, which licenses need an exam, county registration and the PRESCRIBE database. Where it differs from the current regulations, the regulations were used.
- The Food and Agricultural Code site (leginfo.legislature.ca.gov) refuses automated reads. DPR's [partial reprint](https://www.cdpr.ca.gov/wp-content/uploads/2024/11/FAC_changed_pages.pdf) of January 2022 was read for orientation only. No question cites it.

## Question sources

The editable file `tools/pesticide/states/ca.json` takes some questions from `tools/pesticide/national.json` by `nationalId` and holds the rest itself. A national question is used only when its citation is saved and it is true in California.

The [first source list](../../tools/pesticide/states/pesticide-ca/sources.md) backs 82 questions. The [second list](../../tools/pesticide/states/pesticide-ca/round2/sources.md) backs the other 68: the 50 added on 2027-01-02, and replacements for first-round questions that were guessable or cited ohioline.osu.edu, which often refuses GitHub's checker.

## Not modelled

- The category exams (A to M, and Subcategory Q) and the separate private applicator exam.
- PFAS disclosure (AB 1603, 2026) and any regulation DPR has only proposed.
- Fees and the exam's own procedures.
