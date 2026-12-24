# Indiana esthetician written exam (accessed 2026-12-22)

State version `esthetician-in` of `esthetician`. It follows Indiana's own PSI outline, not the NIC outline. The beauty culture school gives the practical demonstration exam (IC 25-8-4-7), and it is outside this bank. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Indiana State Board of Cosmetology and Barber Examiners | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Exam name | Esthetician written examination | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Vendor | PSI | https://test-takers.psiexams.com/incos |
| Questions | 85 scored: 75 general and 10 state. 10 experimental questions are added | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Passing score | 75% correct, also set by IC 25-8-4-9 | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Languages | English, Spanish, Vietnamese and Simplified Chinese | https://test-takers.psiexams.com/api/content/bulletin/4316 |

The bulletin is marked effective May 27, 2025. PSI's public Indiana page shows no text without JavaScript, so it was not confirmed there as the newest edition.

## Written exam outline

[Candidate Information Bulletin, content outline for esthetician, pages 7 and 8](https://test-takers.psiexams.com/api/content/bulletin/4316). The weights add to 100% and are applied to the 75 general questions, rounded by largest remainder.

| Category | Subject | Official share | Practice items |
|---|---|---:|---:|
| `inEstSafety` | Rules, regulations and safety | 35% | 26 |
| `inEstScience` | Esthetic science and skin analysis | 15% | 11 |
| `inEstFacials` | Facials | 20% | 15 |
| `inEstHairRemoval` | Hair removal | 15% | 11 |
| `inEstMakeup` | Makeup | 10% | 8 |
| `inEstElectricity` | Electricity and electrotherapy | 5% | 4 |
| `inEstLaw` | Indiana license law | State items | 10 |

The bulletin does not say which domain holds the 10 state items. License requirements are listed under rules, regulations and safety. This bank keeps the state items in a category of their own. 9 of the 26 safety questions also use Indiana law: 6 on the esthetician sanitation rules and 3 on license requirements.

## Law in force

- [Indiana Code 2026, IC 25-8](https://iga.in.gov/ic/2026/Title_25/Article_8.pdf). The esthetician license is IC 25-8-12.5. The site serves the PDF only to some clients: a plain `curl` gets a JavaScript page, and the evidence checker gets the PDF.
- [HEA 1131](https://www.in.gov/pla/files/Cosmo_HEA1131_20260618.pdf), a scanned act. From July 1, 2026 it adds lash lifts, lash tinting, brow lamination, brow tinting and microneedling to the esthetician's practice. The 2026 Code prints the new text, and the questions cite the Code. The act also tells the board to let electrology and esthetics share a room, at different times, by June 30, 2027. No question says the esthetics room is for esthetics only.
- [Esthetician Sanitation Rules, effective July 22, 2026, 820 IAC 3-1-16.1 and 3-1-16.3](https://www.in.gov/pla/files/Esthetician%20Sanitation%20Rules%207.22.26.pdf). They are newer than the bulletin, and the questions follow them.
- [Board summary of the July 22, 2026 rule changes](https://www.in.gov/pla/files/Cosmo_BeautyCultureRuleAmendment_20260722.pdf).

No provision used here was found to change on January 1, 2027.

## Replacement risk: recheck before release

The board discussed replacing the Indiana exam with the PSI national exam on [July 20, 2026](https://www.in.gov/pla/Cosmo_Minutes1_20260720.pdf). PSI still had to present its exam to the board. No adoption or start date was found in the [August 31, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes1_20260831.pdf), the [September 21, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes_20260921.pdf) or the [November 16, 2026 agenda](https://www.in.gov/pla/files/Cosmo_Agenda_20261116.pdf). The November minutes were not found. If the board adopts the national exam, the outline, counts and time above change.

The rules subcommittee for 820 IAC [meets on January 13, 2027](https://www.in.gov/pla/files/Cosmo_RulesCommitteeAgenda_20270113.pdf), so the sanitation rules may change again.

## Sources and state mapping

The [item references](../../tools/esthetician/states/esthetician-in/sources.md) document the source of each question. Of 85 practice questions, 7 use national sources with state-specific overrides and 78 are new. 19 rest on Indiana law or rules. The [editable rows](../../tools/esthetician/states/in.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py esthetician`.

## Not modelled

- The 10 experimental questions and the practical exam.
- Draping and record keeping, which the outline names. The facts found in open sources were common sense, so no question asks them.

## Questions added from other state banks

`data/universal/esthetician-in.json` lists 115 general questions of 35 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 85 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `ESTHIN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
