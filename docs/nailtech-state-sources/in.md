# Indiana nail technician (manicurist) written exam (accessed 2026-12-22)

This is the Indiana row of `nailtech`. It follows Indiana's own PSI outline for the 60 scored questions. The practical demonstration exam is given by the school or by the apprenticeship sponsor or employer (IC 25-8-4-7) and is outside this bank. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Indiana State Board of Cosmetology and Barber Examiners | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Exam name | Nail Technician (Manicurist) written examination | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Vendor | PSI | https://test-takers.psiexams.com/incos |
| Questions | 60 scored: 50 general and 10 state. 10 experimental questions are added | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Time | 90 minutes | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Passing score | 75% correct, also set by IC 25-8-4-9 | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Languages | English, Spanish, Vietnamese and Simplified Chinese | https://test-takers.psiexams.com/api/content/bulletin/4316 |

The bulletin is marked effective May 27, 2025 and tells candidates to check PSI's Indiana page for the newest information.

## Written exam outline

[Candidate Information Bulletin, content outline for nail technician (manicurist), page 7](https://test-takers.psiexams.com/api/content/bulletin/4316). The weights add to 100% and are applied to the 50 general questions.

| Category | Subject | Official share | Share of 50 | Practice items |
|---|---|---:|---:|---:|
| `inNailSafety` | Rules, regulations and safety | 35% | 17.5 | 18 |
| `inNailAnalysis` | Nail structure and nail analysis | 17% | 8.5 | 8 |
| `inNailServices` | Professional services | 33% | 16.5 | 17 |
| `inNailEnhance` | Nail enhancements | 15% | 7.5 | 7 |
| `inNailLaw` | Indiana license law | State items | | 10 |

All four shares end in a half, so the two largest subjects are rounded up and the two smallest down. The bulletin does not say which domain holds the 10 state items. License requirements are listed under rules, regulations and safety. This bank keeps the state items in a category of their own. 8 of the 18 safety questions also use Indiana's manicurist sanitation rules.

## Law in force

- [Indiana Code 2026, IC 25-8](https://iga.in.gov/ic/2026/Title_25/Article_8.pdf).
- [Manicurist Sanitation Rules, effective July 22, 2026, 820 IAC 3-1-2 to 3-1-8 and 3-1-15](https://www.in.gov/pla/files/Manicurist%20Sanitation%20Rules%207.22.26.pdf). They are newer than the bulletin, and the questions follow them. The old covered waste receptacle rule (820 IAC 3-1-4) is repealed.
- [Board summary of the July 22, 2026 rule changes](https://www.in.gov/pla/files/Cosmo_BeautyCultureRuleAmendment_20260722.pdf).

No question uses the electrologist sections with delayed July 1, 2027 versions.

## Replacement risk: recheck before release

The board discussed replacing the Indiana cosmetology and barber exam with the PSI national exam on [July 20, 2026](https://www.in.gov/pla/Cosmo_Minutes1_20260720.pdf). PSI still had to present its exam to the board. The minutes do not name the manicurist exam. No adoption or start date was found in the [August 31, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes1_20260831.pdf), the [September 21, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes_20260921.pdf) or the [November 16, 2026 agenda](https://www.in.gov/pla/files/Cosmo_Agenda_20261116.pdf). The November minutes were not found. If the board adopts a national exam, the outline, counts and time above change.

The rules subcommittee for 820 IAC [meets on January 13, 2027](https://www.in.gov/pla/files/Cosmo_RulesCommitteeAgenda_20270113.pdf), so the sanitation rules may change again.

## Sources and state mapping

The [item references](../../tools/nailtech/states/nailtech-in/sources.md) document the source of each question. Of 60 practice questions, 7 use national sources with state-specific overrides and 53 are new, 18 of them written from the Indiana Code and the sanitation rules. The [editable rows](../../tools/nailtech/states/in.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py nailtech`.

## Not modelled

- The practical demonstration exam and the 10 experimental questions.
- The number of manicurist course hours: the Indiana Code does not state it, and no question uses it.
- Exam fees and application steps.

## Questions added from other state banks

`data/universal/nailtech-in.json` lists 140 general questions of 39 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 60 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `NAILIN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
