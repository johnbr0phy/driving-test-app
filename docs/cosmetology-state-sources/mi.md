# Michigan cosmetology theory exam (accessed 2026-12-22)

State version `cosmetology-mi` of `cosmetology`. Michigan uses the PSI National Barber Cosmetology Program exam. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic counts, which are the same ten domains the California version uses, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Michigan Board of Cosmetology, Bureau of Professional Licensing, Department of Licensing and Regulatory Affairs (LARA) | https://www.michigan.gov/lara/bureau-list/bpl/occ/prof/cosmetology |
| Vendor | PSI. The board adopted the National Barber Cosmetology Program exam, developed and scored by PSI, effective November 4, 2022. | https://www.michigan.gov/lara/-/media/Project/Websites/lara/bpl/Cosmetology/Licensing-Info/National-Barber-Cosmetology-Program-NBCP-Examination-FAQs.pdf?rev=5161b5c51c4f4e36928ae3c207ace6db |
| Exam name | PSI National Cosmetology Theory test (PSI account micos, test MI COSMETOLOGY) | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Bulletin | Michigan Cosmetology Test Taker Guide, COSMETOLOGY v1.2 EFF 5/20/26 | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Questions | 110 total, 100 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Passing score | A minimum of 70 points out of 100 | https://test-takers.psiexams.com/api/content/bulletin/648 |
| State law section | None. The outline has no Michigan law domain. | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Practical exam | Michigan also requires the PSI National Cosmetology Practical test, about 235 minutes. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/648 |
| Score validity | A passing score is valid for 1 year from the date it was earned. | https://www.michigan.gov/lara/-/media/Project/Websites/lara/bpl/Cosmetology/Licensing-Info/National-Barber-Cosmetology-Program-NBCP-Examination-FAQs.pdf?rev=5161b5c51c4f4e36928ae3c207ace6db |

## Scored blueprint

PSI Michigan Cosmetology Test Taker Guide, v1.2 effective 5/20/26, pages 10 to 14 (content outline) and page 15 (score reporting), fetched 2026-12-22. The outline gives percentages of 100 scored questions, so each percentage is the item count.

| Domain | PSI weight | Scored items |
|---|---:|---:|
| Safety and infection control | 30% | 30 |
| Client consultation and hair, skin and nail analysis | 19% | 19 |
| Hairstyling | 2% | 2 |
| Haircutting | 3% | 3 |
| Haircoloring | 10% | 10 |
| Chemical texture services | 12% | 12 |
| Skin care | 4% | 4 |
| Eyelash and eyebrow | 4% | 4 |
| Hair removal | 8% | 8 |
| Nail care | 8% | 8 |
| Total | 100% | 100 |

## Michigan law

- Occupational Code, 1980 PA 299, Article 12, MCL 339.1201 to 339.1218. https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-299-1980-12
- Cosmetology General Rules, R 338.2101 to R 338.2195. https://ars.apps.lara.state.mi.us/AdminCode/DownloadAdminCodeFile?FileName=R%20338.2101%20to%20R%20338.2195.pdf (listed at https://ars.apps.lara.state.mi.us/AdminCode/DeptBureauAdminCode?Department=Licensing%20and%20Regulatory%20Affairs&Bureau=Bureau%20of%20Professional%20Licensing)
- The Michigan questions use the health and safety rules: R 338.2101 (definitions of autoclave, blade, disinfectant and wet sanitizer), R 338.2171 (establishment requirements), R 338.2171a (disinfecting and sterilizing), R 338.2171b (patron protection), R 338.2179e (blood spill procedures) and R 338.2179g (prohibitions). They sit in the PSI safety, haircutting, skin care, hair removal and nail care domains.
- Michigan defines "clean" as disinfected or sterilized under R 338.2171a, so the national question on cleaning as soil removal is not reused. National questions that cite a disinfectant standard Michigan does not state (hospital grade, three label claims, label contact time alone) are not reused either.

## Question sources

The editable file `tools/cosmetology/states/mi.json` maps 39 existing questions by `nationalId` to `tools/cosmetology/national.json` and holds 61 questions written for this form. A national question is reused only when the national source review holds its citation and the answer is true in Michigan. After the first blind read, 24 of the linked questions were reworded in `mi.json` to test a harder point from the same subject, each with its own citation in the source list. Of the new questions, 28 rest on the Michigan Cosmetology General Rules. The others rest on federal statutes, regulations and Federal Register notices on cosmetics, California Board publications, a New York State page, MedlinePlus, public vocational guides and open access journal articles. The PSI bulletin supplies the outline and format. Its listed commercial textbooks were not used to write questions.

The [source list](../../tools/cosmetology/states/cosmetology-mi/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 10 unscored experimental questions.
- The PSI National Cosmetology Practical test.
- Michigan licensing law (hours, fees, renewal), because the theory outline does not test it.

## Questions added from other state banks

`data/universal/cosmetology-mi.json` lists 100 general questions of 37 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOMI-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
