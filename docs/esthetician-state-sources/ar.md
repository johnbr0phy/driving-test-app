# Arkansas Aesthetician written practice (accessed 2026-12-22)

This is the Arkansas row of `esthetician`. Arkansas law calls the license aesthetician. Arkansas uses the NIC national esthetics theory outline plus 15 Arkansas state law questions, delivered by Prov, Inc. Practice has one item per scored question: 100 national theory questions and 15 Arkansas law questions. The 10 unscored pilot questions and the separate practical exam are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Arkansas Department of Health, Section of Cosmetology. The State Board of Health makes the rules | https://arkleg.state.ar.us/Home/FTPDocument?path=%2FAssembly%2FMeeting+Attachments%2F040%2F26562%2FD.3.f+DOH+SBH+Rules+for+Cosmetology+and+Body+Art+in+AR+and+Relevant+Acts.pdf |
| Vendor | Prov, Inc. | https://provexam.com/test-information/arkansas-board-of-cosmetology |
| Bulletin | Board of Cosmetology Candidate Information Bulletin, AR CIB 2026.12.21, version 1.18, effective October 31, 2026, last revised December 21, 2026, section 5.4 Esthetics | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Exam name | Esthetics and State Law 2025 (NIC esthetics theory plus NIC AR State Law) | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Questions | 125, of which 10 are unscored pilot questions, so 115 scored | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Time | Not stated for this exam in the bulletin or on the Prov page, so practice states no time | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Passing score | 70. The bulletin states no scale | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Languages | English, Spanish, Korean and Vietnamese | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| State law reference | Ark. Code Title 17, Chapter 26, and 17 CAR Part 54 (chosen for this practice; no topic list for the state law questions is published) | https://healthy.arkansas.gov/wp-content/uploads/Cosmetology_and_Body_Art_Law-2025.pdf |

The Prov page lists no transition for this exam and the bulletin announces no replacement. The practical examination is given by the schools with a grade of 75 (Rules, section 203) and is not part of this practice.

## Written exam outline

Counts are from the [Prov exam page](https://provexam.com/test-information/arkansas-board-of-cosmetology) (exam key exam-2000754213). The bulletin, section 5.4, gives the same areas as rounded percentages of 125 questions (48, 39, 13). The [NIC theory outline](https://prov-testing.github.io/nic_cib/esthetics_national_theory_english.html) (effective September 1, 2025, revised March 1, 2026) gives the detail of the two national areas, with no counts below them. Practice splits each national area into two categories for training. The official totals of 55 and 45 are kept.

| Subject | Practice items |
|---|---|
| Scientific Concepts | 55 (14 infection control and safety, 41 anatomy, skin, disorders, hair and chemistry) |
| Skin Care and Services | 45 (27 consultation, facials and electrical equipment, 18 makeup, other services and hair removal) |
| Arkansas State Law | 15 |
| Pilot items (unscored, omitted) | 0 of 10 |

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-ar/sources.md) document the source of each question. Of 115 practice questions, 46 reuse national questions and 69 are new: 15 from the [Arkansas statute](https://healthy.arkansas.gov/wp-content/uploads/Cosmetology_and_Body_Art_Law-2025.pdf) and the [Arkansas rules](https://arkleg.state.ar.us/Home/FTPDocument?path=%2FAssembly%2FMeeting+Attachments%2F040%2F26562%2FD.3.f+DOH+SBH+Rules+for+Cosmetology+and+Body+Art+in+AR+and+Relevant+Acts.pdf), and 54 general questions from public texts. The [editable rows](../../tools/esthetician/states/ar.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

The rules are cited from the clean copy filed with the Legislative Council in August 2024 (in force from September 5, 2024), because the online Code of Arkansas Rules prints a changing date. The 2024 text is no longer the current one for section 205: Ark. R. 2026-94 amended 17 CAR 54-205 effective August 14, 2026. The provisions used from sections 205 and 207 were compared with 17 CAR Part 54 online on 2026-12-22, after that amendment, and say the same. The amended section covers three questions (ESTHAR-LAW-011, ESTHAR-LAW-013 and ESTHAR-LAW-014).

The statute and the rules disagree on training hours: Ark. Code 17-26-304(3)(C) asks for at least 480 hours for an aesthetician, while section 207(o) of the rules still sets a 600-hour course. No question asks for the hours.

Practice shows raw scores, because the bulletin gives the passing score of 70 without a scale.

## Questions added from other state banks

`data/universal/esthetician-ar.json` lists 85 general questions of 31 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHAR-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
