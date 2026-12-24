# Kentucky esthetician theory exam (accessed 2026-12-22)

State version `esthetician-ky` of `esthetician`. Kentucky uses the PSI National Esthetician Theory test. The national Tigertest bank follows the NIC outline. This form follows the PSI scored topic weights, the same six domains the California, Colorado and Michigan versions use, and omits the 10 unscored items. Three shorter tests divide the same questions among them. All questions are original Tigertest material. No actual, sample or third-party prep questions were used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Kentucky Board of Cosmetology | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Vendor | PSI (PSI account kycos, test KY Esthetician) | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Exam name | PSI National Esthetician Theory test | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Bulletin | Kentucky Esthetician Test Taker Guide, ESTHETICIAN V1.3 EFF 9/8/2026 | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Questions | 85 total, 75 scored and 10 unscored experimental | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Passing score | At least 70% | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Fees | Theory $85, practical $85 | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Retakes | Every 30 days after a failed attempt, since June 26, 2025. KRS 317A.120 says after one month, with no limit on the number of attempts. | https://test-takers.psiexams.com/api/content/bulletin/8566 and https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56213 |
| State law section | None. The outline has no Kentucky law domain. Workplace infection control sits under Safety. | https://test-takers.psiexams.com/api/content/bulletin/8566 |
| Practical exam | Kentucky also requires the PSI National Esthetician Practical test, about 85 minutes, 70% to pass. It is not modelled. | https://test-takers.psiexams.com/api/content/bulletin/8566 |

The board's exam page (kbc.ky.gov) says the new PSI guides took effect on March 19, 2026. The guide used here is a later edition. Neither announces a replacement.

## Scored blueprint

PSI Kentucky Esthetician Test Taker Guide, V1.3 effective 9/8/2026, pages 11 to 13 (content outline), fetched 2026-12-22. The outline gives percentages of the 75 scored questions. As items they are 30, 14.25, 12.75, 2.25, 4.5 and 11.25. The form rounds them as the other versions of the same PSI outline do, so the counts add to 75.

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

## Kentucky law

- 201 KAR 12:100, Infection control, health, and safety, effective December 2, 2025. https://apps.legislature.ky.gov/law/kar/downloads/docs/16397/document.engrossed.pdf
- KRS 317A.130, Sanitation requirements and prohibited practices, effective June 27, 2025. https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56214
- KRS 317A.010, definitions, effective July 14, 2022, read for the scope of esthetic practices. https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=53212
- The Kentucky questions use the infection control regulation: definitions (Section 1), implements and disinfectants (3 and 5), towel warmers (6), waxing (9), multi-use containers (11), trash containers (14), laundry (15), blood exposure (17), communicable disease (18), eyelash services (19), esthetics machines (20), prohibited items (21) and autoclaves (22). From KRS 317A.130 they use only the limit on permanent makeup. They sit in the PSI domains.
- The regulation treats ultraviolet disinfection two ways: Section 1(4)(c) counts registered systems as disinfectants and Section 3(2) says UV light is not acceptable. No question rests on it.
- Kentucky has every secondary chemical container labeled, so the national question on OSHA's unlabeled bottle exemption is not reused.

## Question sources

The editable file `tools/esthetician/states/ky.json` maps 24 existing questions by `nationalId` to `tools/esthetician/national.json` and holds 51 questions written for this form. A national question is reused only when the national source review holds its citation and the answer is true in Kentucky. 16 of the linked questions carry their own wording in `ky.json`. Of the new questions, 24 rest on 201 KAR 12:100 or KRS 317A.130. The others rest on OSHA and FDA rules on govinfo.gov, the California Board's health and safety course, MedlinePlus, American Academy of Dermatology and American Academy of Ophthalmology pages, the New York esthetics task list, public vocational guides, OpenStax and open access journal articles. The PSI guide supplies the outline and format. Its listed commercial textbooks were not used to write questions.

The [source list](../../tools/esthetician/states/esthetician-ky/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The 10 unscored experimental questions.
- The PSI National Esthetician Practical test.
- Kentucky licensing law (hours, fees, renewal), because the theory outline does not test it.

## Questions added from other state banks

`data/universal/esthetician-ky.json` lists 125 general questions of 32 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 75 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHKY-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
