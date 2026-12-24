# New Jersey Skin Care Theory practice (accessed 2026-12-22)

This is the New Jersey row of `esthetician`. New Jersey licenses the skin care specialist, and its theory examination has two NIC sections and a short state law section. Practice has one item per scored question: 55 on scientific concepts, 45 on skin care and services and 5 on New Jersey law. The 10 unscored items and the separate practical examination are omitted.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | New Jersey State Board of Cosmetology and Hairstyling, Division of Consumer Affairs | https://dca.njoag.gov/cos/licensing-requirements/ |
| Vendor | Prometric. NIC developed the examination for the Board | https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf |
| Bulletin | New Jersey Skin Care Theory Examination Candidate Information Bulletin, effective December 1, 2026 | https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf |
| Questions | 115 with four options, of which 10 are unscored, so 105 scored | https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf |
| Time | 120 minutes | https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf |
| Passing score | Not less than 75 percent on the theory portion, N.J.A.C. 13:28-1.2(b). The bulletin prints no passing score | https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-13-28-1-2 |
| License requirements | Age 17, high school or its equivalent, a 600-hour course and the Board examination | https://dca.njoag.gov/cos/licensing-requirements/ |
| State law share | 5 of 105 scored questions, about 4.8% | https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf |
| Exam fee and languages | Not found on the pages read | |

The bulletin announces no replacement of this examination. The Board pages read on 2026-12-22 (licensing requirements and [alerts](https://dca.njoag.gov/cos/alerts/)) list none either.

## Written exam outline

Section counts are from the [bulletin](https://www.prometric.com/files/njsbch/NJ-Skin-Care-Theory-CIB-12.1.2026.pdf). It numbers the state law section IV and prints no section III. It gives no counts below the sections, so practice splits the first two into two training categories each and keeps their official totals.

| Subject | Practice items |
|---|---|
| I. Scientific Concepts | 55 (14 infection control and safety, 41 anatomy, skin, disorders, hair and chemistry) |
| II. Skin Care and Services | 45 (27 skin analysis, facials and electrical equipment, 18 makeup, other services and hair removal) |
| IV. New Jersey State Law | 5 |
| Unscored items (omitted) | 0 of 10 |

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-nj/sources.md) document the source of each question. Of 105 practice questions, 53 reuse national questions and 52 are new: 5 from the New Jersey rules in N.J.A.C. 13:28 and [P.L. 2025, chapter 171](https://pub.njleg.state.nj.us/Bills/2024/PL25/171_.PDF), and 47 general questions from public texts. The [editable rows](../../tools/esthetician/states/nj.json) identify the national items. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

N.J.A.C. 13:28-2.15(b) bars licensees from eyebrow and eyelash tinting, so no practice question treats tinting as a permitted service.

## Questions added from other state banks

`data/universal/esthetician-nj.json` lists 95 general questions of 31 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 105 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHNJ-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
