# Sources for `maltc` (Massachusetts Basic Firearms Safety course written exam, License to Carry)

All 200 questions are original, written from the Massachusetts statutes, the state's model jury
instructions on self-defense, State Police course material and the government handling guide
listed below. No official exam item, sample question, past paper or commercial prep question
was copied, and no prep provider, forum or AI answer was used for any fact. Every document
listed was downloaded and read as text, fetched 2026-12-03.

The exam is the written examination at the end of the Basic Firearms Safety (BFS) course that
M.G.L. c. 140 s. 131P requires of every new License to Carry (LTC) or Firearm Identification
Card (FID) applicant. There is no single state paper: each approved course uses an exam the
State Police approved for it. Every question is keyed to the document named in its source tag
(`keysources.json`); the tag's first word names the section below.

## Outline (official)
- M.G.L. c. 140 s. 131P, "Basic firearms safety certificate", text as amended by St. 2024
  c. 135 s. 74: https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section131P
  (fetched 2026-12-03). Subsection (b)(ii) lists the eight curriculum topics: (A) safe use,
  handling and storage; (B) securing and childproofing; (C) laws on possession, transportation
  and storage; (D) operation, potential dangers and basic competency; (E) injury and suicide
  prevention and harm reduction; (F) laws on use of force; (G) disengagement tactics; (H) live
  firearms training. Subsection (b)(i) has the colonel create the written examination and set
  the minimum to pass; (c)(i) bars a certificate without it; (g) requires the harm reduction
  material.
- Massachusetts State Police Firearms Compliance Unit, "Basic Firearms Safety Course Curriculum
  Notification 02.24.2026":
  https://www.mass.gov/doc/basic-firearms-safety-course-curriculum-notification-02242026/download
  (fetched 2026-12-03). The eight topics apply to every BFS course from April 2, 2026;
  instructors submit a written exam of 25 multiple-choice questions addressing each topic; the
  Department supplies material on suicide prevention, use of force and disengagement.
- Executive Office of Public Safety and Security (EOPSS), memorandum "New Basic Firearms Safety
  Courses", March 26, 2026:
  https://www.mass.gov/doc/basic-firearms-safety-course-information-for-law-enforcement/download
  (fetched 2026-12-03). Same topics; live fire need not be included until its regulation is in
  force.
- Mass.gov, "Firearms Safety Instructors Certification Program" (the owner's course page, also
  checked for a newer outline):
  https://www.mass.gov/info-details/firearms-safety-instructors-certification-program
  (fetched 2026-12-03). Links the notice, the approved course list (updated 10.01.2026) and the
  suicide prevention material.
- EOPSS, "An Act Modernizing Firearm Laws, Guidance #5", September 18, 2026:
  https://www.mass.gov/doc/an-act-modernizing-firearms-laws-guidance-5/download (fetched
  2026-12-03). Read for the state of implementation; no question rests on it.

The State Police publish no weights. This bank's split per 50-question test: safe handling 7,
operation 5, securing and childproofing 6, injury and suicide prevention 5, possession and
license law 9, carrying, transport and prohibited areas 9, use of force 7, disengagement 2
(pools four times that). Topic (C) is split in two because it holds the most law.

## Format (official)
- Proposed 515 CMR 3.00, "Basic Firearms Safety Course Requirements and Firearm Instructor
  Certification" (State Police draft): https://www.mass.gov/doc/draft-bfs-regulations/download
  (fetched 2026-12-03). 3.03(3): the written examination has a minimum of 25 multiple-choice
  questions covering topics (a) to (g), and a passing score of 70 or higher. 3.03(4): proposed
  live fire parameters. Hearing notice:
  https://www.sec.state.ma.us/divisions/pubs-regs/hearings/pdf/6-19-26-NPH-515-CMR-3.00.pdf
  (fetched 2026-12-03; hearing July 7, 2026).
