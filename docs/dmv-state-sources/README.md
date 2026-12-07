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
| AL | neutral | neutral | [Alabama Driver Manual](https://alea.gov/sites/default/files/Updated%20ALEA%20Driver's%20Manual%2012-5-24.pdf); [ALEA: Driver License Manuals](https://www.alea.gov/dps/driver-license/driver-license-manuals); [ALEA: Alabama Driver Manual (November 2024)](https://www.alea.gov/sites/default/files/Updated%20ALEA%20Driver's%20Manual%2012-5-24.pdf) |
| AK | verified | verified | [Alaska Driver Manual (rev. 10/2025)](https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf); [Alaska DMV: Sample Knowledge Test](https://online.dmv.alaska.gov/practiceknowledgetest/); [Alaska DMV: Instruction Permit](https://dmv.alaska.gov/credential-services/instruction-permit/) |
| AZ | verified | verified | [Arizona Driver License Manual (rev. August 2024)](https://apps.azdot.gov/files/mvd/mvd-forms-lib/99-0117.pdf); [ADOT MVD: Permit Test (at Home or in an Office)](https://azdot.gov/mvd/services/driver-license-ID/permit-test); [ADOT MVD: Written and Verbal Tests](https://azdot.gov/motor-vehicles/driver-services/written-and-verbal-tests) |
| AR | neutral | verified | [Arkansas Driver License Study Guide (July 2026)](https://media.ark.org/dps/Arkansas-DL-Manual-English-1.pdf); [Arkansas State Police: Arkansas Driver License Study Guide Vol. 1 Ed. 10 (July 2026)](https://dps.arkansas.gov/wp-content/uploads/Arkansas-DL-Manual-English.pdf); [Code of Arkansas Rules: 27 CAR Part 52 Noncommercial Driver's License Testing](https://webftp.blr.arkansas.gov/Home/FTPDocument?path=CAR%2FParts%2F27CARpt52.pdf) |
| CA | neutral | verified | [California Driver's Handbook: the testing process](https://www.dmv.ca.gov/portal/handbook/driver-handbook/the-testing-process/); [California DMV: provisional licensing](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/fast-facts/provisional-licensing-ffdl-19/); [California DMV: Instruction and Learner's Permits](https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/instruction-permits/) |
| CO | verified | verified | [Colorado Driver Handbook (DR 2337, 12/05/24)](https://dmv.colorado.gov/sites/dmv/files/documents/DR_2337_Jan2025.pdf); [Colorado DMV: Get Your Colorado Permit and Driver License (Under 21)](https://dmv.colorado.gov/permits-first-time-driver-license); [Colorado DMV: @Home Driving Knowledge Tests](https://dmv.colorado.gov/home-driving-knowledge-tests) |
| CT | verified | verified | [Connecticut DMV: knowledge and vision test](https://portal.ct.gov/dmv/licenses-permits-ids/take-knowledge-vision-test); [Connecticut Driver's Manual (rev. March 2023)](https://portal.ct.gov/dmv/-/media/dmv/dmv-pdfs/drivers-manual-english.pdf); [CT DMV: Get a Learner's Permit](https://portal.ct.gov/dmv/licenses-permits-ids/get-learners-permit) |
| DE | neutral | neutral | [Delaware Driver Manual (July 2026)](https://dmv.de.gov/forms/driver_serv_forms/pdfs/dr_frm_manual.pdf); [Delaware DMV: Driver license exam and road test page](https://dmv.de.gov/DriverServices/drivers_license/index.shtml?dc=dr_lic_road); [Delaware DMV: Applying for a learner's permit](https://dmv.de.gov/DriverServices/drivers_license/index.shtml?dc=dr_lic_apply) |
| DC | verified | verified | [DC DMV: knowledge test](https://dmv.dc.gov/service/knowledge-test); [DC DMV: Knowledge Tests](https://dmv.dc.gov/service/knowledge-tests); [DC DMV: Learner Permits and Provisional Licenses](https://dmv.dc.gov/service/learner-permits-and-provisional-licenses) |
| FL | verified | verified | [FLHSMV: Class E knowledge exam](https://flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/class-e-knowledge-exam-driving-skills-test/); [FLHSMV: teen licensing and curfews](https://www.flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/); [FLHSMV: Class E Knowledge Exam & Driving Skills Test](https://www.flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/class-e-knowledge-exam-driving-skills-test/) |
| GA | verified | verified | [Georgia DDS: test and exams information](https://dds.georgia.gov/node/711); [Georgia DDS: Drivers Manual](https://dds.georgia.gov/drivers-manual); [Georgia DDS: Test and Exams Information](https://dds.georgia.gov/testing-and-training/test-and-exams-information) |
| HI | verified | verified | [City and County of Honolulu: online learner's permit test](https://www.honolulu.gov/csd/online-permit-test/); [City and County of Honolulu CSD: Driver's License Procedures](https://www.honolulu.gov/csd/drivers-license-procedures/); [City and County of Honolulu CSD: Graduated Driver Licensing Program](https://www.honolulu.gov/csd/graduated-driver-licensing-program-gdl/) |
| ID | verified | verified | [Idaho Transportation Department: taking the driver's test](https://itd.idaho.gov/guide/taking-the-drivers-test/); [ITD: Idaho Driver's Handbook, July 2026](https://itd.idaho.gov/wp-content/uploads/2026/04/driver_manual.pdf); [ITD: Driving Handbooks](https://itd.idaho.gov/guide/driving-handbooks/) |
| IL | neutral | neutral | none read |
| IN | verified | verified | [Indiana BMV: knowledge exam](https://www.in.gov/bmv/licenses-permits-ids/learners-permits-and-drivers-licenses-overview/learners-permit/knowledge-exam/); [Indiana BMV: Knowledge Exam](https://www.in.gov/bmv/licenses-permits-ids/learners-permits-and-drivers-licenses-overview/learners-permit/knowledge-exam); [Indiana BMV: Indiana Driver's Manual (July 2026)](https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf) |
| IA | verified | verified | [Iowa DOT: manuals and practice tests](https://iowadot.gov/drivers-licenses-ids/driver-education/manuals-practice-tests); [Iowa DOT: Frequently Asked Questions - DMV](https://iowadot.gov/dmv-services/frequently-asked-questions-dmv); [Iowa DOT: Instruction Permit for Under Age 18](https://iowadot.gov/drivers-licenses-ids/get-or-renew-drivers-licenses-ids-permits/under-18-permit-license-or-id/instruction-permit-under-age-18) |
| KS | verified | verified | [Kansas Department of Revenue: web-based written exam](https://www.ksrevenue.gov/press/2021/pr04062021.html); [Kansas Department of Revenue: Kansas Driving Handbook (Revised February 2022)](https://www.ksrevenue.gov/pdf/dlhb.pdf); [Kansas Department of Revenue: Graduated Driver License Requirements](https://www.ksrevenue.gov/dovgdl.html) |
| KY | verified | verified | [Kentucky State Police: driver testing](https://kentuckystatepolice.ky.gov/driver-testing); [Kentucky State Police: Kentucky Driver Manual (updated 7-23-26)](https://wp.kentuckystatepolice.ky.gov/wp-content/uploads/2026/07/Kentucky-Driver-Manual_Updated_7-23-26.pdf); [Kentucky State Police: Driver Testing](https://www.kentuckystatepolice.ky.gov/driver-testing) |
| LA | verified | verified | [Louisiana OMV: Class E learner's permit requirements](https://expresslane.dps.louisiana.gov/CDLForms/CLASS%20E%20Learner's%20Permit%20requirements.pdf); [Louisiana OMV: Permits](https://expresslane.la.gov/omv/drivers/personal-driver-s-licenses/permits/); [Louisiana OMV: Student/Parent Information](https://expresslane.la.gov/omv/drivers/driver-s-education-information/student-parent-information/) |
| ME | verified | neutral | [Maine BMV: Drivers License Exam](https://www.maine.gov/sos/bmv/driver-licenses-and-ids/car-license/drivers-license-exam); [Maine BMV: How to Obtain a License](https://www.maine.gov/sos/bmv/driver-licenses-and-ids/car-license/how-to-obtain-a-license); [Maine BMV: Maine Driver's License Manual (PDF)](https://www.maine.gov/sos/sites/maine.gov.sos/files/inline-files/motoristhandbook.pdf) |
| MD | verified | verified | [Maryland MVA: knowledge tests](https://mva.maryland.gov/licenses-ids/prepare-drivers-license-test/knowledge-tests); [Maryland MVA: Prepare for a Driver's License Test](https://mva.maryland.gov/licenses-ids/prepare-drivers-license-test); [Maryland MVA: Maryland Driver's Manual DL-002 (PDF)](https://mva.maryland.gov/Documents/DL-002.pdf) |
| MA | verified | neutral | [Massachusetts RMV: apply for a Class D learner's permit](https://www.mass.gov/how-to/apply-for-a-passenger-class-d-learners-permit); [Mass.gov RMV: Learner's Permit Exam Overview (via search index only)](https://www.mass.gov/doc/learners-permit-exam-overview/download); [Mass.gov RMV: Learner's Permit FAQs, revised 07/06/2022 (via search index only)](https://www.mass.gov/doc/learners-permit-knowledge-test-faqs/download) |
| MI | verified | verified | [Michigan Secretary of State: online testing for adults](https://www.michigan.gov/sos/resources/news/2025/07/02/michigan-secretary-of-state-now-offers-online-drivers-license-testing-for-adults); [Michigan SOS: New drivers (18 and older)](https://www.michigan.gov/sos/license-id/new-drivers-18-older); [Michigan SOS: New drivers (under 18)](https://www.michigan.gov/sos/license-id/new-drivers-under-18) |
| MN | verified | verified | [Minnesota DVS: third-party online knowledge testing](https://dps.mn.gov/divisions/dvs/Pages/third-party-online-knowledge-testing.aspx); [Minnesota DVS: Minnesota Driver's Manual, June 2026 (PDF)](https://assets.dps.mn.gov/files/dvs/dvs-class-d-drivers-manual-english.pdf); [Minnesota DVS: Driver education (instruction permit FAQ)](https://dps.mn.gov/divisions/dvs/license-and-id/driver-education) |
| MS | verified | neutral | [Mississippi DPS Driver Service Bureau: Regular Learner's Permit](https://www.driverservicebureau.dps.ms.gov/Drivers/Learners_Permit); [Mississippi DPS: Driver's License Manual, Revised December 2024 (PDF)](https://www.driverservicebureau.dps.ms.gov/sites/default/files/2025-02/1.15.2025%20Revised%20MDPS%20Driver's%20Manual.pdf); [Mississippi DPS: Knowledge Testing policy (PDF)](https://www.driverservicebureau.dps.ms.gov/sites/default/files/2025-12/Website%20Testing%20Policy_0.pdf) |
| MO | verified | verified | [Missouri State Highway Patrol: driver examination FAQ](https://apps.mshp.dps.mo.gov/MSHPWeb/PatrolDivisions/DVSD/DE/faqs.html); [Missouri DOR: Driver Guide, Revised August 2026 (PDF)](https://dor.mo.gov/forms/Driver%20Guide.pdf); [Missouri State Highway Patrol: Driver Examination FAQs](https://statepatrol.dps.mo.gov/divisions/driver-and-vehicle-safety-division/de-faqs) |
| MT | neutral | verified | [Montana MVD: Montana Driver Manual, Revised April 2024 (PDF)](https://mvdmt.gov/wp-content/uploads/2026/05/25-0100M-Montana-Driver-Manual-English-05.26.pdf); [Montana Legislature: MCA 61-5-106 Learner licenses](https://leg.mt.gov/bills/mca/title_0610/chapter_0050/part_0010/section_0060/0610-0050-0010-0060.html) |
| NE | neutral | verified | [Nebraska DMV: Driver's Manuals](https://dmv.nebraska.gov/dl/manuals); [Nebraska DMV: Class O Driver's Manual, January 2025 (PDF)](https://dmv.nebraska.gov/sites/default/files/doc/Class%20O%20Drivers%20Manual-English%201-2025.pdf); [Nebraska DMV: Driver License Examiner Policies and Procedures Manual (PDF, 11 Sep 2026)](https://dmv.nebraska.gov/sites/default/files/doc/dls/DLE%20ENTIRE%2011Sep2026.pdf) |
| NV | verified | verified | [Nevada DMV: teen driving written knowledge test](https://dmv.nv.gov/wtestteens.htm); [Nevada DMV: New Adult Drivers (18+) Written Knowledge Test](https://dmv.nv.gov/wtestadult.htm); [Nevada DMV: DMV Handbooks & Resources](https://dmv.nv.gov/dlhandbook.htm) |
| NH | verified | verified | [New Hampshire DMV: testing requirements](https://dmv.nh.gov/drivers-licensenon-driver-ids/driver-licensing-testing-requirements); [NH DMV: Driver Licensing Testing Requirements (via search index; 403 to direct fetch)](https://www.dmv.nh.gov/drivers-licensenon-driver-ids/driver-licensing-testing-requirements); [NH DMV: New Hampshire Driver's Manual PDF (via search index; 403 to direct fetch)](https://www.dmv.nh.gov/sites/g/files/ehbemt416/files/inline-documents/nhdm.pdf) |
| NJ | verified | verified | [New Jersey MVC: knowledge test](https://www.nj.gov/mvc/license/knowledgetest.htm); [NJ MVC: New Jersey Driver Manual 2026 (PDF)](https://www.nj.gov/mvc/pdf/license/drivermanual.pdf); [NJ MVC: First Driver License/ID (17 and over)](https://www.nj.gov/mvc/license/firstlic.htm) |
| NM | neutral | verified | [NM MVD: Apply for a Learner's Permit](https://www.mvd.newmexico.gov/nm-drivers-licenses-ids/drivers-license/apply-for-a-learners-permit/); [NM MVD: Driver Procedures Manual, Chapter 2: Non-Commercial License](https://www.mvd.newmexico.gov/chapter-2-non-commercial-license/); [NM MVD: Driver Procedures Manual, Chapter 11: Road and Written Test Requirements](https://www.mvd.newmexico.gov/chapter-11-road-and-written-test-requirements/) |
| NY | verified | neutral | [New York DMV: prepare for and take your permit test](https://dmv.ny.gov/driver-license/prepare-and-take-your-permit-test); [NY DMV: Driver's Manual, Chapter 1: Driver Licenses](https://dmv.ny.gov/new-york-state-drivers-manual-and-practice-tests/chapter-1-driver-licenses); [NY DMV: New York State Driver's Manual and Practice Tests](https://dmv.ny.gov/new-york-state-drivers-manual-practice-tests) |
| NC | verified | verified | [NCDMV: driver license tests](https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/driver-license-tests.aspx); [NCDMV: Driver License Sample Test Questions](https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/test.aspx); [NCDMV: Get a Level 1 Limited Learner Permit](https://www.ncdot.gov/dmv/license-id/driver-licenses/new-drivers/Pages/level1.aspx) |
| ND | verified | verified | [NDDOT: How to Apply for a Learner's Permit](https://www.dot.nd.gov/driver/how-apply-learners-permit); [NDDOT: Driver License](https://www.dot.nd.gov/driver/driver-license); [NDDOT: Noncommercial Driver License Manual page](https://www.dot.nd.gov/driver/noncommercial-driver-license-manual) |
| OH | verified | verified | [Ohio BMV: driver license and GDL](https://bmv.ohio.gov/dl-gdl.aspx); [Ohio BMV: Temporary Permit / Probationary Driver Licensing (dl-gdl)](https://www.bmv.ohio.gov/dl-gdl.aspx); [Ohio BMV: General forms and manuals](https://www.bmv.ohio.gov/forms-general.aspx) |
| OK | verified | verified | [Service Oklahoma: written test](https://oklahoma.gov/service/popular-services/written-test.html); [Service Oklahoma: Apply for a Learner Permit](https://oklahoma.gov/service/all-pages/learner-permit.html); [Service Oklahoma: Oklahoma Driver Manual (PDF)](https://oklahoma.gov/content/dam/service-oklahoma/Documents/OklahomaDriverManual.pdf) |
| OR | verified | verified | [Oregon DMV: online knowledge testing](https://www.oregon.gov/odot/dmv/pages/online_services/online_knowledge_testing.aspx); [Oregon DMV: Oregon Driver Manual - Testing](https://www.oregon.gov/odot/dmv/pages/online_manual/testing.aspx); [Oregon DMV: Get an Instruction Permit - Under 18](https://www.oregon.gov/odot/dmv/teen/pages/permit.aspx) |
| PA | verified | verified | [PennDOT driver's manual: knowledge test](https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual/online-drivers-manual/testing); [PennDOT: Online Driver's Manual, Chapter 1: Applying for a Learner's Permit](https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual/online-drivers-manual/applying-for-a-learners-permit); [PennDOT: Remote Learner's Permit Knowledge Testing Pilot](https://www.pa.gov/agencies/penndot/research-planning-and-innovation/innovation-at-penndot/focus-on-innovations-2025/driver-and-vehicle-services/remote-learners-permit-testing-pilot-expands-access-to-services) |
| RI | neutral | neutral | [CCRI: Rhode Island Driver Education & Traffic Safety](https://www.ccri.edu/workforce/transportation/DriverEd.html); [RI General Assembly: R.I. Gen. Laws 31-10-6 Graduated licensing for person under the age o](https://webserver.rilegislature.gov/Statutes/TITLE31/31-10/31-10-6.htm); [RI DMV: Knowledge Exams (blocked here; search snippet only)](https://dmv.ri.gov/licenses-permits-ids/permits-tests/knowledge-exams) |
| SC | verified | neutral | [SCDMV: beginner permits](https://www.dmv.sc.gov/driver-services/drivers-license/beginner-permits); [SCDMV: Beginner's Permit](https://dmv.sc.gov/driver-services/drivers-license/beginner-permits); [SCDMV: Driving Tests](https://dmv.sc.gov/driver-services/drivers-license/testing) |
| SD | neutral | verified | [SD DPS: South Dakota Driver License Testing Information](https://www.sd.gov/kb_view.do?sys_kb_id=24f07acd87934350e0410f28cebb35a4); [SD DPS: South Dakota Driver License Manual (PDF, rev. 11/2024)](https://www.sd.gov/sys_attachment.do?sys_id=d5f0bacd87934350e0410f28cebb35bf); [SD DPS: Instruction Permit flyer (effective 7/1/2025)](https://www.sd.gov/sys_attachment.do?sys_id=efa15b9d47933e10a497127ba26d4330) |
| TN | verified | verified | [Tennessee Driver Services: knowledge permit test online](https://www.tn.gov/safety/driver-services/classd/teengdl/knowledge-test-online.html); [TN Dept of Safety: Teen/Graduated Driver License](https://www.tn.gov/safety/driver-services/classd/teengdl.html); [TN Dept of Safety: Comprehensive Driver License Manual (PDF)](https://www.tn.gov/content/dam/tn/safety/documents/DL_Manual.pdf) |
| TX | verified | verified | [Texas DPS: knowledge tests by driver education schools](https://www.dps.texas.gov/node/5515); [Texas DPS: Texas driver license for teens](https://www.dps.texas.gov/section/driver-license/how-apply-texas-driver-license-teen); [Texas DPS: Texas Driver Handbook DL-7 (PDF, rev. January 2026)](https://www.dps.texas.gov/internetforms/getForm.ashx?id=DL-7.pdf) |
| UT | verified | verified | [Utah Driver License Division: written knowledge test](https://dld.utah.gov/written-knowledge-test/); [Utah DLD: Learner Permit](https://dld.utah.gov/learner-permit/); [Utah DLD: Utah Driver Handbook 2026 (PDF)](https://dld.utah.gov/wp-content/uploads/Driver-Handbook-2026.pdf) |
| VT | verified | verified | [Vermont DMV: Driver's Manual (VN-007)](https://dmv.vermont.gov/sites/dmv/files/documents/VN-007-Drivers_Manual.pdf); [Vermont DMV: FAQ How long do I have to wait to re-test if I fail?](https://dmv.vermont.gov/faq/how-long-do-i-have-to-wait-to-re-test-if-i-fail); [Vermont DMV: Driver Education (manual links)](https://dmv.vermont.gov/driver-education) |
| VA | verified | verified | [Virginia DMV: knowledge exam](https://www.dmv.virginia.gov/licenses-ids/exams/know-exam); [Virginia DMV: Apply for a Learner's Permit](https://www.dmv.virginia.gov/licenses-ids/learners/apply); [Virginia DMV: Remote Testing in Schools](https://www.dmv.virginia.gov/licenses-ids/learners/remote-test) |
| WA | verified | verified | [Washington DOL: do I need to take a test?](https://dol.wa.gov/node/254); [WA DOL: Do I need to take a test?](https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/do-i-need-take-test); [WA DOL: Get your learner permit](https://dol.wa.gov/driver-licenses-and-permits/get-your-first-license-or-permit/get-your-learner-permit) |
| WV | verified | verified | [WV DMV: Driver's Licensing Handbook (PDF)](https://webapps.transportation.wv.gov/TWS/DMV/Drivers_Licensing_Handbook.pdf); [WV DMV: What You Should Know (online knowledge test notes)](https://dmv.wv.gov/what-you-should-know); [WV DMV: Graduated Driver's Licensing (GDL)](https://dmv.wv.gov/graduated-drivers-licensing-gdl) |
| WI | verified | verified | [Wisconsin DMV: knowledge tests](https://wisconsindot.gov/Pages/dmv/teen-driver/teen-hw-aply/knowledge.aspx); [Wisconsin DMV: Instruction permit (temps)](https://wisconsindot.gov/Pages/dmv/teen-driver/yr-frst-lcns/permit.aspx); [Wisconsin DMV: Motorists' Handbook BDS126 (2026)](https://wisconsindot.gov/documents/dmv/shared/bds126-motorists-handbook.pdf) |
| WY | verified | verified | [WYDOT: Driver License - Testing](https://www.dot.state.wy.us/home/driver_license_records/driver-license/testing.html); [WYDOT: Driver License - Learner Permits](https://www.dot.state.wy.us/home/driver_license_records/driver-license/learner-permits.html); [WYDOT: Rules of the Road, Driver License Manual 2021](https://www.dot.state.wy.us/files/live/sites/wydot/files/shared/Driver_Services/Help%20Documents%20and%20Manuals/2021%20Drivers%20License%20manual_ClassC_web.pdf) |

## Second run: Dec 7 2026, all 51 states

Every state was read again, official pages only. Notes per fact are in
`2026-12-07-full-run-verdicts.md`.

- **Counts and ages fixed from official pages.** Iowa is 25 questions with 80%
  to pass (was 35 and 28). West Virginia passes at 19 of 25 (was 20). New
  Mexico passes at 70% (was 80%). Minimum permit age is 15 in Kentucky (was
  16), Wisconsin and Oklahoma (both were 15 years 6 months).
- **Pass rules that one number misstates** now carry a `passRule`: Georgia (15
  of 20 on each of two tests), Indiana (80% on each of two parts), New York
  (14 of 20 with 2 of the 4 sign questions), Wisconsin (a separate signs
  test), New Mexico (70% or better), beside Virginia.
- **Empty lines filled.** 20 retake lines and 11 online lines now state the
  official rule. Nine retake lines and ten online lines stay empty.
- **Who gives the test** added for Arkansas (State Police), Hawaii (county
  offices) and Idaho (county sheriff's offices).
- **Texas and Minnesota online lines rewritten.** Neither agency's pages
  describe a test taken at home.
- **37 dead manual links replaced**, each checked to load.

## Third run: Dec 7 2026, rule lines and question counts

Every `notableRules` line (129 across 51 states) was checked against an
official page, the driver manual or the state's statute site, and the 20
states with no confirmed question count were looked up again in their manuals.
Notes per line are in `2026-12-07-rules-run-verdicts.md`.

- **Rules:** 79 supported, 44 contradicted and replaced in every language that
  has the state, 6 not found.
- **Removed, no official source states them:** Arkansas (driver education and
  logged hours), California (46 questions and 38 correct for under 18),
  Vermont (winter part of the road test).
- **Question counts:** no manual or agency page states one for any of the 20
  states. Michigan's 80% pass mark and Mississippi's 80% were confirmed.
- **Leads not acted on:** Mississippi's 2023 manual says 20 questions (the site
  says 30; the December 2024 edition gives no count). Rhode Island's state
  college says its driver education final is the knowledge test with a 70%
  pass mark (the site says 20 of 25). California's permit page says the pass
  mark is 80% and gives no count (the site says 38 of 46).

## Still open

- **Question count not on any official page read** (the site keeps its earlier
  figure): AL, AR, CA, CO, DC, DE, IL, IN, KY, MI, MN, MS, MT, ND, NM, RI, SC,
  SD, TX, WY. Pass mark also not found for AL, AR, DC, DE, IL, MI, MS, MT, ND,
  RI, SC.
- **Illinois**: `ilsos.gov` refused every reader, so nothing was confirmed.
- **Read through a search index only, not the page**: Massachusetts, New
  Hampshire, Rhode Island and most of Arizona (their sites block automated
  readers). Their lines were left as they were.
- **Manual links**: Ohio's replacement did not load and Arizona's could not be
  checked, so both keep the old link.
- **Rule lines not checked:** Illinois, all three (site unreadable).
- **Rule lines resting on statutes only**, because the agency site refused
  readers: Arizona, Massachusetts, New Hampshire, Rhode Island, Washington.
- Oklahoma: `dmvName` is "DPS" in `data/states.ts`; the test is run by Service
  Oklahoma (`testGivenBy` says so in the facts table, the FAQ still says DPS).
- Permit ages with conditions (driver education enrollment in IN, KY, MT, NE,
  NJ, OK, WA, WI) show the lowest age without the condition.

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
