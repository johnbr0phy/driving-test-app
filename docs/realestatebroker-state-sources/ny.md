# New York Real Estate Broker exam (accessed 2026-12-22)

This is the New York row of `realestatebroker`. New York gives one combined exam, with no
separate national and state parts.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator and exam provider | New York Department of State, Division of Licensing Services; scheduled in eAccessNY | https://dos.ny.gov/become-real-estate-broker |
| Exam name | New York real estate broker exam | https://dos.ny.gov/become-real-estate-broker |
| Format | Multiple choice, based on the 152-hour curriculum | https://dos.ny.gov/become-real-estate-broker |
| Time | 150 minutes | https://dos.ny.gov/become-real-estate-broker |
| Result | Pass or fail only; a pass is valid for two years | https://dos.ny.gov/become-real-estate-broker |
| Questions | Not published | https://dos.ny.gov/become-real-estate-broker |
| Passing score | Not published | https://dos.ny.gov/become-real-estate-broker |
| Exam still given | 745 candidates January to June 2026, 52% passing | https://dos.ny.gov/real-estate-board-meeting-transcript-82526 |

The state publishes neither the number of questions nor the pass mark. The 100 questions
and the 70% practice target here are Tigertest's own choices, not official figures. Prep
sites report 70% and disagree on the format.

## Exam outline

The state publishes course hours, not exam weights. The 75 broker hours took effect December
21, 2022 ([curriculum](https://dos.ny.gov/real-estate-broker-75-hour-curriculum-eff-12212022),
[syllabus](https://dos.ny.gov/system/files/documents/2024/10/reb-syllabus-2022.pdf)):

| Broker course subject | Hours |
|---|---:|
| Agency law, license law and operating a real estate office | 26 |
| Real estate finance | 7 |
| Real property investment | 4 |
| General business law | 3 |
| Construction and development | 3 |
| Conveyance of real property | 4 |
| Real property management | 4 |
| Taxes and assessments | 3 |
| Advanced fair housing and fair lending | 13 |
| Transaction analysis | 6 |
| Local issues and concerns | 2 |

The other 77 hours are the salesperson course, listed in
[docs/re-state-sources/ny.md](../re-state-sources/ny.md). The practice form weights its 100
questions by the two sets of hours together. The three short tests divide up the full form.

| Practice topic | Items |
|---|---:|
| License law: qualifying, entities and discipline | 10 |
| Office, supervision, escrow and records | 8 |
| Advertising and teams | 5 |
| Agency law | 4 |
| Disclosures to buyers | 5 |
| General business law, listings and compensation | 7 |
| Conveyance and ownership | 5 |
| Co-ops, condominiums and conversions | 3 |
| Real estate finance | 8 |
| Valuation | 8 |
| Investment math | 4 |
| Taxes and assessments | 6 |
| Fair housing and fair lending | 12 |
| Leases and property management | 5 |
| Construction, development and land use | 3 |
| Real property | 3 |
| Environmental issues | 4 |

## Sources and state mapping

The [item references](../../tools/realestatebroker/states/realestatebroker-ny/sources.md)
give the source of each question. Of 100 practice questions, 10 use national questions with
New York overrides and 90 are new. The
[editable rows](../../tools/realestatebroker/states/ny.json) identify the source of each
inherited item. Rebuild with `python3 -I tools/statefamily/build.py realestatebroker`.

## Questions added from sibling state banks

`data/universal/realestatebroker-ny.json` lists 100 general questions of 20 other broker state banks by ID, which
brings the practice bank to 200. The counts above are for the 100 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `REBRNY-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
