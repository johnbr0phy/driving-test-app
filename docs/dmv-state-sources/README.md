# DMV state landing facts: source check

The facts on the DMV state landings (`data/stateLandingData*.ts`: `retakeInfo`,
`onlineTestInfo`, `notableRules`, `handbookUrl`; `data/states.ts`: question
counts, pass counts, permit ages) were first written without a recorded source.
This folder is the record of each check against an official page: what was
read, when, and what changed. A fact is changed only from an official page
read on the date given.

- `2026-12-07-verdicts.md`: the claim-by-claim notes of the first run.
- `data/dmvStateSources.json`: the official pages per state and the date read.
  The English state page prints them under the facts table.

## First run: Dec 7 2026

39 states had at least one official page read. What the run found:

- **Online testing was wrong for most states checked.** The pages said "must
  be taken in person" almost everywhere. Official pages show an online
  knowledge test in AK, AZ, DC, FL (under 18), HI, KS, MA, MI (18 and over),
  MN, NV, NY (under 18), OH, OK, OR, TN (15 to 17) and WI (15 to 17).
- **Retake waits were wrong in several states.** CT is seven days (was next
  business day), NC seven calendar days (was next business day), MD the next
  day (was 7 days), MO up to twice per day, GA one day then 7 days.
- **Three question counts were wrong.** Nevada is 25 questions with 80% to
  pass (was 50), Oklahoma is 20 with 15 correct (was 50 with 40), Virginia is
  10 signs (all correct) plus 30 questions (24 correct), 40 in all (was 35 with 28).
