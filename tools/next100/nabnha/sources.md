# NAB Nursing Home Administrators Line of Service Exam (NHA): sources

Every question in this bank is original. Nothing is taken from NAB's exams, NAB's study guide or
practice exams, or any commercial prep, reworded or not. Each fact in `facts.py` was read in one of
the primary sources below on the date shown; the tag on each fact names the document it came from.

Research done 2026-12-07. PDFs were fetched and read as text; quotes below are from those reads.

## Which exam this is

Licensure as a nursing home administrator needs two NAB exams: CORE (125 items, common to every
line of service) and one line of service exam. This bank is the **NHA line of service exam** only.
Tigertest has no NAB exam yet (checked `lib/exams.ts` and `lib/testCatalog.ts`, and
`scripts/check-duplicates.ts nabnha` printed CLEAR), so it is not a duplicate. CORE, RC/AL and HCBS
would each be a different paper with different weights.

## Outline

- **Nursing Home Administrator (NHA) Domains of Practice, "NHA - Effective with 03.01.2022 Exams"**
  (NAB, 3 pages, PDF created 2021-04-21).
  https://higherlogicdownload.s3.amazonaws.com/NABWEB/83f96e48-ff33-4aa9-a7b1-6b20b4ac6dcf/UploadedImages/Documents/Domains_of_Practice_NHA_-_03-01-2022.pdf
  fetched 2026-12-07. Gave every knowledge statement tested on the NHA exam: 1A Quality of Care
  (1A1, 1A2, 1A4, 1A6 to 1A11), 1B Quality of Life (1B1 to 1B7, 1B9 to 1B17), 1C Ancillary Services
  (1C1, 1C3, 1C5 to 1C8), 2A Financial Management (2A5 to 2A7, 2A10), 2B Risk Management (2B1, 2B4,
  2B7 to 2B9, 2B11 to 2B13), 2C Human Resources (2C4 to 2C8, 2C10, 2C13), 3A Care Setting (3A1 to
  3A4, 3A6 to 3A8), 3B Regulatory Compliance (3B1 to 3B10). The topics in `topics.json` are these
  statements, grouped.
- **NAB: Domains of Practice page.** https://nabweb.org/nab-domains-of-practice fetched 2026-12-07.
  The 2022 domains (Care, Services, and Supports; Operations; Environment and Quality; Leadership
  and Strategy) are "effective through June 30, 2027, exams". The 2026 Professional Practice
  Analysis produced nine stand-alone domains (Quality of Care, Quality of Life, Financial
  Management, Risk Management, Human Resources, Care Setting, Regulatory Compliance, Leadership,
  Organizational Strategy) "effective with July 1, 2027, exams"; NAB says the update "does not
  change what administrators are expected to know", content is reorganized. The nine 2026 domain
  names match the 2022 subdomains this bank is built on, so the bank's categories carry over.
- **NAB: Domains of Practice (CE provider page).** https://engage.nabweb.org/ce-provider/domains-of-practice
  fetched 2026-12-07. Confirmed the 2022 domains took effect with July 1, 2022 exams, that the NHA
  line of service exam has three domains, and gave the links to the outline PDFs.

## Format

- **NAB Exam Candidate Handbook** (Pearson VUE publication #619900, PDF created 2026-09-29, 26
  pages). https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/619900.pdf
  (linked from https://nabweb.org/seeking-licensure/exam-candidate-handbook) fetched 2026-12-07.
  Gave: the NHA exam "has 75 questions, which includes 15 non-scored, pretest questions", "one hour
  and 30 minutes" seat time with "one hour and 10 minutes to answer questions"; four answer choices,
  one correct; exam specifications NHA Domain 1 45%, Domain 2 28%, Domain 3 27%, Domain 4 0%, 60
  scored and 15 unscored items; question types (knowledge, interpretation, problem-solving and
  evaluation); scale of 50 to 150 with "a scaled score of 113 as a passing score"; no more than four
  attempts at CORE, NHA or RC/AL in an exam cycle (July 1 to June 30) from January 1, 2026; a new
  application and a new 90-day window for each retake; both CORE and a line of service exam are
  required.
- **NAB: Exam Information.** https://nabweb.org/exam-info fetched 2026-12-07. Same counts (60
  scored, 15 pretest, 75 total, 90 minutes), Pearson VUE delivery, attempt limits.
