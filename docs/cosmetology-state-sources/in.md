# Indiana Cosmetologist written exam (accessed 2026-12-22)

This is the Indiana row of `cosmetology`. It follows Indiana's own PSI outline, not the NIC outline. The practical demonstration exam is given by the school or by the apprenticeship sponsor or employer (IC 25-8-4-7) and is outside this bank. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Indiana State Board of Cosmetology and Barber Examiners | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Exam name | Cosmetologist written examination | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Vendor | PSI | https://test-takers.psiexams.com/incos |
| Questions | 110 scored: 100 general and 10 state. 10 experimental questions are added | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Passing score | 75% correct, also set by IC 25-8-4-9 | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Languages | English, Spanish, Vietnamese and Simplified Chinese | https://test-takers.psiexams.com/api/content/bulletin/4316 |

The bulletin is marked effective May 27, 2025. PSI's public Indiana page has no direct bulletin link, so it was not confirmed there as the newest edition.

## Written exam outline

[Candidate Information Bulletin, content outline for cosmetologist](https://test-takers.psiexams.com/api/content/bulletin/4316). The weights add to 100% and are applied to the 100 general questions.

| Category | Subject | Official share | Practice items |
|---|---|---:|---:|
| `inSafety` | Rules, regulations and safety | 30% | 30 |
| `inTrichology` | Trichology | 4% | 4 |
| `inShampoo` | Shampooing and scalp care | 4% | 4 |
| `inStyling` | Hairstyling | 5% | 5 |
| `inCutting` | Haircutting | 8% | 8 |
| `inColor` | Haircoloring, bleaching and tinting | 23% | 23 |
| `inWaving` | Permanent waving | 8% | 8 |
| `inRelaxing` | Chemical straightening and relaxing | 8% | 8 |
| `inSkin` | Esthetics | 5% | 5 |
| `inNails` | Nail care | 5% | 5 |
| `inLaw` | Indiana license law | State items | 10 |

The bulletin does not say which domain holds the 10 state items. License requirements are listed under rules, regulations and safety. This bank keeps the state items in a category of their own. 6 of the 30 safety questions also use Indiana's sanitation rules, and one uses the state's course-hour law.

## Law in force

- [Indiana Code 2026, IC 25-8](https://iga.in.gov/ic/2026/Title_25/Article_8.pdf).
- [Cosmetologist Sanitation Rules, effective July 22, 2026, 820 IAC 3-1-2 to 3-1-11](https://www.in.gov/pla/files/Cosmetologist%20Sanitation%20Rules%207.22.26.pdf). They are newer than the bulletin, and the questions follow them.
- [Board summary of the July 22, 2026 rule changes](https://www.in.gov/pla/files/Cosmo_BeautyCultureRuleAmendment_20260722.pdf).

## Replacement risk: recheck before release

The board discussed replacing the Indiana exam with the PSI national exam on [July 20, 2026](https://www.in.gov/pla/Cosmo_Minutes1_20260720.pdf). PSI still had to present its exam to the board. No adoption or start date was found in the [August 31, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes1_20260831.pdf), the [September 21, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes_20260921.pdf) or the [November 16, 2026 agenda](https://www.in.gov/pla/files/Cosmo_Agenda_20261116.pdf). The November minutes were not found. If the board adopts the national exam, the outline, counts and time above change.

The rules subcommittee for 820 IAC [meets on January 13, 2027](https://www.in.gov/pla/files/Cosmo_RulesCommitteeAgenda_20270113.pdf), so the sanitation rules may change again.

## Sources and state mapping

The [item references](../../tools/cosmetology/states/cosmetology-in/sources.md) document the source of each question. Of 110 practice questions, 13 use national sources with state-specific overrides and 97 are new. The [editable rows](../../tools/cosmetology/states/in.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py cosmetology`.

## Questions added from other state banks

`data/universal/cosmetology-in.json` lists 90 general questions of 30 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `COSMOIN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