- 515 CMR 3.00 as published on Mass.gov on the fetch date is still the earlier text:
  https://www.mass.gov/doc/515-cmr-3-firearms-course-and-instructor-certifications-and-firearms-surrender-programs/download
  (fetched 2026-12-03). The 70 pass mark and 25-question minimum are therefore the State
  Police's proposed standard plus its February 2026 instruction, and the spec says so. Used
  only in `facts`, the landing page and FAQs, never in a question.

## Law
All from the Massachusetts Legislature's General Laws site, fetched 2026-12-03. Base URL for
chapter 140: https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/ followed by
`Section<number>`.
- c. 140 s. 121 (definitions: firearm, locked container, large capacity feeding device, machine
  gun, semiautomatic, sawed-off shotgun, covert and untraceable firearm, licensing authority,
  extreme risk protection order, petitioner).
- c. 140 s. 121B (registration, 7-day transaction and loss or theft reports), s. 121C (serial
  numbers, privately made firearms), s. 121F (application process, prohibited persons,
  unsuitability, appeals, expiry and grace periods, 988 number on the card).
- c. 140 s. 128A (transfers, four per year), s. 129B (FID card), s. 129C (exemptions,
  nonresidents), s. 129D (surrender on revocation), s. 131 (license to carry), s. 131C (firearms
  in vehicles), s. 131F (nonresident temporary license), s. 131K (safety devices), s. 131L
  (storage), s. 131M (assault-style firearms and large capacity feeding devices), s. 131N
  (covert firearms), s. 131P, ss. 131R to 131T (extreme risk protection orders).
- c. 269 s. 10 (unlicensed carrying, schools at (j), prohibited areas at (k), "loaded" at (o)),
  s. 10A (silencers), s. 10H (carrying while under the influence), s. 12D (rifles and shotguns
  on a public way), s. 12E (discharge within 500 feet), s. 12F (airports):
  https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleI/Chapter269/Section10 and the same
  path with `Section10A`, `Section10H`, `Section12D`, `Section12E`, `Section12F`.
- c. 278 s. 8A (castle law):
  https://malegislature.gov/Laws/GeneralLaws/PartIV/TitleII/Chapter278/Section8A
- 940 CMR 16.00, Attorney General's handgun sales regulation, 16.01 definitions (load indicator,
  magazine safety disconnect): https://www.mass.gov/doc/940-cmr-16-handgun-sales/download
  (fetched 2026-12-03).
- State Police, "Approved Firearm Safety / Locking Devices" under s. 131K:
  https://www.mass.gov/doc/approved-firearm-safetylocking-devices-11042026/download (fetched
  2026-12-03).

