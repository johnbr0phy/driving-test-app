# Kansas esthetics written theory exam (accessed 2026-12-22)

State version `esthetician-ks` of `esthetician`. The Kansas Board of Cosmetology uses National Testing Network. This form follows the outline of the Esthetics Written Theory Exam, Kansas's own outline and not the NIC one. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Kansas Board of Cosmetology | https://www.kansas.gov/kboc/public-documents/docs/COS-PRO/law-book.pdf |
| Vendor | National Testing Network (Ergometrics) | https://cosmetologykansas.com/handbooks.cfm |
| Bulletin | Kansas Esthetics Exam Candidate Information Bulletin, revision July 2026 | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Theory exam | 100 multiple-choice questions, four choices each | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Theory time | 2 hours | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Passing score | 75% on each written exam. K.A.R. 69-1-4 also sets at least 75% for the written examination | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf and https://www.kansas.gov/kboc/public-documents/docs/COS-PRO/law-book.pdf |
| Language | English only | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Fee | $75 for each exam and each retest | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| State law share | 25% of the theory exam | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Second exam | A separate Written Practical Exam: 125 multiple-choice questions, 2 hours, 75% to pass. Both exams are required. It is not modelled | https://s3-us-west-2.amazonaws.com/ergontn-public/cos-ks/handbooks/esthetician-2026-07-01.pdf |
| Statutes | K.S.A. 65-1901 to 65-1912 and 65-1928 | https://www.kansas.gov/kboc/public-documents/docs/COS-PRO/law-book.pdf |
| Rules | K.A.R. 69 (board rules) and K.A.R. 28-24 (infection control) | https://www.kansas.gov/kboc/public-documents/docs/COS-PRO/law-book.pdf and https://www.kansas.gov/kboc/public-documents/docs/infection-control-regulations.pdf |

The bulletin gives 100 questions and does not mention unscored ones for this exam. No newer bulletin or notice of a new vendor was on the vendor's handbook page on December 22, 2026.

## Blueprint

Candidate Information Bulletin, Written Theory Exam Detailed Content: Esthetics, pages 13 and 14. The practice counts are the bulletin's percentages of 100 questions.

| Category | Subject | Official share | Practice items |
|---|---|---:|---:|
| `ksEstLaw` | Kansas State General Laws, Rules and Regulations | 25% | 25 |
| `ksEstSafety` | Safety, Sanitation & Infection Control | 40% | 40 |
| `ksEstTools` | Implements, Tools & Equipment | 6% | 6 |
| `ksEstChemistry` | Product Knowledge & Chemistry | 6% | 6 |
| `ksEstAnatomy` | Anatomy & Physiology | 2% | 2 |
| `ksEstServices` | Skin Care & Services | 21% | 21 |
| Total | | 100% | 100 |

The bulletin lists subtopics without counts. The mix inside each subject is Tigertest's choice.

## Law in force

- The board's law book carries an "as of November 12, 2021" cover date in a PDF modified October 10, 2025. K.S.A. 65-1901 to 65-1909, 65-1912 and 65-1928 were compared with the Revisor of Statutes text on 2026-12-22 ([65-1912](https://ksrevisor.gov/statutes/chapters/ch65/065_019_0012.html)); the [cosmetology source map](../cosmetology-state-sources/ks.md) records its own comparison.
- 65-1904a differs: a later amendment adds long-term care wording to the off-site exemption. The points used here (where off-site services may be given, 60 days, one year) are the same in both.
- 65-1901 and 65-1928 were amended in 2022 to exempt threading in some cases. No question rests on threading or on those sections.
- 2025 House Bill 2338 amends K.S.A. 65-1958, on body art permits only. 2026 House Bill 2760, an esthetics licensure compact, is marked as died on the legislature's bill page. No question rests on either.
- A search on 2026-12-22 found no later amendment of the cited K.A.R. 28-24 or 69 rules.
- The questions cite the law book and the infection control PDF, which are fixed documents, rather than the Revisor's pages.

## Question sources

The editable file `tools/esthetician/states/ks.json` maps 12 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 88 separate items. 48 of those rest on Kansas statutes or rules. A national question is reused only when the national source review holds its citation and it is true in Kansas.

The [source list](../../tools/esthetician/states/esthetician-ks/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The separate Written Practical Exam.
- The bulletin's sample questions, which were not used.
- Paraffin wax machines, tweezers as a tool subject, skin cancer, microcurrent and removal of product from containers, which the outline names without counts. No question covers them.

## Questions added from other state banks

`data/universal/esthetician-ks.json` lists 100 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHKS-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