- **NAB Recommended References, "Last Updated on August 18, 2023"** (NHA page).
  https://higherlogicdownload.s3.amazonaws.com/NABWEB/83f96e48-ff33-4aa9-a7b1-6b20b4ac6dcf/UploadedImages/Exam_Reference_Lists/2023_August_NAB_Examinations_Recommended_Reference_List.pdf
  fetched 2026-12-07. Names the textbooks (not read, not used) and the official websites and CMS
  manuals the NHA exam draws on: OSHA, DOL, the Life Safety Code, and State Operations Manual
  Chapter 7 and Appendices I, J, P, Q, Z and PP. The law and manuals below are the ones it points
  to or the regulations those manuals implement.

## Law and standards

- **42 CFR Part 483, Requirements for States and Long Term Care Facilities** (10-1-25 edition,
  govinfo). https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/pdf/CFR-2025-title42-vol5-part483.pdf
  fetched 2026-12-07. Subpart B (483.1 to 483.95): resident rights, abuse reporting, admission,
  transfer and discharge, assessment, care planning, quality of life and care, physician, nursing,
  pharmacy, laboratory, dental, food and nutrition, rehabilitation, administration, facility
  assessment, emergency preparedness, QAPI, infection control, compliance and ethics, physical
  environment, training. Subpart C (PASARR), Subpart D (nurse aide training, registry, paid feeding
  assistants). The main source for most facts.
- **42 CFR Part 488, Survey, Certification, and Enforcement Procedures** (10-1-25 edition).
  https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/pdf/CFR-2025-title42-vol5-part488.pdf
  fetched 2026-12-07. Subparts E and F: survey frequency, teams, extended and abbreviated surveys,
  definitions of immediate jeopardy and substandard quality of care, remedy categories, the 3 and 6
  month rules, temporary management, informal dispute resolution, the 35 percent reduction.
- **42 CFR Part 409, Hospital Insurance Benefits** (10-1-25 edition).
  https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/pdf/CFR-2025-title42-vol2-part409.pdf
  fetched 2026-12-07. Posthospital SNF care: 3-day stay, 100 days, days 1 to 20 and 21 to 100,
  benefit period.
- **29 CFR Part 1904, Recording and Reporting Occupational Injuries and Illnesses** (7-1-25
  edition). https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol5/pdf/CFR-2025-title29-vol5-part1904.pdf
  fetched 2026-12-07. Recording criteria, 7 calendar days, annual summary and posting dates,
  5-year retention, 8-hour and 24-hour reports.
- **29 CFR 1910.1030, Bloodborne pathogens** (OSHA).
  https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030 fetched 2026-12-07.
  Hepatitis B vaccination within 10 working days, record retention, recapping, labels.
- **45 CFR Part 164, Security and Privacy (HIPAA)** (10-1-25 edition).
  https://www.govinfo.gov/content/pkg/CFR-2025-title45-vol2/pdf/CFR-2025-title45-vol2-part164.pdf
  fetched 2026-12-07. Access, amendment, accounting of disclosures, breach notification,
  documentation retention.
- **CMS State Operations Manual, Appendix PP, Guidance to Surveyors for Long Term Care Facilities**
  (Rev. 232, issued 07-23-25, 926 pages).
  https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_pp_guidelines_ltcf.pdf
  fetched 2026-12-07. Definitions (physical and chemical restraint, injury of unknown source),
  weight loss parameters, CPR, gradual dose reduction, food danger zone, cooling and dishwasher
  temperatures, baseline care plan content. Facts from it say "CMS surveyor guidance" in the
  sentence, because it is guidance and not regulation.
- **CMS State Operations Manual, Chapter 7, Survey and Enforcement Process for Skilled Nursing
  Facilities and Nursing Facilities** (sections revised through Rev. 244, 06-26-26).
  https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/som107c07pdf.pdf fetched
  2026-12-07. Scope and severity grid, severity levels, plan of correction (10 calendar days, five
  elements), informal dispute resolution timing.
- **CMS State Operations Manual, Appendix Z, Emergency Preparedness.**
  https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_z_emergprep.pdf
  fetched 2026-12-07. Read to check the exercise exemption wording against 42 CFR 483.73.
- **CMS State Operations Manual, Appendix Q, Core Guidelines for Determining Immediate Jeopardy**
  (Rev. 228, 12-13-24). https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_q_immedjeopardy.pdf
  fetched 2026-12-07. Read for the immediate jeopardy definition; no fact rests on it alone.
- **CMS Payroll-Based Journal Policy Manual, Version 2.8** (August 2026).
  https://www.cms.gov/files/document/pbj-policy-manual-v2-8-august-2026.pdf fetched 2026-12-07.
  Fiscal quarters, the 45th calendar day deadline, hours paid to work, meal breaks.
