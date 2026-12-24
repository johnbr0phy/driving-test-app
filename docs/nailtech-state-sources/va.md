# Virginia Nail Technician practice (accessed 2026-12-22)

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Board for Barbers and Cosmetology | https://www.dpor.virginia.gov/Boards/BarberCosmo |
| Exam vendor | Prov, Inc. | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |
| Exam name | Nail Technician written examination (NIC national theory plus Virginia state law) | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Bulletin | VA CIB 2026.12.21, version 1.40, effective October 31, 2026, last revised December 21, 2026 | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Questions | 120, of which 10 are unscored pilot questions | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Time | 90 minutes | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Passing score | 75 | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Scored areas | Scientific Concepts 40, Nail Technology Procedures 60, Virginia State Law 10 | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |
| National outline | NIC Nail Technology Theory, effective September 1, 2025, revised March 1, 2026 | https://prov-testing.github.io/nic_cib/nail_technology_national_theory_english.html |
| State law reference | 18VAC41-20, Barbering and Cosmetology Regulations | https://register.dls.virginia.gov/vol42/iss05/v42i05.pdf |

## Practice outline

The Virginia written exam has 110 scored and 10 unscored pilot items. Practice omits the pilot items and the separate practical exam. Section 5.16 of the bulletin gives the three areas as shares of the 110 scored questions (36%, 55% and 9%), and the Prov page gives them as counts (40, 60 and 10). The NIC outline splits the 100 national items into eight subtopics by percentage, and the practice counts follow those percentages. Pre-service (5) and post-service (4) share one practice category. The passing score of 75 does not establish a raw passing percentage.

| Topic | Scored questions |
|---|---:|
| Virginia State Law | 10 |
| Infection Control and Safety | 15 |
| Anatomy and Physiology | 15 |
| Chemistry of Nail Products | 10 |
| Pre-Service and Post-Service | 9 |
| Nail Service Tools | 13 |
| Manicure and Pedicure Services | 18 |
| Nail Enhancements | 20 |

The ten law items rest on 18VAC41-20-90, 160, 180, 270 and 280. Of the 100 general items, 38 adapt national questions and 62 were written for this form from public sources (US EPA, US Consumer Product Safety Commission, American Academy of Dermatology, OpenStax, open-access dermatology reviews from 2020 and 2025 and an open beauty therapy handbook). NIC lists commercial textbooks, which were not available. The NIC sample questions were not used.

Review the [item references](../../tools/nailtech/states/nailtech-va/sources.md) and [editable rows](../../tools/nailtech/states/va.json). Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Questions added from other state banks

`data/universal/nailtech-va.json` lists 90 general questions of 34 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILVA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