- **Wrong agency or venue.** Kentucky tests are given by the State Police (was
  "circuit clerk's office"), Missouri by the Highway Patrol (was "license
  office"), Idaho at county offices, Louisiana by the driver education
  provider, Oklahoma by Service Oklahoma (`dmvName` still says DPS).
- **Florida driving hours** were wrong (now 16-year-olds 6 a.m. to 11 p.m.,
  17-year-olds 5 a.m. to 1 a.m.).

What changed in the data:

- `onlineTestInfo`: 29 states now carry the official rule, 21 are neutral
  (`""`), Texas was kept.
- `retakeInfo`: 22 states carry the official rule, 29 are neutral (`""`).
- A line is **verified** when an official page states it, **neutral** when no
  official page read on the day states it. A neutral line is an empty string:
  the pages in every language leave its facts row and FAQ entry out, and
  `llms-full.txt` prints "Not confirmed". Never fill one with a guess or with
  "ask the agency" copy.
- `retakeWaitTime` (the short form in `llms-full.txt`) follows `retakeInfo`:
  empty when that is neutral or the page gives no waiting period.
- `testGivenBy` names who gives the test where it is not the licensing agency
  (KY, MO, OK, LA). `passRule` states Virginia's two-part pass rule, in every
  language, because "34 of 40" alone misstates it.
- `notableRules`: rewritten for CT, FL, NY and OH from the sources; duplicate
  or comparative rules removed for MD, MT, NV and PA. The other rules were
  supported wherever a manual was read (CA, AZ, CO, DE, CT, IL, AR, AL, AK,
  OH), but most states' rules are still unchecked.

| State | Online test line | Retake line | Official pages read 2026-12-07 |
|---|---|---|---|
| AL | neutral | neutral | [Alabama Driver Manual](https://alea.gov/sites/default/files/Updated%20ALEA%20Driver's%20Manual%2012-5-24.pdf) |
| AK | verified | verified | [Alaska Driver Manual (rev. 10/2025)](https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf) |
| AZ | verified | neutral | [Arizona Driver License Manual (rev. August 2024)](https://apps.azdot.gov/files/mvd/mvd-forms-lib/99-0117.pdf) |
| AR | neutral | neutral | [Arkansas Driver License Study Guide (July 2026)](https://media.ark.org/dps/Arkansas-DL-Manual-English-1.pdf) |
| CA | neutral | verified | [California Driver's Handbook: the testing process](https://www.dmv.ca.gov/portal/handbook/driver-handbook/the-testing-process/); [California DMV: provisional licensing](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/fast-facts/provisional-licensing-ffdl-19/) |
| CO | neutral | verified | [Colorado Driver Handbook (DR 2337, 12/05/24)](https://dmv.colorado.gov/sites/dmv/files/documents/DR_2337_Jan2025.pdf) |
| CT | neutral | verified | [Connecticut DMV: knowledge and vision test](https://portal.ct.gov/dmv/licenses-permits-ids/take-knowledge-vision-test); [Connecticut Driver's Manual (rev. March 2023)](https://portal.ct.gov/dmv/-/media/dmv/dmv-pdfs/drivers-manual-english.pdf) |
| DE | neutral | neutral | [Delaware Driver Manual (July 2026)](https://dmv.de.gov/forms/driver_serv_forms/pdfs/dr_frm_manual.pdf) |
| DC | verified | verified | [DC DMV: knowledge test](https://dmv.dc.gov/service/knowledge-test) |
| FL | verified | neutral | [FLHSMV: Class E knowledge exam](https://flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/class-e-knowledge-exam-driving-skills-test/); [FLHSMV: teen licensing and curfews](https://www.flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/) |
| GA | neutral | verified | [Georgia DDS: test and exams information](https://dds.georgia.gov/node/711) |
| HI | verified | verified | [City and County of Honolulu: online learner's permit test](https://www.honolulu.gov/csd/online-permit-test/) |
| ID | verified | neutral | [Idaho Transportation Department: taking the driver's test](https://itd.idaho.gov/guide/taking-the-drivers-test/) |
| IL | neutral | neutral | none read |
| IN | verified | verified | [Indiana BMV: knowledge exam](https://www.in.gov/bmv/licenses-permits-ids/learners-permits-and-drivers-licenses-overview/learners-permit/knowledge-exam/) |
| IA | verified | neutral | [Iowa DOT: manuals and practice tests](https://iowadot.gov/drivers-licenses-ids/driver-education/manuals-practice-tests) |
| KS | verified | neutral | [Kansas Department of Revenue: web-based written exam](https://www.ksrevenue.gov/press/2021/pr04062021.html) |
| KY | verified | neutral | [Kentucky State Police: driver testing](https://kentuckystatepolice.ky.gov/driver-testing) |
| LA | verified | neutral | [Louisiana OMV: Class E learner's permit requirements](https://expresslane.dps.louisiana.gov/CDLForms/CLASS%20E%20Learner's%20Permit%20requirements.pdf) |
| ME | neutral | neutral | none read |
| MD | verified | verified | [Maryland MVA: knowledge tests](https://mva.maryland.gov/licenses-ids/prepare-drivers-license-test/knowledge-tests) |
| MA | verified | neutral | [Massachusetts RMV: apply for a Class D learner's permit](https://www.mass.gov/how-to/apply-for-a-passenger-class-d-learners-permit) |
| MI | verified | neutral | [Michigan Secretary of State: online testing for adults](https://www.michigan.gov/sos/resources/news/2025/07/02/michigan-secretary-of-state-now-offers-online-drivers-license-testing-for-adults) |
| MN | verified | neutral | [Minnesota DVS: third-party online knowledge testing](https://dps.mn.gov/divisions/dvs/Pages/third-party-online-knowledge-testing.aspx) |
| MS | neutral | neutral | none read |
| MO | verified | verified | [Missouri State Highway Patrol: driver examination FAQ](https://apps.mshp.dps.mo.gov/MSHPWeb/PatrolDivisions/DVSD/DE/faqs.html) |
| MT | neutral | neutral | none read |
| NE | neutral | neutral | none read |
| NV | verified | verified | [Nevada DMV: teen driving written knowledge test](https://dmv.nv.gov/wtestteens.htm) |
| NH | verified | verified | [New Hampshire DMV: testing requirements](https://dmv.nh.gov/drivers-licensenon-driver-ids/driver-licensing-testing-requirements) |
| NJ | verified | neutral | [New Jersey MVC: knowledge test](https://www.nj.gov/mvc/license/knowledgetest.htm) |
| NM | neutral | neutral | none read |
| NY | verified | neutral | [New York DMV: prepare for and take your permit test](https://dmv.ny.gov/driver-license/prepare-and-take-your-permit-test) |
| NC | neutral | verified | [NCDMV: driver license tests](https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/driver-license-tests.aspx) |
| ND | neutral | neutral | none read |
| OH | verified | verified | [Ohio BMV: driver license and GDL](https://bmv.ohio.gov/dl-gdl.aspx) |
| OK | verified | verified | [Service Oklahoma: written test](https://oklahoma.gov/service/popular-services/written-test.html) |
| OR | verified | verified | [Oregon DMV: online knowledge testing](https://www.oregon.gov/odot/dmv/pages/online_services/online_knowledge_testing.aspx) |
| PA | verified | verified | [PennDOT driver's manual: knowledge test](https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual/online-drivers-manual/testing) |
| RI | neutral | neutral | none read |
| SC | verified | neutral | [SCDMV: beginner permits](https://www.dmv.sc.gov/driver-services/drivers-license/beginner-permits) |
| SD | neutral | neutral | none read |
| TN | verified | verified | [Tennessee Driver Services: knowledge permit test online](https://www.tn.gov/safety/driver-services/classd/teengdl/knowledge-test-online.html) |
| TX | kept | neutral | [Texas DPS: knowledge tests by driver education schools](https://www.dps.texas.gov/node/5515); [Texas DPS: Texas driver license for teens](https://www.dps.texas.gov/section/driver-license/how-apply-texas-driver-license-teen) |
| UT | neutral | verified | [Utah Driver License Division: written knowledge test](https://dld.utah.gov/written-knowledge-test/) |
| VT | neutral | neutral | none read |
| VA | verified | verified | [Virginia DMV: knowledge exam](https://www.dmv.virginia.gov/licenses-ids/exams/know-exam) |
| WA | verified | verified | [Washington DOL: do I need to take a test?](https://dol.wa.gov/node/254) |
| WV | neutral | neutral | none read |
| WI | verified | verified | [Wisconsin DMV: knowledge tests](https://wisconsindot.gov/Pages/dmv/teen-driver/teen-hw-aply/knowledge.aspx) |
| WY | neutral | neutral | none read |

## Still open

- Rules (`notableRules`) for the states with no manual read, and every state's
  permit age and question count not listed above.
- Manual links: these refused the automated reader and need a browser check:
  AL, AZ, AR, CO, CT, DE, DC (landing pages), IL (`ilsos.gov` PDF), ME, WY.
  Alaska's old link redirected to the DMV home page and was replaced.
- The 12 states with no official page read: ME, MS, MT, NE, NM, ND, RI, SD,
  VT, WV, WY, and IL (only a 2018 copy of the manual was readable).
- Oklahoma: `dmvName` is "DPS" in `data/states.ts`; the written test is run by
  Service Oklahoma. The page template prints "<State> <agency>", so the rename
  needs a wording check first.
- Other-language pages (es, vi, ko, zh) carry the same facts but do not print
  the sources line yet.

## Yearly refresh (run it when the year changes, and before each test season)

1. For each state, search the agency site for its knowledge-test page and its
   driver manual. Use the pages in `data/dmvStateSources.json` first; they are
   the ones that answered last time.
2. Read each page and check: question count and pass mark, permit age, retake
   wait and fee, online testing, and each `notableRules` line.
3. Record a row per fact in a new `<date>-verdicts.md` here. Fix what a source
   contradicts. Turn a neutral line into the official rule when a page states
   it. Turn a line back to neutral (`""`) when its source page is gone.
   Keep `retakeWaitTime` in step with `retakeInfo`.
4. Update `data/dmvStateSources.json` (pages and date) and the table above.
5. Fix the same line in every language file (`Es`, `Vi`, `Zh`, `Ko`): the rule
   arrays match the English file by position.
6. The year in titles and H1s ("Permit Practice Test 2026") lives in
   `data/stateLandingData.ts` `seo` blocks and the page templates under
   `app/[slug]`, `app/es/[slug]`, `app/vi/[slug]`, `app/ko/[slug]` and
   `app/zh/[slug]`. Change it only together with a real content check, and
   bump `STATE_PAGES_UPDATED_AT` in `lib/seoDates.ts`.
7. Run `npm test`, then `/seo-audit` after release.
