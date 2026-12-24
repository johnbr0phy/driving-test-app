# Indiana Barber written exam (accessed 2026-12-22)

This is the Indiana row of `barber`. It follows Indiana's own PSI outline, not the NIC outline. The practical demonstration exam is given by the school or apprenticeship sponsor and is outside this bank.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Indiana State Board of Cosmetology and Barber Examiners | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Exam name | Barber written examination | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Vendor | PSI | https://test-takers.psiexams.com/incos |
| Questions | 110 scored: 100 general and 10 state. 10 experimental questions are added | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Time | 120 minutes | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Passing score | 75% correct, also set by IC 25-8-4-9 and IC 25-8-12.1-3 | https://test-takers.psiexams.com/api/content/bulletin/4316 |
| Languages | English and Spanish | https://test-takers.psiexams.com/api/content/bulletin/4316 |

The bulletin is marked effective May 27, 2025. PSI's public Indiana page has no direct bulletin link, so it was not confirmed there as the newest edition.

## Written exam outline

[Candidate Information Bulletin, content outline for barber](https://test-takers.psiexams.com/api/content/bulletin/4316). The weights add to 100% and are applied to the 100 general questions.

| Subject | Official share | Practice items |
|---|---:|---:|
| Rules, regulations and safety | 30% | 30 |
| Hair and scalp structure and care | 10% | 10 |
| Shaving and beard design | 15% | 15 |
| Haircutting and hairstyling | 25% | 25 |
| Chemical services | 10% | 10 |
| Skin care | 10% | 10 |
| Indiana license law | State items | 10 |

The bulletin does not say which domain holds the 10 state items. License requirements are listed under rules, regulations and safety. This bank keeps the state items in a category of their own. Seven of the 30 safety questions also use Indiana's sanitation rules.

## Law in force

- [Indiana Code 2026, IC 25-8](https://iga.in.gov/ic/2026/Title_25/Article_8.pdf).
- [Barber Sanitation Rules, effective July 22, 2026, 820 IAC 3-1-2 to 3-1-11](https://www.in.gov/pla/files/Barber%20Sanitation%20Rules%207.22.26.pdf). They are newer than the bulletin, and the questions follow them.
- [Board summary of the July 22, 2026 rule changes](https://www.in.gov/pla/files/Cosmo_BeautyCultureRuleAmendment_20260722.pdf).

## Replacement risk: recheck before release

The board discussed replacing the Indiana exam with the PSI national exam on [July 20, 2026](https://www.in.gov/pla/Cosmo_Minutes1_20260720.pdf). PSI still had to present its exam to the board. No adoption or start date was found in the [September 21, 2026 minutes](https://www.in.gov/pla/Cosmo_Minutes_20260921.pdf) or the [November 16, 2026 agenda](https://www.in.gov/pla/files/Cosmo_Agenda_20261116.pdf). The November minutes were not seen. If the board adopts the national exam, the outline, counts and time above change.

## Sources and state mapping

The [item references](../../tools/barber/states/barber-in/sources.md) document the source of each question. Of 110 practice questions, 22 use national sources with state-specific overrides and 88 are new. The [editable rows](../../tools/barber/states/in.json) identify the original items. Rebuild with `python3 -I tools/statefamily/build.py barber`.

## Questions added from other state banks

`data/universal/barber-in.json` lists 90 general questions of 33 other state banks (barber, cosmetology, esthetician and nail technician) by ID, which
brings the practice bank to 200. The counts above are for the 110 questions of the full-length
practice exam, which stays as it was: the added questions (IDs `BARBERIN-X...`) are in the training
sets and in the three short tests, which split all 200. Each one keeps the evidence and
difficulty record of the bank it comes from. The independent state-fit review of the list is
recorded in its `review` field; while that is null the list is unreviewed.
