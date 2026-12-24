# Alabama esthetician theory exam (accessed 2026-12-22)

State version `esthetician-al` of `esthetician`. Alabama uses the PSI National Esthetician Theory test. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic weights, the same six domains the California, Colorado, Kentucky and Michigan versions use, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Alabama Board of Cosmetology and Barbering | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Vendor | PSI (PSI account alcos) | https://test-takers.psiexams.com/alcos |
| Exam name | PSI National Esthetician Theory test | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Bulletin | Alabama Esthetician Test Taker Guide, ESTHETICIAN V1.1 EFF 6/18/26 (bulletin 11425 is the same file) | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Questions | 85 total, 75 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Passing score | At least 70% | https://test-takers.psiexams.com/api/content/bulletin/11428 and 250-X-6-.01(6) |
| Fees | Written $75, practical $130, paid to the Board | https://www.aboc.alabama.gov/exams/exam-requirements-fees |
| Retakes | As soon as the last result is released, within 24 months of the original application (250-X-6-.01(3) and (4)) | https://www.aboc.alabama.gov/sites/default/files/2026-10/RulesAndRegsDocument10152026.docx |
| State law section | None. The outline has no Alabama law domain. It names federal safety regulations (OSHA, EPA, FDA) under Safety. | https://test-takers.psiexams.com/api/content/bulletin/11428 |
| Practical exam | Alabama also requires the PSI National Esthetician Practical test, about 85 minutes, 70% to pass. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/11428 |

Neither the guide nor the Board's exam page announces a replacement test.

## Scored blueprint

PSI Alabama Esthetician Test Taker Guide, V1.1 effective 6/18/26, pages 10 to 13 (content outline), fetched 2026-12-22. The outline gives percentages of the 75 scored questions. As items they are 30, 14.25, 12.75, 2.25, 4.5 and 11.25. The form rounds them as the other versions of the same PSI outline do, so the counts add to 75.

| Domain | PSI weight | Scored items |
|---|---:|---:|
| Safety and infection control | 40% | 30 |
| Client consultation and skin analysis | 19% | 14 |
| Skin care | 17% | 13 |
| Makeup | 3% | 2 |
| Eyelash and eyebrow | 6% | 5 |
| Hair removal | 15% | 11 |
| Total | 100% | 75 |

Practice uses `passPct` 70, which is 53 of 75.

## Alabama law

- Ala. Admin. Code r. 250-X-3-.02, Health and Public Safety Standards, amended effective October 15, 2026. https://admincode.alaleg.gov/api/rule/250-X-3-.02
- Ala. Admin. Code r. 250-X-7-.05, Environment (mobile salons), effective December 13, 2021. https://admincode.alaleg.gov/api/rule/250-X-7-.05
- Code of Alabama 34-7B-1 to 34-7B-94 and Admin. Code 250-X-1 to 250-X-7, Board edition with amendments through October 15, 2026, linked from https://www.aboc.alabama.gov/about/law. https://www.aboc.alabama.gov/sites/default/files/2026-10/RulesAndRegsDocument10152026.docx
- The Board publishes that edition only as a Word file, which the evidence check cannot open. The questions cite the state's own PDF of each rule instead. The October 2026 health and safety standards replaced shorter ones, so older copies of the rules are not a source.
- The 15 Alabama questions use the health and safety standards and the mobile salon rule. They sit in the PSI domains and are not a law section.

## Question sources

The editable file `tools/esthetician/states/al.json` maps 27 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 48 separate items. 15 of those rest on Alabama Board rules. A national question is reused only when the national source review holds its citation and the answer is true in Alabama. 24 of the linked questions carry their own wording in `al.json`. The general items share facts and sources with the other PSI versions and had every cited passage opened again on 2026-12-22. They rest on OSHA and FDA rules on govinfo.gov, OpenStax, MedlinePlus, American Academy of Dermatology and American Academy of Ophthalmology pages, public vocational textbooks and open access journal articles. The PSI guide supplies the outline and format. Its listed commercial textbooks were not used to write questions.

The [source list](../../tools/esthetician/states/esthetician-al/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 10 unscored experimental questions.
- The PSI National Esthetician Practical test.
- Alabama licensing law (hours, fees, renewal, inspections), because the theory outline does not test it.

## Questions added from other state banks

`data/universal/esthetician-al.json` lists 125 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHAL-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
