# Michigan manicurist theory exam (accessed 2026-12-22)

State version `nailtech-mi` of `nailtech`. Michigan uses the PSI National Manicurist Theory test. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic weights, the same four domains the California version uses, and omits the 5 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Michigan Board of Cosmetology, Bureau of Professional Licensing, Department of Licensing and Regulatory Affairs (LARA) | https://www.michigan.gov/lara/bureau-list/bpl/occ/prof/cosmetology |
| Vendor | PSI (account micos) | https://test-takers.psiexams.com/micos |
| Exam name | PSI National Manicurist Theory test | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Bulletin | Michigan Manicurist Test Taker Guide, MANICURIST v1.2 EFF 5/20/26 | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Questions | 65 total, 60 scored and 5 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Passing score | A minimum of 45 points out of 60 (75%) | https://test-takers.psiexams.com/api/content/bulletin/645 |
| State law section | None. The outline has no Michigan law domain. | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Practical exam | Michigan also requires the PSI National Manicurist Practical test, about 90 minutes, 33 of 42 points to pass. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/645 |
| Training hours | The guide notes that Senate Bill 702 raised manicurist training to 600 hours for students who start on or after July 1, 2024. Not tested. | https://test-takers.psiexams.com/api/content/bulletin/645 |

## Scored blueprint

PSI Michigan Manicurist Test Taker Guide, v1.2 effective 5/20/26, pages 10 to 12 (content outline) and page 13 (score reporting), fetched 2026-12-22. The outline gives percentages of the 60 scored questions. They are whole numbers of items only for the first domain, so the other three are rounded to 11, 6 and 13, the split `nailtech-ca` already uses.

| Domain | PSI weight | Scored items |
|---|---:|---:|
| Safety and infection control | 50% | 30 |
| Client consultation and nail analysis | 18% | 11 |
| Skin care | 10% | 6 |
| Nail care | 22% | 13 |
| Total | 100% | 60 |

This is the same PSI national outline as the California form. The Michigan form differs from the national NIC bank in its outline, and its safety domain is written from Michigan rules. It qualifies as a state version on the same footing as `cosmetology-mi`.

## Michigan law

- Occupational Code, 1980 PA 299, Article 12, MCL 339.1201 to 339.1218.
- MCL 339.1201, definition of manicuring services (the skin of the hands, arms and feet), as amended by 2024 PA 160, effective April 2, 2025. https://www.legislature.mi.gov/documents/2023-2024/publicact/pdf/2024-PA-0160.pdf
- Cosmetology General Rules, R 338.2101 to R 338.2195. https://ars.apps.lara.state.mi.us/AdminCode/DownloadAdminCodeFile?FileName=R%20338.2101%20to%20R%20338.2195.pdf
- The Michigan questions use the health and safety rules: R 338.2101 (definitions of autoclave, blade, disinfectant, sterilant and wet sanitizer), R 338.2171 (establishment requirements), R 338.2171a (disinfecting and sterilizing, pedicure basins, dusters, towels), R 338.2171b (patron protection), R 338.2179e (blood spill procedures) and R 338.2179g (prohibitions: methyl methacrylate, nail white pencil, lump alum and styptic pencil, uniform pockets, ultraviolet sanitizers, blades). They sit in the PSI safety, skin care and nail care domains.
- Michigan defines "clean" as disinfected or sterilized under R 338.2171a, so national questions on cleaning as soil removal are not reused. National questions that state a disinfectant standard Michigan does not (hospital grade, three label claims, label contact time alone) are not reused either.
- No replacement outline is announced. The guide in force is v1.2, effective May 20, 2026.

## Question sources

The editable file `tools/nailtech/states/mi.json` maps 15 existing questions by `nationalId` to `tools/nailtech/national.json` and holds 45 questions written for this form. A national question is reused only when the national source review holds its citation and the answer is true in Michigan. Seven of the linked questions are reworded in `mi.json` (the bleach, Beau's lines, koilonychia, effleurage, nail hardener, fill interval and dip powder rows), with a Michigan or source citation added where the wording asks something new. Of the new questions, 24 rest on the Michigan Cosmetology General Rules or the Occupational Code. The others rest on EPA, MedlinePlus, American Academy of Dermatology and OpenStax pages, 29 CFR 1910.1200, federal cosmetics law (21 U.S.C. 379e and 21 CFR 720.4), one journal article and one public vocational handbook. The PSI guide supplies the outline and format. Its listed commercial textbooks were not used to write questions.

The [source list](../../tools/nailtech/states/nailtech-mi/sources.md) names the source and locator of every question, checked 2026-12-22. Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Not modelled

- The 5 unscored experimental questions.
- The PSI National Manicurist Practical test.
- Michigan licensing law (hours, fees, renewal), because the theory outline does not test it.
- Safe water temperature, hot towels and electrical safety: in the outline, but the sources read gave no settled rule to test.

## Questions added from other state banks

`data/universal/nailtech-mi.json` lists 140 general questions of 40 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILMI-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
