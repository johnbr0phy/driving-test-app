# Washington home inspector exam (accessed 2026-12-22)

State version `nhie-wa` of `nhie`. Washington gives one licensing exam in two portions: the National Home Inspector Examination (NHIE) and a Washington portion. The form holds one practice item per scored question of both portions. All questions are original Tigertest material.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Washington State Department of Licensing, with the Home Inspector Advisory Licensing Board | https://dol.wa.gov/professional-licenses/home-inspectors/exams-home-inspectors and RCW 18.280.040 |
| Vendor | PSI Services | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| Bulletin | Washington Home Inspector Candidate Information Bulletin, dated 12/10/2024 | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| National portion | 175 questions, 3 hours | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| State portion | 24 questions, 1 hour | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| Unscored questions | 5 to 25 experimental questions may be added | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| Passing score | Scaled score of 70 on each portion | https://test-takers.psiexams.com/api/content/bulletin/6213 and WAC 308-408A-060 |
| Raw passing score | Not published. The bulletin says a scaled score is not a percentage | https://test-takers.psiexams.com/api/content/bulletin/6213 |
| Out-of-state inspectors | Qualifying inspectors licensed elsewhere take only the state portion | WAC 308-408A-040 |

No notice of a new vendor or outline was seen on December 22, 2026.

The bulletin and WAC 308-408A-060(2) give different periods for how long a pass on one portion stays valid. No question rests on that period.

## Scored blueprint

The national outline is printed in the bulletin as three domains with a percentage for each task. The counts below apply those percentages to 175 questions. Halves were rounded so that the total and the 20% domain stay exact.

| Category | Outline tasks | Official share | Practice items |
|---|---|---:|---:|
| `nhieExterior` | Domain 1, tasks 1 to 3: site, exterior, roof | 5%, 5%, 6% | 28 |
| `nhieStructure` | Domain 1, tasks 4 and 11: structure, interior | 6%, 4% | 17 |
| `nhieElectrical` | Domain 1, task 5 | 7% | 12 |
| `nhieHvac` | Domain 1, tasks 6 and 7: cooling, heating | 4%, 5% | 16 |
| `nhieVentilation` | Domain 1, tasks 8 and 9: insulation, moisture, exhaust | 5%, 5% | 18 |
| `nhiePlumbing` | Domain 1, task 10 | 6% | 10 |
| `nhieFireplace` | Domain 1, tasks 12 and 13: fireplaces, life safety | 6%, 6% | 21 |
| `nhieReporting` | Domain 2, tasks 1 and 2: what was and was not inspected | 4%, 4% | 14 |
| `nhieDefects` | Domain 2, tasks 3 and 4: defects and further action | 6%, 6% | 21 |
| `nhieProfessional` | Domain 3, tasks 1 and 2 | 5%, 5% | 18 |
| `waHomeInspLaw` | State portion: licensing law | Not published | 12 |
| `waHomeInspStandards` | State portion: standards of practice and ethics | Not published | 12 |

Washington publishes no topic list or weights for the 24 state questions. WAC 308-408A-060(1)(b) says only that they test Washington laws and rules for home inspector licensing. The split of 12 and 12 is Tigertest's choice.

The practice score is one percentage over all 199 questions, with 70% as a practice target. On the real exam each portion needs its own scaled 70.

## Law in force

- [Chapter 18.280 RCW, Home inspectors](https://app.leg.wa.gov/rcw/default.aspx?cite=18.280&full=true&pdf=true).
- [RCW 18.235.050](https://app.leg.wa.gov/rcw/default.aspx?cite=18.235.050&pdf=true), [RCW 18.235.110](https://app.leg.wa.gov/rcw/default.aspx?cite=18.235.110&pdf=true) and [RCW 18.235.130](https://app.leg.wa.gov/rcw/default.aspx?cite=18.235.130&pdf=true), hearings, sanctions and unprofessional conduct.
- [RCW 4.16.040](https://app.leg.wa.gov/rcw/default.aspx?cite=4.16.040&pdf=true) and [RCW 4.16.080](https://app.leg.wa.gov/rcw/default.aspx?cite=4.16.080&pdf=true), deadlines to sue, and [RCW 12.40.010](https://app.leg.wa.gov/rcw/default.aspx?cite=12.40.010&pdf=true), the small claims limit.
- [Chapter 308-408A WAC, licensing](https://app.leg.wa.gov/wac/default.aspx?cite=308-408A&full=true&pdf=true), last update October 21, 2022.
- [Chapter 308-408B WAC, courses](https://app.leg.wa.gov/wac/default.aspx?cite=308-408B&full=true&pdf=true), last update August 2, 2017.
- [Chapter 308-408C WAC, standards of practice and ethics](https://app.leg.wa.gov/wac/default.aspx?cite=308-408C&full=true&pdf=true), amended by WSR 26-15-037, effective August 7, 2026. The questions use the amended text.
- [Chapter 51-51 WAC, residential code](https://app.leg.wa.gov/wac/default.aspx?cite=51-51&full=true&pdf=true) (2021 edition) and [chapter 51-56 WAC, plumbing code](https://app.leg.wa.gov/wac/default.aspx?cite=51-56&full=true&pdf=true), in force since March 2024.
- [Chapter 296-46B WAC, electrical rules](https://app.leg.wa.gov/wac/default.aspx?cite=296-46B&full=true&pdf=true), last update November 17, 2026. Some sections change on December 31, 2026. No question rests on those sections.

## Change ahead

The State Building Code Council proposed the 2024 residential code for chapter 51-51 WAC (WSR 26-10-071, filed May 5, 2026) with an intended effective date of May 3, 2027. No adopted text was found on December 22, 2026, so the questions use the 2021 edition in force. When the new code takes effect, recheck the items that cite chapter 51-51 WAC. In the proposal, the passages behind STR-005 (escape path), STR-006 (natural light), ELE-007 (vehicle charging circuit) and FIR-021 (bathroom sprinklers) are struck or moved, and VEN-010 (bath fan outlet) gains an exception.

## Question sources

The editable file `tools/nhie/states/wa.json` maps 36 existing questions by `nationalId` to `tools/nhie/national.json` and holds 163 items written for this form. 85 of the 199 cite Washington law or rules. A national question is reused only when the national source review holds its citation and it is true in Washington.

Items that rest on the federal manufactured home rules (24 CFR part 3280), HUD's NSPIRE inspection standards or CPSC guidance name that basis where other codes could differ.

The [source list](../../tools/nhie/states/nhie-wa/sources.md) names the source and locator of every question, checked 2026-12-22.

## Not modelled

- The unscored experimental questions.
- Separate scaled scores for the two portions.
- A few outline topics with no suitable open source: smart home technology, kitchen appliances beyond clearances and drains, and known problem panel brands.