- **CMS: Patient Driven Payment Model page.**
  https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/pdpm.html fetched 2026-12-07.
  PDPM effective October 1, 2019; list of fact sheets.
- **CMS PDPM Fact Sheet: Variable Per Diem Adjustment** (last revised 2-14-19).
  https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/pdpm_fact_sheet_vpd_v3_508.pdf
  fetched 2026-12-07. PT and OT schedule (1.00 for days 1 to 20, 0.98 for days 21 to 27, and on),
  NTA schedule (3.0 for days 1 to 3, 1.0 for days 4 to 100).
- **CMS PDPM overview presentation** (December 4, 2018).
  https://www.cms.gov/outreach-and-education/outreach/npc/downloads/2018-12-04-internal-presentation.pdf
  fetched 2026-12-07. Five case-mix components, classification basis, optional Interim Payment
  Assessment, 25% combined group and concurrent therapy warning.

## Could not be confirmed

- **Weights below the domain.** NAB publishes weights for the three domains only. The split of each
  domain across its subdomains is Tigertest's own, by the number of NHA knowledge statements.
- **A percentage pass mark.** NAB reports a scaled score (113 on 50 to 150). The 70% line is
  Tigertest's practice line.
- **CMS Five-Star Quality Rating technical users' guide.** The September 2026 PDF returned 404, so
  no fact rests on it. Statement 3B6 (CMS Quality Measures) has no fact of its own for that reason;
  it is covered only where the regulation itself touches it (QAPI data, PBJ, MDS transmission).
- **Life Safety Code (NFPA 101) and NFPA 99 and 110 text, and SOM Appendix I.** Not read (NFPA
  text is not free to fetch). Fire safety and maintenance figures come from 42 CFR 483.90 and from
  CMS's own survey form CMS-2786R (see "Second run" below), which states what surveyors check
  under the 2012 Life Safety Code. Those facts name the CMS form in the sentence. No door,
  corridor width or construction-type figure is in the sheet.
- **MDS 3.0 RAI User's Manual.** Not read (large manual). Assessment timing facts come from 42 CFR
  483.20 and the CMS PDPM papers only; no ARD window or item-set detail is in the sheet.
- **paragraph numbers.** Tags give the section and, where it was seen in the text, the paragraph.
  A few tags stop at the paragraph letter on purpose. One cross-reference in 42 CFR 483.15(c)(8)
  still points to 483.70(k) for facility closure; in the 10-1-25 edition the closure rule is
  483.70(l), and the tag uses that.

## Left out

- **The 2024 minimum staffing rule.** The 10-1-25 edition of 42 CFR 483.35 carries the May 2024
  rule (3.48 total nurse hours per resident day, 0.55 RN, 2.45 nurse aide, RN on site 24 hours a
  day 7 days a week). It has been under court challenge and legislative delay, so it is pending
  reform: no fact uses those numbers, the older 8-consecutive-hours RN rule, or the waiver terms.
- **Dollar amounts that are indexed or change**: civil money penalty ranges, Medicare coinsurance
  and deductible amounts, exam and score transfer fees, the SSI resource limit itself. (The $100,
  $50 and $200 resident fund figures are fixed in the regulation text and are kept.)
- **State rules**: state licensure requirements, state bed-hold periods, state nurse staffing
  ratios, state record retention periods and state exams. The exam is national; where a federal
  rule defers to the State, the fact says so.
- **CORE-only content**: the Leadership and strategy domain (0% on NHA) and the knowledge
  statements missing from the NHA outline (for example most employment law in 2C1 to 2C3, budgeting
  and accounting in 2A1 to 2A4). FMLA (29 CFR Part 825, 7-1-25 edition) was fetched and read, then
  left out for this reason.
- **Textbooks** on NAB's reference list (Pratt, Singh, Pozgar, Baker and others): not read, so no
  management theory, accounting ratio or leadership model is in the sheet.
- **Clinical practice detail** beyond what the regulation or CMS guidance states (drug choices,
  wound treatment, pressure injury staging). An administrator's exam tests the rule, the deadline
  and the responsible role.
- **Format facts** (question count, time, pass mark, attempts) are in `spec.json` facts, landing
  and FAQs only, never in questions.

## After the fact gate (2026-12-07)

The fact gate cut 23 facts as common sense or repeats. Five topics were left with no fact. One was
filled by moving F015 (the pharmacist's report to the attending physician, medical director and
director of nursing) to the medical director topic. Four facts were added, each read on 2026-12-07
in the text of a source already listed above:

- F210, 42 CFR 409.34(a) (10-1-25 edition, Part 409 above): skilled rehabilitation at least 5 days
  a week meets the daily basis requirement when it is not available 7 days a week.
