# Arkansas Cosmetology written practice (accessed 2026-12-22)

This is the Arkansas row of `cosmetology`. Arkansas uses the NIC national cosmetology theory outline plus 15 Arkansas state law questions, delivered by Prov, Inc. Practice has one item per scored question: 100 national theory questions and 15 Arkansas law questions. The 10 unscored pilot questions and the separate practical exam are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Arkansas Department of Health, Section of Cosmetology. The State Board of Health makes the rules | https://arkleg.state.ar.us/Home/FTPDocument?path=%2FAssembly%2FMeeting+Attachments%2F040%2F26562%2FD.3.f+DOH+SBH+Rules+for+Cosmetology+and+Body+Art+in+AR+and+Relevant+Acts.pdf |
| Vendor | Prov, Inc. | https://provexam.com/test-information/arkansas-board-of-cosmetology |
| Bulletin | Board of Cosmetology Candidate Information Bulletin, AR CIB 2026.12.21, version 1.18, effective October 31, 2026, last revised December 21, 2026 | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Exam name | Cosmetology written examination (NIC theory plus NIC AR State Law) | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Questions | 125, of which 10 are unscored pilot questions, so 115 scored | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Time | 100 minutes | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Passing score | 70. The bulletin states no scale. The rules also ask for a grade of 70 on the written examination | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| Languages | English, Spanish, Korean and Vietnamese | https://provexam.com/test-information/arkansas-board-of-cosmetology/bulletin.pdf |
| State law reference | Ark. Code Title 17, Chapter 26, and 17 CAR Part 54 (chosen for this practice; no topic list for the state law questions is published) | https://healthy.arkansas.gov/wp-content/uploads/Cosmetology_and_Body_Art_Law-2025.pdf |

The bulletin announces no replacement of this exam. The older bulletins linked from the Department's testing page were not opened.

## Written exam outline

Counts are from the [Prov exam page](https://provexam.com/test-information/arkansas-board-of-cosmetology). The bulletin gives the same areas as rounded percentages (30, 39, 9, 9, 13). The [NIC theory outline](https://prov-testing.github.io/nic_cib/cosmetology_national_theory_english.html) (effective July 1, 2022, reference list dated January 1, 2026) gives the detail of the four national areas.

| Subject | Practice items |
|---|---|
| Scientific Concepts | 35 |
| Hair Care and Services | 45 |
| Skin Care and Services | 10 |
| Nail Care and Services | 10 |
| State Law | 15 |
| Pilot items (unscored, omitted) | 0 of 10 |

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-ar/sources.md) document the source of each question. Of 115 practice questions, 7 reuse national questions and 108 are new: 15 from the [Arkansas statute](https://healthy.arkansas.gov/wp-content/uploads/Cosmetology_and_Body_Art_Law-2025.pdf) and the [Arkansas rules](https://arkleg.state.ar.us/Home/FTPDocument?path=%2FAssembly%2FMeeting+Attachments%2F040%2F26562%2FD.3.f+DOH+SBH+Rules+for+Cosmetology+and+Body+Art+in+AR+and+Relevant+Acts.pdf), and 93 general questions from public texts. The [editable rows](../../tools/cosmetology/states/ar.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

The rules are cited from the clean copy filed with the Legislative Council in August 2024 (in force from September 5, 2024), because the online Code of Arkansas Rules prints a changing date. The provisions used were compared with 17 CAR Part 54 online on 2026-12-22 and say the same. Part 54 has since been renumbered and amended in other places.

Practice shows raw scores, because the bulletin gives the passing score of 70 without a scale.

## Questions added from other state banks

`data/universal/cosmetology-ar.json` lists 85 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 115 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOAR-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
