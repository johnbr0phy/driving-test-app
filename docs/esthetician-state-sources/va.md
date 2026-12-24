# Virginia Esthetician written practice (accessed 2026-12-22)

This is the Virginia row of `esthetician`. Virginia uses the NIC national esthetics theory outline plus ten Virginia state law questions, delivered by Prov, Inc. Practice has one item per scored question: 100 national theory questions and 10 Virginia law questions. The 10 unscored pilot questions and the separate practical exam are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Board for Barbers and Cosmetology, Department of Professional and Occupational Regulation (DPOR) | https://www.dpor.virginia.gov/Boards/BarberCosmo |
| Vendor | Prov, Inc. | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |
| Bulletin | Barbers and Cosmetology Board Candidate Information Bulletin, VA CIB 2026.12.21, version 1.40, effective October 31, 2026, last revised December 21, 2026, section 5.9 Esthetics | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Exam name | Esthetician written examination (NIC esthetics theory plus Virginia state law) | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Questions | 120, of which 10 are unscored pilot questions, so 110 scored | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Time | 90 minutes | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Passing score | 75. The bulletin states no scale | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Languages | English, Spanish, Korean and Vietnamese. The state law questions are in English only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| State law reference | 18VAC41-70, Esthetics Regulations, study only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| State law share | 10 of 110 scored questions, about 9% | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |

The Prov page lists no transition and no effective date for a replacement of this exam, and the bulletin announces no change. The bulletin also lists a separate Master Esthetician written exam (section 5.12) and the NIC esthetics practical exam (151 minutes, passing score 75). Neither is part of this practice.

## Written exam outline

Counts are from the [Prov exam page](https://provexam.com/test-information/virginia-barbers-and-cosmetology-board) (exam key exam-2000754076). The bulletin, section 5.9, gives the same areas as rounded percentages of 120 questions (50, 41, 9). The [NIC theory outline](https://prov-testing.github.io/nic_cib/esthetics_national_theory_english.html) (effective September 1, 2025, revised March 1, 2026) gives the detail of the two national areas, with no counts below them. Practice splits each national area into two categories for training. The official totals of 55 and 45 are kept.

| Subject | Practice items |
|---|---|
| Scientific Concepts | 55 (14 infection control and safety, 41 anatomy, skin, disorders, hair and chemistry) |
| Skin Care and Services | 45 (27 consultation, facials and electrical equipment, 18 makeup, other services and hair removal) |
| Virginia State Law | 10 |
| Pilot items (unscored, omitted) | 0 of 10 |

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-va/sources.md) document the source of each question. Of 110 practice questions, 56 reuse national questions and 54 are new: 10 from the [Virginia esthetics regulations](https://register.dls.virginia.gov/vol42/iss05/v42i05.pdf), and 44 general questions from public texts. Federal rules on cosmetics, sunscreen labels and color additives are cited from the published laws, regulations and Federal Register notices on [govinfo](https://www.govinfo.gov/). The [editable rows](../../tools/esthetician/states/va.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

Practice shows raw scores, because the bulletin gives the passing score of 75 without a scale.

## Questions added from other state banks

`data/universal/esthetician-va.json` lists 90 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHVA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
