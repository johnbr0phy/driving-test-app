# California security guard (BSIS guard card) exam: sources (accessed 2026-12-12)

State version `security-ca` of the security guard family. A California guard registration ("guard card") needs the Power to Arrest and Appropriate Use of Force course, which ends in an exam given by the course instructor. This form models that course exam. The bank is 60 items: 29 national items reused unchanged (new ids `SECCA-...`, `sourceQuestionId` set to the national id) and 31 original California items `SECCA-CA<SEG>-NNN`, written for Tigertest from the BSIS manual, statutes and rules below. No official review question, sample or commercial prep question was used.

## Official exam facts

| Fact | Value | Source |
|---|---|---|
| Regulator | Bureau of Security and Investigative Services (BSIS), California Department of Consumer Affairs | https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml |
| Who gives the exam | The course instructor: a private patrol operator for its own employees or applicants, or a BSIS-approved training facility (B&P 7583.7; SB 652) | https://www.bsis.ca.gov/forms_pubs/sb_652.pdf |
| Exam | Final exam of the Power to Arrest and Appropriate Use of Force course; open book; 52 questions in the BSIS written examination. Tigertest uses 60 | https://www.bsis.ca.gov/forms_pubs/poa.pdf |
| Pass score | 100%; a trainee who misses items reviews the material and corrects the answers (16 CCR 628(b)) | https://www.bsis.ca.gov/about_us/laws/bsis_regulations.pdf |
| Course length | 8 hours: Power to Arrest 3 hours, Appropriate Use of Force 5 hours (B&P 7583.7) | https://www.bsis.ca.gov/industries/g_train.shtml |
| When | Before BSIS issues the registration; since Jan 1, 2026 within six months before applying, taught in full and certified by one instructor | https://www.bsis.ca.gov/forms_pubs/sb_652.pdf |
| Eligibility | Age 18 or over, Live Scan fingerprints for DOJ and FBI checks, Power to Arrest course | https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml |
| Later training | 32 hours of skills training within six months (16 within 30 days); 8 hours each year, 2 of them on use of force | https://www.bsis.ca.gov/industries/g_train.shtml |
| On duty | Carry a valid registration card; before it arrives, the BSIS approval printout and photo ID | https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml |

## Exam and registration sources (facts and spec only)

- BSIS, "Security Guard Registration", https://www.bsis.ca.gov/forms_pubs/guard_fact.shtml , read 2026-12-12 (the copy served was dated 2026-11-22). Age 18, Live Scan, Power to Arrest before issue, 32 hours skills, 8 hours yearly, card on duty, approval printout and photo ID before the card arrives, baton and tear gas permits, renewal: delinquency fee within 60 days after expiry, canceled after that.
- BSIS, "Security Guard Training Regulation", https://www.bsis.ca.gov/industries/g_train.shtml , read 2026-12-12 (copy dated 2026-11-29). PTA 3 hours and AUF 5 hours with their topic lists (B&P 7583.7), exam at 100%, four 4-hour mandatory skills courses, electives (WMD and Terrorism Awareness is a 4-hour elective), 8 hours yearly with 2 hours of use of force review (B&P 7583.6(e)), incident reporting under B&P 7583.2, 7583.4 and 7574.37 named as a topic.
- BSIS, "Powers to Arrest and Appropriate Use of Force Training Manual" (July 2023), https://www.bsis.ca.gov/forms_pubs/poa.pdf , read 2026-12-12. Reproduces B&P 7583.6 and 7583.7 and Penal Code 834, 837, 490.5(f), the 602 trespass definition; cites Penal Code 846, 849(c), 849.5, 197. The exam is open book and needs 100%.
- BSIS, SB 652 notice, https://www.bsis.ca.gov/forms_pubs/sb_652.pdf , read 2026-12-12. From Jan 1, 2026: PTA/AUF taught in full and certified by one instructor, completed within six months before the application; a licensee may train, test and certify its own employees and applicants.
- Title 16 CCR (BSIS regulations, through Nov 2023), https://www.bsis.ca.gov/about_us/laws/bsis_regulations.pdf , read 2026-12-12. 628(b) 100% on the exam; 606(b) address change within 30 days.

### Outline weights

BSIS publishes no question count or topic weights. The course covers, without weights: Power to Arrest (overview, responsibilities and ethics in citizen arrest, relationship with peace officers, limits on arrest power, search and seizure, criminal and civil liability, trespass, ethics and communication, emergency and medical response, officer safety) and Appropriate Use of Force (legal standards, objectively reasonable force, duty to intercede, supervisory duties and incident reporting, use of force review, de-escalation, bias, people with disabilities or behavioral health issues, scenario training, mental health, active shooter).

## Chosen form

60 items = 29 national + 31 California, pass 100% (16 CCR 628(b)). BSIS gives no count, so 60 matches the family's other state forms and leaves room for the course's arrest, search, detention and force rules, which are most of the California items. Blueprint: sgRole 13 (4 + 9), sgLegal 27 (7 + 20), sgObservation 7 (5 + 2), sgReports 6 (6 + 0), sgEmergency 5 (5 + 0), sgSafety 2 (2 + 0).