- F211, 42 CFR 483.120(b) and (c) (10-1-25 edition, Part 483 Subpart C above): the State provides
  or arranges specialized services; the nursing facility provides services of lesser intensity.
- F212, 42 CFR 483.5, definition of nurse aide (10-1-25 edition, Part 483 above): a person who
  volunteers without pay, a licensed health professional and a registered dietitian are not nurse
  aides.
- F213, 42 CFR 483.90(d)(3) (10-1-25 edition, Part 483 above): regular inspection of bed frames,
  mattresses and bed rails for entrapment, and compatibility of parts bought separately.

No web search was available for this pass, so nothing outside the documents already fetched was
used. Transportation has no fact of its own: the regulation's only transport rules (help arranging
transport to dental and other appointments) were cut as common sense.

## Second run (2026-12-07): the deferral and one-fact topics

The earlier run was deferred because the topic "facility management and maintenance" had no fact.
This run read one new official source and re-read sections of 42 CFR Part 483, then added 43 facts
(F214 to F256): six for facility management and maintenance, and a second fact (or more) for every
topic that had only one, so a single cut cannot empty a topic. F213 (bed inspection) stays out.

- **NAB retirement check.** The NAB Domains of Practice page (above) still gives the 2022 NHA
  outline as in use through June 30, 2027 exams, with the reorganized nine-domain outline from
  July 1, 2027. The exam is not retired or replaced within three months.
- **Form CMS-2786R, Fire Safety Survey Report, 2012 Life Safety Code, Health Care** (CMS, form
  revision 07/2018, 50 pages). https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms2786r.pdf
  (linked from https://www.cms.gov/medicare/cms-forms/cms-forms/cms-forms-items/cms009335, which
  lists the revision date as 2018-07-01) fetched 2026-12-07 and read as text. Gave, by K-tag: K291
  emergency lighting of at least 1 and a half hours; K346 fire alarm out of service more than 4
  hours in 24; K531 monthly firefighter's service operation with a written record; K712 fire
  drills at least quarterly on each shift and the coded announcement between 9:00 PM and 6:00 AM;
  K741 smoking rules (patients classified as not responsible, ashtrays, metal containers with
  self-closing covers); K754 the 32 gallon receptacle limit; K781 portable space heaters and the
  212 degrees F limit; K914 receptacle testing at intervals of no more than 12 months; K918
  generator service within 10 seconds, weekly inspection, 30 minutes under load 12 times a year
  at 20 to 40 day intervals, and 4 continuous hours once every 36 months. The form is older than
  five years; it is the form CMS's page lists as current on the fetch date, and 42 CFR 483.90
  still adopts the 2012 Life Safety Code and NFPA 99.
- **42 CFR 483.90, Physical environment** (current text, Cornell LII copy of the eCFR).
  https://www.law.cornell.edu/cfr/text/42/483.90 fetched 2026-12-07. Gave: positive latching
  hardware and the roller latch ban (a)(1)(ii); ceiling suspended curtains for facilities
  initially certified after March 31, 1992 (e)(1)(v); variations in room size and occupancy
  permitted by CMS, or the survey agency for a nursing facility (e)(3); handrails on each side of
  corridors (i)(3). Also read and left out as common sense: equipment in safe operating
  condition (d)(2), water supply procedures (i)(1), ventilation (i)(2), pest control (i)(4).
- **42 CFR 483.10, Resident rights** (same copy). https://www.law.cornell.edu/cfr/text/42/483.10
  fetched 2026-12-07. Gave: court-appointed representative (b)(7); room sharing with a spouse
  (e)(4) and written notice of a room or roommate change (e)(6); advance directive information
  (g)(12)(iii) to (v); grievance official and written grievance decisions (j)(4).
