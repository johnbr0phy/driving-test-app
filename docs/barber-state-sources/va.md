# Virginia Barber written practice (accessed 2026-12-22)

This is the Virginia row of `barber`. Virginia uses the NIC national barber theory outline plus ten Virginia state law questions, delivered by Prov, Inc. Practice has one item per scored question: 50 national theory questions and 10 Virginia law questions. The 10 unscored pilot questions, the separate practical exam and the separate Master Barber exam are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Virginia Board for Barbers and Cosmetology, Department of Professional and Occupational Regulation (DPOR) | https://www.dpor.virginia.gov/Boards/BarberCosmo |
| Vendor | Prov, Inc. | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board |
| Bulletin | Barbers and Cosmetology Board Candidate Information Bulletin, VA CIB 2026.12.21, version 1.40, effective October 31, 2026, last revised December 21, 2026, section 5.2 | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Exam name | Barber written examination (NIC theory plus Virginia state law) | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Questions | 70, of which 10 are unscored pilot questions, so 60 scored | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Time | 90 minutes | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Passing score | 75. The bulletin states no scale | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| Languages | English, Spanish, Farsi, Korean and Vietnamese. The state law questions are in English only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |
| State law reference | 18VAC41-20, Barbering and Cosmetology Regulations, study only | https://provexam.com/test-information/virginia-barbers-and-cosmetology-board/bulletin.pdf |

The bulletin announces no transition or replacement of this exam.

## Written exam outline

Counts are from the [Prov exam page](https://provexam.com/test-information/virginia-barbers-and-cosmetology-board). The bulletin, section 5.2, gives the same areas as rounded percentages (33, 8, 25, 17, 17). The [NIC theory outline](https://prov-testing.github.io/nic_cib/barber_national_theory_english.html) (effective June 1, 2025, revised September 1, 2025) gives the detail of the four national areas.

| Subject | Practice items |
|---|---|
| Scientific Concepts | 20 |
| Implements and Equipment | 5 |
| Hair Care Services | 15 |
| Facial Hair and Skin Care Services | 10 |
| State Law | 10 |
| Pilot items (unscored, omitted) | 0 of 10 |

Virginia teaches bleaching, permanent waving and chemical relaxing in the master barber curriculum, while haircoloring is in the barber curriculum ([18VAC41-20-220](https://law.lis.virginia.gov/admincode/title18/agency41/chapter20/section220/)). The NIC outline lists chemical services, so practice keeps to haircolor and hair chemistry and leaves out relaxer and wave procedures.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-va/sources.md) document the source of each question. Of 60 practice questions, 7 adapt national questions and 53 are new: 10 from the [Virginia regulations](https://law.lis.virginia.gov/admincode/title18/agency41/chapter20/) and 43 general questions from public texts. The [editable rows](../../tools/barber/states/va.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

Practice shows raw scores, because the bulletin gives the passing score of 75 without a scale.

## Questions added from other state banks

`data/universal/barber-va.json` lists 140 general questions of 35 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERVA-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
