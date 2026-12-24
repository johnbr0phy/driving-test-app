# North Carolina pesticide applicator Core exam (accessed 2026-12-22)

This is the North Carolina row of `pesticide`. It follows the Core exam that the North Carolina Department of Agriculture and Consumer Services (NCDA&CS) gives for a pesticide license. The category exams are outside this bank. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | NCDA&CS Structural Pest Control and Pesticides Division, for the North Carolina Pesticide Board | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/licensing-and-certification/exam |
| Exam | Pesticide Core exam, given in person by NCDA&CS or online with third-party proctoring (Everblue) | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/online-exam-guidelines |
| Format | Closed book | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/online-exam-guidelines |
| Number of questions | Not published by the state. Tigertest uses a 100-question practice exam | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/licensing-and-certification/exam |
| Time | No time limit is published for the Core exam | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/licensing-and-certification/exam |
| Passing score | Grade 70 | http://reports.oah.state.nc.us/ncac/title%2002%20-%20agriculture%20and%20consumer%20services/chapter%2009%20-%20food%20and%20drug%20protection/subchapter%20l/subchapter%20l%20rules.pdf |
| State rules | All Core exams after July 1, 2025 include questions on the updated North Carolina rules | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/licensing-and-certification/exam |
| Languages | Core exam offered in English and Spanish | https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/licensing-and-certification/exam |

The exam page has no date. It says testers at an in-person session receive "the full four hours". That covers the whole session, so it is not shown as a Core time limit. An extension county page seen in earlier research gave 100 questions. That figure was not confirmed with the state, so the 100-question form is a practice choice and not an official count.

## Written exam outline

[02 NCAC 09L .0531(a) and (b)](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/nc-pesticide-regulation-just-the-changes/open/download?attachment) adopts the federal core standards in 40 CFR 171.103 for every license category. The state publishes no weights and no state-law percentage. The practice counts below are Tigertest's choice.

| Category | Subject | Core standard | Official share | Practice items |
|---|---|---|---|---:|
| `pestNCLicense` | North Carolina Licensing & Certification | Laws and regulations (state) | Not published | 9 |
| `pestNCSupervise` | North Carolina Supervision of Noncertified Applicators | Responsibilities of supervisors of noncertified applicators; laws and regulations (state) | Not published | 9 |
| `pestNCRules` | North Carolina Records, Storage & Application Rules | Laws and regulations (state); stewardship | Not published | 12 |
| `pestLaws` | Federal Pesticide Laws | Laws and regulations (federal) | Not published | 5 |
| `pestLabel` | Labels & Labeling | Label and labeling comprehension | Not published | 10 |
| `pestMgmt` | Pests & Pest Management | Pests | Not published | 8 |
| `pestForm` | Pesticides & Formulations | Pesticides | Not published | 8 |
| `pestHazard` | Pesticide Hazards & First Aid | Safety | Not published | 10 |
| `pestPpe` | Personal Protective Equipment | Safety | Not published | 7 |
| `pestEnv` | Pesticides in the Environment | Environment; stewardship | Not published | 9 |
| `pestStore` | Transport, Storage, Disposal & Spills | Safety; environment | Not published | 5 |
| `pestApply` | Equipment, Calibration & Application | Equipment; application methods | Not published | 8 |

The North Carolina items follow what the exam page names as tested: the state's [summary of the regulation changes](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/nc-pesticide-regulation-summary-of-changes/open/download?attachment) and [the changed rules themselves](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/nc-pesticide-regulation-just-the-changes/open/download?attachment). They add licensing, records, storage and enforcement rules from the Pesticide Law and the division's own forms.

## Law in force

- [North Carolina Pesticide Law of 1971, G.S. Chapter 143, Article 52](https://www.ncleg.gov/EnactedLegislation/Statutes/PDF/ByArticle/Chapter_143/Article_52.pdf), PDF dated November 6, 2026.
- [02 NCAC 09L, Pesticide Section rules](http://reports.oah.state.nc.us/ncac/title%2002%20-%20agriculture%20and%20consumer%20services/chapter%2009%20-%20food%20and%20drug%20protection/subchapter%20l/subchapter%20l%20rules.pdf), PDF dated November 13, 2024. It includes the amendments effective November 1, 2024.
- [NC Pesticide Regulations, Just the Changes (Final)](https://www.ncagr.gov/divisions/structural-pest-control-and-pesticides/pesticide/nc-pesticide-regulation-just-the-changes/open/download?attachment), PDF dated July 7, 2025. It prints the rules amended effective November 1, 2024: .0503 to .0507, .0512, .0522, .0531, .1002, .1003, .1102, .1103, .1105, .1109, .1303, .1305 and .1402.

The full rules PDF opens only over http, so questions cite the NCDA&CS documents that print the same rule. Two of those are older than the 2024 amendments: the storage inspection form (REV 01/19) and the bulk storage sheet (2009). Rules .1901(7) and .1905(e) were compared with the full rules PDF, and the figures used (500 gallons, 4,000 pounds, 50 feet and 100 feet) are unchanged. The chemigation booklet (2003) matches rule .2003(c) on the air gap.

No question rests on a proposed rule or on a law that changes on January 1, 2027. Fees are left out.

## Sources and state mapping

The [item references](../../tools/pesticide/states/pesticide-nc/sources.md) document the source of each question. Of 100 practice questions, 31 use national sources with state-specific overrides and 69 are new. The [editable rows](../../tools/pesticide/states/nc.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py pesticide`.

## Questions added from the national bank

`data/universal/pesticide-nc.json` lists 100 questions of `data/pesticide-applicator-questions.json` by ID, which brings the practice bank to 200. The full-length practice exam keeps its 100 questions: the added ones (ids `PESTNC-X...`) are in the training sets and in the three short tests, which split all 200. They cover all nine shared topics. The file also names the 100 national questions left out and why (17 already adapted here, 4 that repeat a North Carolina question or miss its rules, 18 not read for this state, 6 read for this state and judged not to fit, 6 too close to another question in the list, 7 dropped to reach exactly 200, 42 older ones passed over for newer ones). The independent state-fit review of the list is recorded in its `review` field; while that is null the list is unreviewed.