- **42 CFR 483.20, 483.21, 483.24, 483.30, 483.40, 483.50, 483.65, 483.70, 483.71 and 483.95**
  (same copy, each at https://www.law.cornell.edu/cfr/text/42/483.NN, reached from the Subpart B
  contents page https://www.law.cornell.edu/cfr/text/42/part-483/subpart-B) fetched 2026-12-07.
  Gave: referral for level II resident review at a significant change 483.20(e)(2); comprehensive
  plan in place of the baseline plan, the not-practicable explanation and the PASARR rationale
  483.21(a)(2), (b)(1)(iii), (b)(2)(ii); no pattern of decreased social interaction 483.40(b)(2);
  laboratory and radiology rules 483.50; written physician order for specialized rehabilitative
  services 483.65; medical director 483.70(g); transfer agreement terms 483.70(i); facility
  assessment content, involvement and uses 483.71; training program coverage 483.95.
- **Left out on this pass.** The civil money penalty amounts for a false assessment certification
  (483.20(j), indexed each year). Physician services 24 hours a day for emergencies (483.30(d)),
  help with transport to diagnostic services (483.50) and the pest control, ventilation and water
  rules, all read and judged common sense.
- **Could not be confirmed.** 42 CFR 483.71(b) and (c) (who takes part in the facility assessment
  and what it is used for) were added by the May 10, 2024 rule (89 FR 40999), the same rule as
  the minimum staffing standards left out above. They are in the current text read on 2026-12-07,
  so facts F254 to F256 use them (F253 was cut by the fact gate on 2026-12-07); if the fact gate treats them as pending reform, the facility
  assessment topic still holds F197.

## Source check fixes, 2026-12-07

- **42 CFR 488.436, Civil money penalties: Waiver of hearing, reduction of penalty amount**
  (current text, Cornell LII copy of the eCFR; history 59 FR 56243, 62 FR 44221, 76 FR 15127 and
  88 FR 53347, Aug. 7, 2023). https://www.law.cornell.edu/cfr/text/42/488.436 re-read 2026-12-07.
  Paragraph (a) is now a constructive waiver: the facility is considered to have waived its
  hearing when CMS has received no hearing request 60 days after the notice imposing the penalty.
  Paragraph (b)(1) keeps the 35 percent reduction for that waiver, unless the penalty was also
  cut by 50 percent under 488.438. The written waiver is gone. F186 and NABNHA-REG-010 (stem and
  explanation) now say this; the key, 35 percent, did not change.
- **45 CFR 164.524, access, and the HHS OCR Privacy Rule final rule published Nov. 19, 2026**
  (FR doc. 2026-23429). The final rule itself could not be opened on 2026-12-07 (the hhs.gov page
  https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html returned
  403). Two law firm summaries were read on 2026-12-07:
  https://www.dwt.com/blogs/privacy--security-law-blog/2026/11/hhs-finalizes-hipaa-rule-on-access-and-npp-changes
  and https://www.faegredrinker.com/zh/insights/publications/2026/11/hhs-office-of-civil-rights-revises-the-hipaa-privacy-rule
  Both say the 30 days to act on an access request becomes "as soon as practicable, but no later
  than 15 calendar days", with one extension of up to 30 days. They disagree on the dates
  (effective January 18 or 19, 2027; compliance July 17 or 19, 2027). Because the 30-day figure
  goes out of date within months and the new text was not read on the owner's page,
  NABNHA-RSK-012 no longer tests F120. It now tests the six-year reach of an accounting of
  disclosures (F126, 45 CFR 164.528(a)(1)), and F120 is used by no question. The sentence about
  the 30-day access period was cut from the explanation of NABNHA-RSK-017.
- **Not confirmed on the owner's page.** That the Nov. 2026 rule leaves 164.526 (amendment, F125),
  164.528 (accounting, F126), 164.404 to 164.408 (breach, F121 to F123) and 164.530(j) (retention,
  F124) unchanged. The Faegre Drinker summary lists the sections amended (160.103, 164.501,
  164.502, 164.506, 164.512, 164.514, 164.520, 164.524, new 164.525, 164.532) and none of those
  five is on it; the six-year period it says is removed is the one for notice acknowledgments in
  164.520, not 164.530(j). When the Federal Register text can be read, confirm this and, if
  wanted, write a new access fact dated to the 2026 amendment.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

- 42 CFR Part 483, 2025 edition, read 2026-12-21. https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/pdf/CFR-2025-title42-vol5-part483.pdf
  NABNHA-CAR-022, NABNHA-HRS-004

- 42 CFR Part 409, 2025 edition, read 2026-12-21. https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/pdf/CFR-2025-title42-vol2-part409.pdf
  NABNHA-CAR-028

- CMS State Operations Manual Appendix PP, read 2026-12-21. https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/som107ap_pp_guidelines_ltcf.pdf
  NABNHA-RTS-005, NABNHA-RTS-006

## Official recheck for 2027

- National Association of Long Term Care Administrator Boards, https://nabweb.org/exam-info, https://nabweb.org/nab-domains-of-practice and the Exam Candidate Handbook, https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/619900.pdf, fetched 2027-01-01: NHA 60 scored plus 15 pretest, 90 minutes, pass 113 of 50 to 150, domains 45/28/27/0, four attempts per cycle; nine domains from July 1, 2027 exams. Current page and notice both match.
