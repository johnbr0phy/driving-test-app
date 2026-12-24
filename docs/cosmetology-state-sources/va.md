# Virginia Cosmetology written practice (accessed 2026-12-22)

This is the Virginia row of `cosmetology`. Virginia uses the NIC national cosmetology theory outline plus ten Virginia state law questions, delivered by Prov, Inc. Practice has one item per scored question: 100 national theory questions and 10 Virginia law questions. The 10 unscored pilot questions and the separate practical exam are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Board for Barbers and Cosmetology, Department of Professional and Occupational Regulation (DPOR) | https://www.dpor.virginia.gov/Boards/BarberCosmo |
| Vendor | Prov, Inc. The 2022 PSI bulletin still posted by DPOR is superseded | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |
| Bulletin | Barbers and Cosmetology Board Candidate Information Bulletin, VA CIB 2026.12.21, version 1.40, effective October 31, 2026, last revised December 21, 2026 | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Exam name | Cosmetology written examination (NIC theory plus Virginia state law) | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Questions | 120, of which 10 are unscored pilot questions, so 110 scored | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Time | 90 minutes | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Passing score | 75. The bulletin states no scale | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Languages | English, Spanish, Korean and Vietnamese. The state law questions are in English only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| State law reference | 18VAC41-20, Barbering and Cosmetology Regulations, study only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |

The bulletin announces no transition or replacement of this exam.

## Written exam outline

Counts are from the [Prov exam page](https://provexam.com/test-information/virginia-barbers-and-cosmetology-board). The bulletin, section 5.5, gives the same areas as rounded percentages of 120 questions (32, 41, 9, 9, 9). The [NIC theory outline](https://prov-testing.github.io/nic_cib/cosmetology_national_theory_english.html) (effective July 1, 2022, revised January 1, 2026) gives the detail of the four national areas.

| Subject | Practice items |
|---|---|
| Scientific Concepts | 35 |
| Hair Care and Services | 45 |
| Skin Care and Services | 10 |
| Nail Care and Services | 10 |
| State Law | 10 |
| Pilot items (unscored, omitted) | 0 of 10 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-va/sources.md) document the source of each question. Of 110 practice questions, 22 reuse national questions and 88 are new: 10 from the [Virginia regulations](https://register.dls.virginia.gov/vol42/iss05/v42i05.pdf) and 78 general questions from public texts. The [editable rows](../../tools/cosmetology/states/va.json) identify the national items. The statute (Code of Virginia, Title 54.1, Chapter 7) defines the licensed scopes. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

Practice shows raw scores, because the bulletin gives the passing score of 75 without a scale.

## Questions added from other state banks

`data/universal/cosmetology-va.json` lists 90 general questions of 35 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOVA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