National picks: SG-ROL-001, 002, 010, 012; SG-LEG-004, 007, 008, 009, 025, 036, 043; SG-OBS-001, 003, 011, 012, 014; SG-REP-007, 010, 012, 015, 016, 023; SG-EMR-004, 015, 016, 022, 023; SG-SAF-001, 013. They agree with the manual: observe and report (SG-ROL-001), civil liability of guard, employer and client (SG-LEG-025), no detention outside the law (SG-LEG-036), call 911 and act only within training (SG-EMR-015, 016), Run, Hide, Fight and hands visible when police arrive (SG-EMR-022, 023).

Left out because California law or the BSIS manual says otherwise:
- SG-LEG-003: presence rule for every arrest; Penal Code 837 allows a felony arrest on reasonable cause without presence.
- SG-LEG-005: "minimum force"; the manual's standard is objectively reasonable force.
- SG-LEG-006: force continuum with a fixed first step; the manual says options need not be used in order.
- SG-LEG-012, SG-LEG-013: no search power without consent; California allows a weapons search after arrest (Penal Code 846) and a bag search under Penal Code 490.5(f)(4).
- SG-LEG-015: next step only to call police and watch; the manual allows a citizen's arrest for trespass.
- SG-LEG-038: shoplifting detention needs an exit past the registers; Penal Code 490.5 needs probable cause only.
- SG-REP-001: who, what, when, where, why and how; the manual's six report facts are who, what, where, when, how and witness names.
- SG-LEG-010, SG-LEG-011, SG-LEG-023, SG-LEG-027, SG-LEG-030: covered by California items (merchant's privilege, handcuffs, permits, delay after arrest).

## Law sources table

leginfo.legislature.ca.gov could not be read from this session, so statute text is taken as BSIS reproduces it in the manual and on its pages.

| Item | Source |
|---|---|
| SECCA-CAROL-001 | BSIS PTA/AUF manual, Part A s.2 (Citizen's Arrest) |
| SECCA-CAROL-002 | BSIS PTA/AUF manual, Part A s.1 |
| SECCA-CALIC-001 | B&P 7583.6(a) as reproduced in the manual; BSIS Security Guard Registration page |
| SECCA-CALIC-002 | B&P 7583.7; BSIS Security Guard Training page |
| SECCA-CALIC-003 | B&P 7583.6(b) as reproduced in the manual; BSIS Security Guard Registration page |
| SECCA-CALIC-004 | B&P 7583.6(e); BSIS Security Guard Training page |
| SECCA-CALIC-005 | BSIS Security Guard Registration page |
| SECCA-CALIC-006 | 16 CCR 606(b) |
| SECCA-CALIC-007 | BSIS Security Guard Registration page |
| SECCA-CAARR-001 | Penal Code 837(1), as reproduced in the manual |
| SECCA-CAARR-002 | Penal Code 837(2), (3), as reproduced in the manual |
| SECCA-CAARR-003 | Penal Code 834, 837; manual Part A s.1, s.2 |
| SECCA-CAARR-004 | Manual Part A s.2 (Making a Citizen's Arrest) |
| SECCA-CAARR-005 | Manual Part A s.2 (After the Arrest) |
| SECCA-CAARR-006 | Penal Code 849(c), 849.5, as cited in the manual |
| SECCA-CALAW-001 | Manual Part A s.2 (What is Detention?) |
| SECCA-CALAW-002 | Penal Code 490.5(f)(1), as reproduced in the manual |
| SECCA-CALAW-003 | Penal Code 490.5(f)(2), as reproduced in the manual |
| SECCA-CALAW-004 | Penal Code 490.5(f)(4), as reproduced in the manual |
| SECCA-CALAW-005 | Penal Code 846; manual Part A s.2 (Searching a Subject) |
| SECCA-CALAW-006 | Penal Code 602 definition quoted in the manual |
| SECCA-CALAW-007 | Manual Part A s.2 (Authority to Question) |
| SECCA-CAUSE-001 | Manual Part B s.2 (Restraint Techniques) |
| SECCA-CAUSE-002 | Manual Part B s.2 (Force Options) |
| SECCA-CAUSE-003 | Manual Part B s.2 (Force Options) |
| SECCA-CAUSE-004 | Manual Part B s.1 (Graham v. Connor) |
| SECCA-CAUSE-005 | Manual Part B s.2 (Objective Reasonableness) |
| SECCA-CAUSE-006 | Penal Code 197 as quoted in manual Part B s.1 |
| SECCA-CAUSE-007 | Manual Part A s.2 (Making a Citizen's Arrest) |
| SECCA-CAINS-001 | Manual Part A s.2 (Inspections) |
| SECCA-CAINS-002 | Manual Part A s.2 (Inspections) |

Thirteen role, observation, report, emergency and safety picks were swapped on Dec 12, 2026 for other national items in the same categories, so the key is not most often the second-longest option (tools/check_length_rank.py). The swapped-in items are general guard practice that California law does not change.

## Official recheck for 2027

- - California BSIS, Powers to Arrest and Appropriate Use of Force Written Examination, https://www.bsis.ca.gov/forms_pubs/poa_appropriate_force.pdf, fetched 2027-01-01: 52 questions, 100 percent to pass. Our form has 60 and said no count is published. Only the count and pass mark were used; no exam question was copied.

## Official recheck for 2027

- 2027-01-01 (repair): The page now says the BSIS written examination has 52 questions. Source: https://www.bsis.ca.gov/forms_pubs/poa_appropriate_force.pdf
