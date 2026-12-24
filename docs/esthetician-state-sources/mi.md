# Michigan esthetician theory exam (accessed 2026-12-22)

State version `esthetician-mi` of `esthetician`. Michigan uses the PSI National Esthetician Theory test. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic counts, which are the same six domains the California version uses, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Michigan Board of Cosmetology, Bureau of Professional Licensing, Department of Licensing and Regulatory Affairs (LARA) | https://www.michigan.gov/lara/bureau-list/bpl/occ/prof/cosmetology |
| Vendor | PSI (PSI account micos, test MI ESTHETICIAN) | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Exam name | PSI National Esthetician Theory test | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Bulletin | Michigan Esthetician Test Taker Guide, ESTHETICIAN v1.2 EFF 5/20/26 | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Questions | 85 total, 75 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Passing score | A minimum of 56 points out of 75 | https://test-takers.psiexams.com/api/content/bulletin/642 |
| State law section | None. The outline has no Michigan law domain. Federal safety regulations (OSHA, EPA, FDA) sit under Safety. | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Languages | English, Chinese (simplified), Korean, Portuguese, Spanish and Vietnamese | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Practical exam | Michigan also requires the PSI National Esthetician Practical test, about 85 minutes, 37 of 48 points to pass. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/642 |
| Training hours | 400 hours, or 750 hours for those who begin training on or after July 1, 2024 | https://www.legislature.mi.gov/documents/2023-2024/publicact/pdf/2024-PA-0160.pdf |

## Scored blueprint

PSI Michigan Esthetician Test Taker Guide, v1.2 effective 5/20/26, pages 10 and 11 (content outline and score reporting), fetched 2026-12-22. The outline gives percentages of the 75 scored questions. As items they are 30, 14.25, 12.75, 2.25, 4.5 and 11.25. The form rounds them as the California version of the same PSI outline does, so the counts add to 75.

| Domain | PSI weight | Scored items |
|---|---:|---:|
| Safety and infection control | 40% | 30 |
| Client consultation and skin analysis | 19% | 14 |
| Skin care | 17% | 13 |
| Makeup | 3% | 2 |
| Eyelash and eyebrow | 6% | 5 |
| Hair removal | 15% | 11 |
| Total | 100% | 75 |

Practice uses `passPct` 74, because ceil(0.74 x 75) is 56, the real passing score.

## Michigan law

- Occupational Code, 1980 PA 299, Article 12, MCL 339.1201 to 339.1218.
- MCL 339.1210, esthetician qualifications and permitted services, as amended by 2024 PA 160, effective April 2, 2025. https://www.legislature.mi.gov/documents/2023-2024/publicact/pdf/2024-PA-0160.pdf
- Cosmetology General Rules, R 338.2101 to R 338.2195. https://ars.apps.lara.state.mi.us/AdminCode/DownloadAdminCodeFile?FileName=R%20338.2101%20to%20R%20338.2195.pdf
- The Michigan questions use the health and safety rules: R 338.2101 (definitions of autoclave and disinfectant), R 338.2171 (establishment requirements), R 338.2171a (disinfecting and sterilizing), R 338.2171b (patron protection), R 338.2179e (blood spill procedures) and R 338.2179g (prohibitions). From MCL 339.1210 they use only limits on the services: the stratum corneum limit, galvanic current, the eyebrow tint product and the hair removal tools. They sit in the PSI safety, skin care, makeup, eyelash and eyebrow and hair removal domains.
- Michigan forbids using the same cosmetic pencil on more than one patron (R 338.2179g(1)(f)), so the national question on sharpening a pencil between clients is not reused. R 338.2171a(11) and R 338.2179g(1)(f) treat makeup brushes differently, so no question rests on makeup brushes.
- Michigan defines "clean" as disinfected or sterilized under R 338.2171a, and its definition of an autoclave includes dry-heat sterilizers, so the national questions on cleaning as soil removal and on the autoclave as steam heat are not reused.

## Question sources

The editable file `tools/esthetician/states/mi.json` maps 29 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 46 questions written for this form. A national question is reused only when the national source review holds its citation and the answer is true in Michigan. Eleven of the linked questions are reworded in `mi.json`, to test a harder point of the same subject or to say only what the cited passage says. Of the new questions, 22 rest on the Michigan Cosmetology General Rules or MCL 339.1210. The others rest on OSHA rules, FDA rules and Federal Register notices, California Board consumer guides, its industry bulletin on tinting and its health and safety course, American Academy of Dermatology and American Academy of Ophthalmology pages, the New York esthetics task list, public vocational guides, OpenStax and one open access journal article. The PSI bulletin supplies the outline and format. Its listed commercial textbooks were not used to write questions.

The [source list](../../tools/esthetician/states/esthetician-mi/sources.md) names the source and locator of every question, checked 2026-12-22. No question cites the FDA website, because it answers some automated readers with HTTP 404.

## Not modelled

- The 10 unscored experimental questions.
- The PSI National Esthetician Practical test.
- Michigan licensing law (hours, fees, renewal), because the theory outline does not test it.

## Questions added from other state banks

`data/universal/esthetician-mi.json` lists 125 general questions of 34 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHMI-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