## Use of force
Massachusetts has no self-defense statute beyond c. 278 s. 8A; the law is in the Trial Court's
model jury instructions, read on Mass.gov, fetched 2026-12-03 (list page:
https://www.mass.gov/lists/criminal-model-jury-instructions-for-use-in-the-district-court).
- Instruction 9.260, Introduction to Self-Defense (revised October 2024):
  https://www.mass.gov/doc/9260-introduction-to-self-defense/download
- Instruction 9.261, Use of Non-Deadly Force (revised February 2026):
  https://www.mass.gov/doc/9261-self-defense-use-of-non-deadly-force/download
- Instruction 9.262, Use of Deadly Force (revised February 2026), including proposition three
  on reasonable steps to avoid combat and retreat, the castle law supplement and proposition
  five on the first aggressor:
  https://www.mass.gov/doc/9262-self-defense-use-of-deadly-force/download
- Instruction 9.264, Defense of Another (revised October 2024):
  https://www.mass.gov/doc/9264-defense-of-another/download
- Instruction 9.265, Defense of Property (revised October 2024):
  https://www.mass.gov/doc/9265-defense-of-property/download
The disengagement category rests on proposition three of 9.261 and 9.262 and proposition five
of 9.262: the duty to use all reasonable means to avoid combat, to retreat when that is safe,
and for a first aggressor to withdraw and say so.

## Suicide prevention
State Police and Department of Public Health material that s. 131P(g) requires instructors to
discuss, all linked from the instructor certification page, fetched 2026-12-03.
- "Firearms & Suicide Prevention: A module for Massachusetts BFS classes":
  https://www.mass.gov/doc/firearms-suicide-prevention-a-module-for-massachusetts-bfs-classes/download
- "Frequently Asked Questions Covering Suicide Prevention in Firearm Classes":
  https://www.mass.gov/doc/faqs-covering-suicide-prevention-in-firearm-classes/download
- "Firearm Instructor Suicide Prevention Teaching Manual" (2024):
  https://www.mass.gov/doc/ma-firearm-instructors-suicide-prevention-teaching-manual-2024/download

## Handling, Operation and Storage
Massachusetts publishes no handling manual of its own; approved courses teach the universal
handling rules. For those rules and for how revolvers, pistols and ammunition work, the bank
uses a government-published guide and takes no law from it:
- California Department of Justice, "Firearms Safety Certificate Study Guide" (December 2025
  edition): https://oag.ca.gov/system/files/media/fsc-study-guide.pdf (fetched 2026-12-03).
  Chapter 1 (six basic safety rules, additional safety points), chapter 2 (firearms and
  children), chapter 3 (revolver and pistol operation, safe handling steps, ammunition,
  dangerous range, malfunctions), chapter 4 (cleaning and repair, safety and storage devices,
  methods of childproofing). The guide's California law chapters were not used. The guide ends
  each chapter with self-test questions; they were skipped, apart from three items at the end
  of chapter 3 that came up while extracting text. No question here asks what caliber means or
  which handgun has a magazine, the subjects of those items.
Storage law is Massachusetts law (c. 140 ss. 121, 131K, 131L); only practical points on lock
types and childproofing come from the guide and the State Police FAQ.

## Could not be confirmed
- Whether the proposed 515 CMR 3.00 has been promulgated: Mass.gov still showed the earlier
  regulation on 2026-12-03, so the pass mark is stated as proposed.
- The State Police's own training material on use of force and on disengagement and conflict
  avoidance is sent to instructors and is not posted, so those categories rest on the jury
  instructions and c. 278 s. 8A.
- No official weighting of the topics exists.

## Left out
- Fees, fines and prison terms other than the section 10(a) minimum (they change and are not
  what a safety course tests), the live fire standard (proposed only), the approved firearms
  roster, dealer licensing, and the statistics in the suicide prevention module beyond its
  headline points.
- Federal law, and any other state's law.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://static.case.law/mass/428/html/0393-01.html

https://static.case.law/mass/351/html/0203-01.html

https://static.case.law/mass/461/html/0198-01.html

https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section129B

https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section121

- Massachusetts Supreme Judicial Court, Commonwealth v. Pike, 428 Mass. 393 (Harvard Law Library, Caselaw Access Project), read 2026-12-21. https://static.case.law/mass/428/html/0393-01.html
  MALTC-DIS-004, MALTC-FRC-009, MALTC-FRC-010

- Massachusetts Supreme Judicial Court, Commonwealth v. Kendrick, 351 Mass. 203 (Harvard Law Library, Caselaw Access Project), read 2026-12-21. https://static.case.law/mass/351/html/0203-01.html
  MALTC-DIS-005, MALTC-FRC-012, MALTC-FRC-028

- Massachusetts Supreme Judicial Court, Commonwealth v. Young, 461 Mass. 198 (Harvard Law Library, Caselaw Access Project), read 2026-12-21. https://static.case.law/mass/461/html/0198-01.html
  MALTC-FRC-024

- California DOJ Firearm Safety Certificate Study Guide, 2025, read 2026-12-21. https://oag.ca.gov/system/files/media/fsc-study-guide.pdf
  MALTC-SAF-007, MALTC-SAF-018, MALTC-STO-013, MALTC-STO-018, MALTC-STO-021, MALTC-SUI-005, MALTC-SAF-020, MALTC-STO-019

- Massachusetts General Laws, Chapter 140, read 2026-12-21. https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section131
  MALTC-SUI-012

- Massachusetts General Laws, Chapter 140, read 2026-12-21. https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section129B
  MALTC-SUI-012

- Massachusetts General Laws, Chapter 140, read 2026-12-21. https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140/Section121
  MALTC-CAR-003, MALTC-LIC-028
