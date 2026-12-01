// The real exam's format, stated up front on each exam landing page
// (components/exam/ExamFacts.tsx) and in /llms-full.txt. AI answer engines
// quote the first plain, factual sentence they find, so `answer` leads with
// the exam itself, not with Tigertest. Keep every figure in step with the
// landing page's FAQ, which is where these numbers were sourced and checked.
// DMV state pages carry their own facts and are deliberately not listed here.

import costs from "./examCosts.json";

export interface ExamFactRow {
  label: string;
  value: string;
}

export interface ExamFacts {
  /** Two or three sentences answering "what is on this exam". */
  answer: string;
  /** Short facts table: questions, time, pass mark, who gives it. */
  rows: ExamFactRow[];
  /** What the practice bank follows, for the "Based on" line. */
  basedOn: string;
  /** Official source to verify current rules. Omitted where none is universal. */
  source?: { name: string; url: string };
  /** Replaces the generated Tigertest sentence when the catalog count or pricing misleads. */
  tigertest?: string;
}

/**
 * What the real exam costs and how soon a failed attempt can be retaken
 * (lib/examCosts.json): each value was read on the official body's own page,
 * whose URL is kept with it, on the file's `checked` date. People searching
 * these are about to book or have just failed, so the facts block shows them.
 * Re-check the file when a fee changes; never add a figure from a prep site.
 */
export const EXAM_COSTS_CHECKED: string = costs.checked;

export function examCostRows(examId: string): (ExamFactRow & { url: string })[] {
  const c = (costs.exams as Record<string, { fee?: { value: string; url: string }; retake?: { value: string; url: string } }>)[examId];
  const have = (EXAM_FACTS[examId]?.rows ?? []).map((r) => r.label.toLowerCase());
  const rows: (ExamFactRow & { url: string })[] = [];
  if (c?.fee && !have.some((l) => /fee|price|cost/.test(l))) rows.push({ label: "Exam fee", ...c.fee });
  if (c?.retake && !have.some((l) => /retake|attempt/.test(l))) rows.push({ label: "Retakes", ...c.retake });
  return rows;
}

export const EXAM_FACTS: Record<string, ExamFacts> = {
  rncob: {
    answer:
      "The RNC-OB exam is NCC's Inpatient Obstetric Nursing certification for registered nurses. It has 175 questions, of which 150 are scored, and three hours are allowed. Each real question has three answer options. NCC scores it against a fixed standard rather than a set percentage.",
    rows: [
      { label: "Questions", value: "175 (150 scored, rest pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Scoring", value: "Criterion-referenced, no set percentage" },
    ],
    basedOn: "NCC's 2026 Candidate Guide for Inpatient Obstetric Nursing, checked December 2026",
    source: { name: "NCC: Inpatient Obstetric Nursing exam details and candidate guide", url: "https://www.nccwebsite.org/certification-exams/details/2" },
  },
  ardmsspi: {
    answer:
      "The ARDMS Sonography Principles and Instrumentation (SPI) exam is the ultrasound physics exam that sonographers pass as part of ARDMS credentials. It has about 110 multiple-choice questions, two hours to finish, and is scored on a scale of 300 to 700 where 555 or better passes.",
    rows: [
      { label: "Questions", value: "About 110 multiple choice" },
      { label: "Time", value: "Two hours" },
      { label: "Passing score", value: "555 on a 300 to 700 scale" },
    ],
    basedOn: "the Inteleos SPI exam page and Sonography Principles and Instrumentation content outline version 24.1, checked December 2026",
    source: { name: "Inteleos: Sonography Principles and Instrumentation exam", url: "https://www.inteleos.org/exam/sonography-principles-and-instrumentation/" },
  },
  nzsitesafe: {
    answer:
      "The Site Safe Foundation Passport - Building Construction is a half-day health and safety course for people new to New Zealand construction sites. It ends with a short multiple-choice Review of Understanding, and people who complete it receive a Site Safety Card with the green foundation indicator, valid for two years. Site Safe publishes no question count or pass mark for the review.",
    rows: [
      { label: "Format", value: "Half-day course with a multiple-choice Review of Understanding" },
      { label: "Delivery", value: "Classroom, online or VR" },
      { label: "Card", value: "Site Safety Card (green foundation indicator), valid 2 years" },
      { label: "Pass mark", value: "Not published by Site Safe; the 80% line here is Tigertest's target" },
    ],
    basedOn: "Site Safe's Foundation Passport - Building Construction course page, checked November 2026",
    source: { name: "Site Safe: Foundation Passport - Building Construction", url: "https://www.sitesafe.org.nz/training/course/passport-building-construction/" },
  },
  bloodborne: {
    answer:
      "Bloodborne pathogens training is required by OSHA's standard 29 CFR 1910.1030 for every employee with occupational exposure to blood or other potentially infectious materials. It is given at initial assignment and at least once a year, during working hours and at no cost. OSHA sets no exam, question count or pass mark; any test is set by the employer or the training provider.",
    rows: [
      { label: "Required by", value: "OSHA 29 CFR 1910.1030" },
      { label: "When", value: "At initial assignment, then at least annually" },
      { label: "Test and pass mark", value: "Set by the employer or training provider, not by OSHA" },
      { label: "Training records", value: "Kept by the employer for 3 years" },
    ],
    basedOn: "the text of OSHA's Bloodborne Pathogens standard, 29 CFR 1910.1030, checked November 2026",
    source: { name: "OSHA: 29 CFR 1910.1030 Bloodborne pathogens", url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030" },
  },
  uksiacctv: {
    answer:
      "To apply for an SIA public space surveillance (CCTV) licence you first pass the Level 2 Award for CCTV Operators (Public Space Surveillance) in the Private Security Industry. Pearson's specification sets two multiple-choice exams: 72 questions in 110 minutes on the private security industry and 40 questions in 60 minutes on working as a CCTV operator. Each needs 70%, and the course also has practical assessments.",
    rows: [
      { label: "Questions", value: "72 + 40 multiple choice, in two unit exams" },
      { label: "Time", value: "110 and 60 minutes" },
      { label: "Pass mark", value: "70% in each exam, plus the practical assessments" },
      { label: "Guided learning", value: "30 hours" },
    ],
    basedOn: "the SIA knowledge and skills specifications (February 2021) and the Pearson BTEC Level 2 Award for CCTV Operators (Public Space Surveillance) specification, Issue 1 (April 2021), checked November 2026",
    source: { name: "SIA: specifications for licence-linked training", url: "https://www.gov.uk/guidance/read-the-specifications-for-sia-licence-linked-training" },
  },
  uksiaguard: {
    answer:
      "To apply for an SIA security guarding licence you first pass the Level 2 Award for Security Officers in the Private Security Industry. Pearson's specification sets three multiple-choice exams: 72 questions in 110 minutes on the private security industry, 60 questions in 90 minutes on working as a security officer, and 20 questions in 30 minutes on conflict management. Each needs 70%, and each unit also has a practical assessment.",
    rows: [
      { label: "Questions", value: "72 + 60 + 20 multiple choice, in three unit exams" },
      { label: "Time", value: "110, 90 and 30 minutes" },
      { label: "Pass mark", value: "70% in each exam, plus the practical assessments" },
      { label: "Before the course", value: "A valid first aid or emergency first aid certificate" },
    ],
    basedOn: "the SIA knowledge and skills specifications (February 2021) and the Pearson BTEC Level 2 Award for Security Officers specification, Issue 2 (September 2023), checked November 2026",
    source: { name: "SIA: specifications for licence-linked training", url: "https://www.gov.uk/guidance/read-the-specifications-for-sia-licence-linked-training" },
  },
  armedguard: {
    answer:
      "There is no single national armed security guard exam. Each state's licensing board sets its own firearms course, written test and range qualification. In California, the Bureau of Security and Investigative Services requires classroom training, a written examination passed at 85 percent and a 50-round range qualification passed at 80 percent before it issues a firearms permit.",
    rows: [
      { label: "Who sets it", value: "Each state's security licensing board" },
      { label: "California written exam", value: "85 percent to pass, given at the end of classroom training" },
      { label: "California range qualification", value: "50 scored rounds, 200 of 250 points (80%)" },
      { label: "Other states", value: "Own courses and tests, so confirm with your board or instructor" },
    ],
    basedOn: "the California BSIS Firearms Training Manual (July 2023), which reprints the state's Course of Firearm Training regulation, checked November 2026",
    source: { name: "California BSIS: Firearms Training Manual", url: "https://www.bsis.ca.gov/forms_pubs/firearms_manual.pdf" },
  },
  otr: {
    answer:
      "The NBCOT OTR exam is the national certification exam for occupational therapists in the United States, run by the National Board for Certification in Occupational Therapy. It has 180 items, single-response multiple-choice questions with three or four options plus six-option multi-select scenario sets, taken in four hours. Scores are reported on a scale of 300 to 600 and 450 is needed to pass.",
    rows: [
      { label: "Questions", value: "180 items: 3- and 4-option multiple choice plus 6-option multi-select scenario sets" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "Scaled score of 450 on a 300 to 600 scale" },
      { label: "Content", value: "4 domains: 23%, 23%, 38% and 16%" },
    ],
    basedOn: "NBCOT's Certification Exam Handbook, Foundations of the NBCOT Certification Examinations page and 2022 OTR Examination Content Outline, checked November 2026",
    source: { name: "NBCOT: Foundations of the NBCOT Certification Examinations", url: "https://www.nbcot.org/exam-info/foundations" },
  },
  cota: {
    answer:
      "The NBCOT COTA exam is the national certification exam for occupational therapy assistants in the United States. It has 190 items, a mix of three- and four-option multiple-choice questions and six-option multi-select items, with four hours of exam time at a Pearson test center. Scores are reported on a scale of 300 to 600 and 450 is needed to pass.",
    rows: [
      { label: "Questions", value: "190 items: multiple choice and six-option multi-select" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "Scaled score of 450 (scale 300 to 600)" },
      { label: "Delivery", value: "Computer-based at Pearson test centers" },
    ],
    basedOn: "NBCOT's Certification Examination Handbook, its Foundations of the NBCOT Certification Examinations page and the 2022 COTA Examination Content Outline, checked November 2026",
    source: { name: "NBCOT: Foundations of the NBCOT Certification Examinations", url: "https://www.nbcot.org/exam-info/foundations" },
  },
  ukcitbmap: {
    answer:
      "The CITB Health, Safety and Environment (HS&E) test for Managers and Professionals is the version of the CITB test taken by construction managers and professionals, usually for a CSCS card. It has 50 questions in 45 minutes and the pass mark is 90%, which is 45 correct.",
    rows: [
      { label: "Questions", value: "50" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "90% (45 of 50)" },
      { label: "Sections", value: "Legal and management; health, wellbeing and welfare; general safety; high risk activities; environment" },
    ],
    basedOn: "CITB's Managers and Professionals test page and its HS&E revision materials page, checked November 2026",
    source: { name: "CITB: Managers and Professionals test", url: "https://www.citb.co.uk/courses-tests/health-safety-and-environment-hse-test/managers-and-professionals-test" },
  },
  tsc: {
    answer:
      "The Tech in Surgery - Certified exam, TS-C (NCCT), is the National Center for Competency Testing's certification exam for surgical technologists. NCCT's detailed test plan, effective January 2024, gives it 150 scored questions plus 25 unscored pretest questions, with four hours to finish; about 92% are four-option multiple choice and 8% are alternative items such as drag and drop, multi-select and hotspot. Scores run from 200 to 720 and a scaled 575 passes, which is not a fixed percentage. The plan has four content categories: Perioperative Care and Preparation 41 items, Preoperative Care and Preparation 48, Intraoperative Care and Preparation 37, and End of Procedure Tasks and Postoperative Care 24.",
    rows: [
      { label: "Questions", value: "175 (150 scored, 25 pretest)" },
      { label: "Time", value: "4 hours" },
      { label: "Passing score", value: "575 on a 200 to 720 scale" },
      { label: "Largest areas", value: "Surgeon Support 26, Sterile Technique 18, Surgical Procedure Set-Up 16" },
      { label: "Eligibility", value: "NCCT-authorized Tech in Surgery program (student or graduate within 5 years), 3 years of full-time work as a tech in surgery within the past 5 years, or military training" },
      { label: "Where", value: "Computer based, at a test site or by remote proctoring; English only" },
      { label: "Retakes", value: "After 30 days for a 2nd and 3rd try, 90 days for a 4th" },
      { label: "Given by", value: "NCCT" },
    ],
    basedOn: "NCCT's TS-C Detailed Test Plan (effective January 2024), Tech in Surgery eligibility criteria and Candidate Handbook (revised January 2026), checked November 2026",
    source: { name: "NCCT: TS-C Detailed Test Plan", url: "https://www.ncctinc.com/Documents/24%20TS-C%20DTP.pdf" },
  },
  cmsrn: {
    answer:
      "The CMSRN exam is the Medical-Surgical Nursing Certification Board (MSNCB) certification exam for registered nurses in medical-surgical practice. It has 150 multiple-choice questions, 125 scored and 25 unscored, with three hours to finish. The passing standard score is 95, which MSNCB says is about 71% correct.",
    rows: [
      { label: "Questions", value: "150 multiple choice (125 scored, 25 unscored)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "Standard score of 95, about 71% correct" },
      { label: "Delivery", value: "Pearson VUE test center or OnVUE remote proctoring" },
      { label: "Eligibility", value: "Unencumbered RN license and 2,000 med-surg practice hours in the past 3 years" },
    ],
    basedOn: "the MSNCB CMSRN Certification Handbook (last updated July 2025) and the 2023 CMSRN Exam Blueprint, checked November 2026",
    source: { name: "MSNCB: CMSRN Certification", url: "https://www.msncb.org/CMSRN/Certification" },
  },
  sphr: {
    answer:
      "The SPHR (Senior Professional in Human Resources) is HRCI's certification for senior HR leaders who plan strategy and policy under US law. The exam has 115 scored questions plus 25 unscored pretest questions and allows 2 hours and 30 minutes, at a Pearson VUE test center or online through OnVUE. HRCI reports a scaled score, and 500 is needed to pass.",
    rows: [
      { label: "Questions", value: "115 scored plus 25 pretest, mostly multiple choice" },
      { label: "Time", value: "2 hours 30 minutes, plus 30 minutes of administration time" },
      { label: "Pass mark", value: "Scaled score of 500 (HRCI publishes no percentage)" },
      { label: "Delivery", value: "Pearson VUE test center or OnVUE online proctoring" },
    ],
    basedOn: "HRCI's SPHR certification page, SPHR Exam Content Outline and Certification Policies and Procedures Handbook (revised October 2026), checked November 2026",
    source: { name: "HRCI: SPHR certification", url: "https://www.hrci.org/our-programs/our-certifications/sphr" },
  },
  cfe: {
    answer:
      "The CFE Exam is the Association of Certified Fraud Examiners' test for the Certified Fraud Examiner credential. It has three separately timed multiple-choice sections: Fraud Schemes and Financial Crimes (120 questions, 2.5 hours), Fraud Investigations and Legal Issues (120 questions, 2.5 hours) and Fraud Prevention and Deterrence (70 questions, 1.5 hours). You must answer at least 75% of the questions in each section correctly.",
    rows: [
      { label: "Sections", value: "3, each a separate timed exam" },
      { label: "Questions", value: "120 + 120 + 70 multiple choice (310 in all)" },
      { label: "Time", value: "2.5 hours, 2.5 hours and 1.5 hours" },
      { label: "Pass mark", value: "75% in each section" },
      { label: "Delivery", value: "On computer, live-proctored by Prometric, remotely or at a test center" },
      { label: "Attempts", value: "Up to 5 per section" },
    ],
    basedOn: "the ACFE's CFE Credential Exam Candidate Handbook (June 2026) and CFE Exam Content Outline (May 2026), checked November 2026",
    source: { name: "ACFE: CFE Exam Content Outline", url: "https://www.acfe.com/cfe-credential/about-the-cfe-exam/exam-blueprint" },
  },
  cia1: {
    answer:
      "CIA Part 1, Internal Audit Fundamentals, is the first of the three parts of The IIA's Certified Internal Auditor exam. It has 125 questions and a time limit of 150 minutes, and is taken on computer at a Pearson VUE test center. Scores are reported on a scale of 250 to 750 and 600 or higher is a pass.",
    rows: [
      { label: "Questions", value: "125" },
      { label: "Time", value: "150 minutes (2.5 hours)" },
      { label: "Pass mark", value: "600 on a scale of 250 to 750" },
      { label: "Delivery", value: "On computer at Pearson VUE test centers" },
    ],
    basedOn: "The IIA's Certified Internal Auditor page, Certification Candidate Handbook and CIA Part 1 syllabus, checked November 2026",
    source: { name: "The IIA: Certified Internal Auditor (CIA)", url: "https://www.theiia.org/en/certifications/cia/" },
  },
  foundreading: {
    answer:
      "The Foundations of Reading test is Pearson's teacher licensure exam on reading development and instruction, used by Massachusetts as MTEL 190 and by other states under field 190 or 890. It has 100 multiple-choice questions and 2 open-response items, with 4 hours of testing time, and is taken on computer at a test center or with online proctoring.",
    rows: [
      { label: "Questions", value: "100 multiple choice plus 2 open-response items" },
      { label: "Time", value: "4 hours, plus a 15-minute tutorial" },
      { label: "Scoring", value: "Multiple choice 80%, open response 20%" },
      { label: "Passing score", value: "Set by each state (240 scaled for MTEL)" },
    ],
    basedOn: "Pearson's Foundations of Reading test design and framework pages for fields 190 and 890, checked November 2026",
    source: { name: "MTEL: Foundations of Reading (190) test objectives", url: "https://www.mtel.nesinc.com/Content/StudyGuide/MA_SG_OBJ_190.htm" },
  },
  mpre: {
    answer:
      "The MPRE (Multistate Professional Responsibility Examination) is NCBE's two-hour, 60-question multiple-choice exam on the rules of professional conduct for lawyers and judges. Fifty questions are scored and ten are unscored pretest questions. Scores are reported on a scale of 50 to 150, and each jurisdiction sets its own passing score.",
    rows: [
      { label: "Questions", value: "60 multiple choice (50 scored, 10 unscored pretest), 4 options each" },
      { label: "Time", value: "2 hours" },
      { label: "Score", value: "Scaled 50 to 150; each jurisdiction sets its passing score" },
      { label: "Delivery", value: "On computer at Pearson VUE test centers, three times a year" },
    ],
    basedOn: "NCBE's About the MPRE, Preparing for the MPRE and MPRE Scores pages and the MPRE Subject Matter Outline, checked November 2026",
    source: { name: "NCBE: Preparing for the MPRE", url: "https://www.ncbex.org/exams/mpre/preparing-mpre" },
  },
  adjuster: {
    answer:
      "There is no single national claims adjuster exam. Each state that licenses adjusters sets its own, and an adjuster whose home state issues no license can pass another state's exam and name it the designated home state. Indiana's Independent Adjuster exam, given by Pearson VUE, has 100 scored questions plus 5 unscored ones in 105 minutes and needs a scaled score of 70. Georgia's Adjuster exam has 100 scored questions plus 5 unscored ones in 2 hours and needs 70% correct. The shared core is insurance terms and policy provisions, homeowners and auto, commercial lines, workers' compensation and adjusting practice, plus each state's own laws.",
    rows: [
      { label: "Who sets the exam", value: "Each licensing state; there is no national exam" },
      { label: "Indiana Independent Adjuster", value: "100 scored + 5 unscored, 105 minutes, scaled 70" },
      { label: "Georgia Adjuster", value: "100 scored + 5 unscored, 2 hours, 70% correct" },
      { label: "North Carolina Adjuster", value: "One part, 2 hours 15 minutes, scaled 70" },
      { label: "Tigertest practice", value: "200 original questions, four 50-question tests" },
      { label: "Access", value: "Free to start; Premium adds two training sets and two tests" },
    ],
    basedOn: "Pearson VUE candidate handbooks and adjuster content outlines for Indiana, Georgia and North Carolina, checked November 30, 2026",
    source: { name: "Pearson VUE: Indiana Insurance", url: "https://www.pearsonvue.com/us/en/in/insurance.html" },
  },
  caribo: {
    answer:
      "The RIBO Level 1 Entry-Level Broker Exam is the first step to a general insurance broker licence in Ontario. The Registered Insurance Brokers of Ontario states that it runs three hours and has 100 multiple-choice questions: general insurance and industry knowledge 25, personal lines automobile 25, personal lines habitational 25, commercial lines 20 and travel health 5. A passing grade requires at least 75%.",
    rows: [
      { label: "Questions", value: "100 multiple choice; RIBO adds that 15 piloted questions do not count" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "At least 75%" },
      { label: "Content", value: "General 25, Automobile 25, Habitational 25, Commercial 20, Travel 5" },
      { label: "Exam providers", value: "Insurance Brokers Association of Ontario; Insurance Institute of Ontario" },
      { label: "Retakes", value: "Two attempts per provider, then an 8-month wait" },
      { label: "Access", value: "Free to start; Premium adds the other two training sets and two practice tests" },
    ],
    basedOn: "RIBO's Level 1 Entry-Level Broker Exam page and its Level 1 Competency Profile and Blueprint (effective January 1, 2025), checked November 30, 2026",
    source: { name: "RIBO: Level 1 Entry-Level Broker Exam", url: "https://www.ribo.com/getting-a-license/individual-licenses/new-applicants/examinations/level-1-entry-level-broker-exam/" },
  },
  kcsa: {
  "answer": "The Kubernetes and Cloud Native Security Associate (KCSA) exam has 60 multiple-choice questions in 90 minutes, with a 75% passing score. Its six domains cover cloud native security, cluster components, security fundamentals, threat modeling, platform security and compliance. Tigertest provides 200 original questions in four shorter nonoverlapping 50-question practice blocks, plus four topic training sets.",
  "rows": [
    {
      "label": "Real exam",
      "value": "60 questions, 90 minutes"
    },
    {
      "label": "Official pass mark",
      "value": "75%"
    },
    {
      "label": "Practice bank",
      "value": "200 original questions"
    },
    {
      "label": "Practice tests",
      "value": "4 nonoverlapping blocks of 50"
    },
    {
      "label": "Training",
      "value": "4 topic sets; saved progress"
    }
  ],
  "basedOn": "the current CNCF KCSA curriculum and Linux Foundation exam instructions, checked November 29, 2026",
  "source": {
    "name": "Linux Foundation / CNCF",
    "url": "https://training.linuxfoundation.org/certification/kubernetes-and-cloud-native-security-associate-kcsa/"
  }
},
  kcna: {
  "answer": "The Kubernetes and Cloud Native Associate (KCNA) is a CNCF and Linux Foundation certification covering Kubernetes fundamentals, container orchestration, cloud native application delivery and architecture. The real online proctored exam has 60 multiple-choice questions in 90 minutes, with a 75% passing score.",
  "rows": [
    {
      "label": "Real exam",
      "value": "60 multiple-choice questions; 90 minutes"
    },
    {
      "label": "Official passing score",
      "value": "75%"
    },
    {
      "label": "Practice bank",
      "value": "200 original questions; four nonoverlapping 50-question practice blocks"
    },
    {
      "label": "Training",
      "value": "Four independently startable topic parts; eight dashboard steps with tests"
    },
    {
      "label": "Practice format",
      "value": "Four-option single-answer concept practice; shorter than the real exam"
    },
    {
      "label": "Access",
      "value": "Free to start; Premium opens the remaining half of dashboard steps"
    }
  ],
  "basedOn": "Current CNCF KCNA curriculum, checked November 29, 2026: 44%, 28%, 16% and 12%.",
  "source": {
    "name": "CNCF KCNA certification",
    "url": "https://www.cncf.io/training/certification/kcna/"
  }
},
  cslblaw: {
  "answer": "The California CSLB Law and Business examination covers seven areas: organization and licensing, finances, employment, insurance and liens, contracts, public works and safety. It is a closed-book, four-choice examination lasting 3.5 hours. The checked owner guide does not state a question count or fixed passing percentage.",
  "rows": [
    {
      "label": "Real examination",
      "value": "Single best answer from four choices; closed book"
    },
    {
      "label": "Time allowed",
      "value": "3 hours 30 minutes"
    },
    {
      "label": "Official question count and pass mark",
      "value": "Not published in CSLB study guide 13E-LAW (03-2026); ask CSLB"
    },
    {
      "label": "Practice bank",
      "value": "200 original questions; four 50-question representative blocks"
    },
    {
      "label": "Practice target",
      "value": "70%, or 35 of 50, chosen by Tigertest; not an official pass mark"
    },
    {
      "label": "Access",
      "value": "Free to start; one-time US $9.99 Premium unlocks locked steps and full statistics"
    }
  ],
  "basedOn": "CSLB Law and Business study guide 13E-LAW (03-2026), current outline effective December 1, 2021; primary sources checked November 29, 2026.",
  "source": {
    "name": "CSLB Law and Business Study Guide",
    "url": "https://www.cslb.ca.gov/Resources/StudyGuides/LawStudyGuide.pdf"
  },
  "tigertest": "Tigertest has four topic training sets and four nonoverlapping 50-question practice blocks. These are representative practice, not an official-length or timed simulation. Start free; Premium is a one-time US $9.99 purchase."
},
  fmgadmin: {
    answer: "The Fortinet NSE 6 FortiManager 7.6 Administrator exam assesses centralized administration of FortiGate devices using FortiManager. It has 30 to 40 questions in 70 minutes and reports pass or fail; Fortinet does not publish a numeric passing cutoff. The current product versions are FortiManager 7.6.1 and FortiOS 7.6.",
    rows: [
      { label: "Real assessment", value: "30 to 40 questions in 70 minutes" },
      { label: "Real formats", value: "Multiple choice and drag-and-drop in the current NSE 6 track" },
      { label: "Pass rule", value: "Pass or fail; numeric cutoff not published" },
      { label: "Languages", value: "English and Japanese" },
      { label: "Practice size", value: "200 original items: two 40-question tests and 120 additional drill-only items" },
      { label: "Practice format", value: "70 minutes per test; 36 single-choice and 4 tap-based matching items" },
      { label: "Practice score", value: "Percent correct; 70% is an editorial study target" },
      { label: "Access", value: "First three drills and Test 1 free; final three drills, Test 2 and full stats in Premium" },
    ],
    basedOn: "the current Fortinet NSE 6 FortiManager Administrator outline and FortiManager 7.6.1 Administration Guide, checked November 28, 2026",
    source: { name: "Fortinet Training Institute: FortiManager Administrator", url: "https://training.fortinet.com/local/staticpage/view.php?page=fortimanager_administrator_exam" },
    tigertest: "Tigertest offers 200 original questions in six disjoint drills and two 40-question tests. Only Test 2 stays outside the drills. Matching items represent drag-and-drop concepts; the practice does not reproduce the vendor interface, actual format mix or hands-on labs. Free to start.",
  },
  ukwolvph: {
    answer: "The City of Wolverhampton private hire driver assessment has 28 multiple-choice questions in English and a 75% overall threshold, equivalent to 21 correct. Eight are key questions: three safeguarding, two plying for hire, two disability awareness and one GDPR. A 2021 council newsletter also required all key answers to be correct; the current format page does not explicitly restate that requirement.",
    rows: [
      { label: "Real assessment", value: "28 multiple-choice questions" },
      { label: "Overall threshold", value: "21 correct of 28 (75%)" },
      { label: "Key questions", value: "8 across four specified topics" },
      { label: "Language", value: "English; separate spoken assessment" },
      { label: "Practice format", value: "4 tests of 50; 38 correct practice target" },
      { label: "Practice coverage", value: "Editorial weights; no all-key automatic fail" },
    ],
    basedOn: "the council's training topics, its licensing policy dated 12 June 2026 and official law and road guidance; checked 28 November 2026",
    source: { name: "City of Wolverhampton Council: driver training and assessment", url: "https://www.wolverhampton.gov.uk/licences/taxi-licences/taxi-knowledge-and-practical-test" },
    tigertest: "Tigertest offers 200 original questions in four topic sets and four 50-question study tests. This does not reproduce the real assessment, spoken English assessment/interview or in-person course.",
  },
  nccptcpt: {
    answer: "The NCCPT Certified Personal Trainer certification exam has 140 multiple-choice items in 120 minutes: 125 scored and 15 unscored pretest items. It is proctored and closed book, distinct from the ISSA course final. NCCPT reports scaled scores; its current manual does not publish a numeric passing cutoff or a raw-percent conversion. Tigertest provides two shorter 100-question practice blocks with percentage scores.",
    rows: [
      { label: "Real assessment", value: "140 items: 125 scored and 15 unscored" },
      { label: "Real time", value: "120 minutes" },
      { label: "Pass rule", value: "Scaled scoring; numeric cutoff not published in the current manual" },
      { label: "Practice size", value: "200 original items in two nonoverlapping 100-question tests" },
      { label: "Practice timing", value: "86 minutes per test, approximating the real item pace" },
      { label: "Practice score", value: "Percent correct; 80% is an editorial study target" },
      { label: "Access", value: "First three drills and Test 1 free; final three drills, Test 2 and full stats in Premium" },
    ],
    basedOn: "the current NCCPT outline and August 2026 Certification Exam Policies and Procedures Manual, checked November 28, 2026",
    source: { name: "NCCPT exam documents", url: "https://nccpt.issaonline.com/pages/faq" },
  },

  nocarb: {
    answer: "Statens vegvesen administers Norway's Category B theory test for passenger cars and vans. Candidates have 90 minutes to answer 45 questions and need 38 correct to pass.",
    rows: [
      { label: "Questions", value: "45" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "38 correct of 45" },
      { label: "Tigertest practice", value: "Four 50-question practice tests in Bokmål. Start for free." },
    ],
    basedOn: "Statens vegvesen's current Category B topic list and Norwegian traffic rules, checked November 2026.",
    source: { name: "Statens vegvesen: Theory test", url: "https://www.vegvesen.no/forerkort/ta-forerkort/teoriprove/gjennomforing-av-teoriproven/" },
  },
  esccse: {
    answer:
      "Spain's CCSE (conocimientos constitucionales y socioculturales de España) is the test of constitutional and sociocultural knowledge required for Spanish nationality by residence, designed and run by the Instituto Cervantes. It has 25 closed questions in five tasks: 15 on government, law, rights and geography and 10 on culture, history and society. Most questions have three options with one correct; task 2 is true or false. Candidates have 45 minutes and pass (APTO) with 15 correct; wrong answers cost nothing. Minors are exempt. The Instituto Cervantes publishes a free manual with every question that can appear.",
    rows: [
      { label: "Questions", value: "25 closed questions in 5 tasks" },
      { label: "Options", value: "Three options, one correct; true or false in task 2" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "15 of 25 (60%), no penalty for wrong answers" },
      { label: "Split", value: "Task 1: 10, task 2: 3, task 3: 2, task 4: 3, task 5: 7" },
      { label: "Run by", value: "Instituto Cervantes; certificate valid four years" },
    ],
    basedOn: "the Instituto Cervantes Guía para la prueba CCSE and Manual de preparación CCSE 2026, checked November 23, 2026",
    source: { name: "Instituto Cervantes: prueba CCSE", url: "https://cervantes.org/es/examenes/ccse" },
    tigertest: "200 original Spanish-language questions in eight real-length 25-question tests, split by task like the real test. Free to start. Questions have four options instead of three, and none is copied from the official manual, which candidates should also study. Model language review only.",
  },
  deeinb: {
    answer:
      "Germany's Einbürgerungstest proves the knowledge of the legal and social order that naturalisation requires under § 10 of the Nationality Act (StAG). It has 33 multiple-choice questions with four answers each, one right, and three of them are about the candidate's own federal state. Candidates have 60 minutes under supervision and pass with at least 17 correct. The questions come from a public catalogue of 310 (300 general and 10 for each Land). The Leben in Deutschland test at the end of the integration course's orientation course uses the same catalogue: 15 correct pass the course, and 17 also count for naturalisation.",
    rows: [
      { label: "Questions", value: "33, four answers each, one right" },
      { label: "Land questions", value: "3 of the 33 are about your federal state" },
      { label: "Time", value: "60 minutes, supervised" },
      { label: "Pass mark", value: "17 of 33 (Leben in Deutschland: 15 to pass the orientation course)" },
      { label: "Question catalogue", value: "310 public questions: 300 general, 10 per Land" },
      { label: "Run by", value: "BAMF, at approved test centres" },
    ],
    basedOn: "the Einbürgerungstestverordnung (last amended 21 June 2024), § 10 StAG and the BAMF page on the integration course final test, checked November 22, 2026",
    source: { name: "Einbürgerungstestverordnung (gesetze-im-internet.de)", url: "https://www.gesetze-im-internet.de/einbtestv/BJNR164900008.html" },
    tigertest: "198 original German-language questions in six real-length 33-question tests, each with 3 questions on the Länder in general. Free to start. No question from the official catalogue is reused, and the ten questions for your own Land are best learned from the BAMF catalogue. Model language review only.",
  },
  frcivique: {
  "answer": "France's examen civique has been required since 1 January 2026 for a first multi-year residence card (carte de séjour pluriannuelle), a first resident card (carte de résident) and naturalisation by decree. It is a 40-question multiple-choice test in French, 45 minutes at most, taken on a computer or tablet at a centre approved by the Ministry of the Interior: 28 knowledge questions and 12 situations across five themes. The pass mark is 80% (32 of 40) for all three pathways; the questions get harder from the residence card to naturalisation.",
  "rows": [
    { "label": "Questions", "value": "40 multiple choice: 28 knowledge, 12 situations" },
    { "label": "Time", "value": "45 minutes at most, on a computer or tablet" },
    { "label": "Pass mark", "value": "80% (32 of 40), the same for all three pathways" },
    { "label": "Scoring", "value": "1 point per right answer; wrong or blank answers score 0" },
    { "label": "Who takes it", "value": "First multi-year residence card, first resident card, naturalisation" },
    { "label": "Themes", "value": "Republican principles 11, institutions 6, rights and duties 11, history and geography 8, daily life 4" },
    { "label": "Validity", "value": "A pass does not expire" }
  ],
  "basedOn": "Arrêté du 10 octobre 2025, CESEDA R413-12-1, D413-12-2 and R413-15, and the Ministry of the Interior's formation civique pages, checked November 18, 2026",
  "source": {
    "name": "Légifrance: arrêté du 10 octobre 2025 on the examen civique",
    "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620"
  },
  "tigertest": "240 original French-language questions in six 40-question tests that follow the official split of themes and situations, 45 minutes and 80% to pass. Tests 1 and 2 are written at the multi-year residence card level, 3 and 4 at the resident card level, 5 and 6 at the naturalisation level. Free to start. No question from the official list is reused. Model language review only."
  },
  sfappbuilder: {
    answer:
      "The Salesforce Certified Platform App Builder exam has 60 scored multiple-choice and multiple-select questions, plus up to 5 unscored ones, in 105 minutes, and you need 73% to pass. It was refreshed in August 2026 to the Summer '26 release, with Business Logic and Process Automation 32%, Data Modeling and Management 20%, Salesforce Fundamentals 18%, User Interface 17% and App Deployment 13%. Older guides that give 63% or 68% to pass describe earlier versions.",
    rows: [
      { label: "Questions", value: "60 scored, plus up to 5 unscored" },
      { label: "Time", value: "105 minutes" },
      { label: "Passing score", value: "73%" },
      { label: "Largest section", value: "Business Logic and Process Automation, 32%" },
      { label: "Exam guide", value: "Refreshed in August 2026 (Summer '26)" },
      { label: "Run by", value: "Salesforce, registered through Trailhead" },
    ],
    basedOn: "the Salesforce Certified Platform App Builder exam guide (Summer '26), checked November 2026",
    source: { name: "Trailhead: Salesforce Certified Platform App Builder", url: "https://trailhead.salesforce.com/credentials/platformappbuilder" },
  },
  sfpd1: {
    answer:
      "The Salesforce Certified Platform Developer exam, formerly Platform Developer I (PDI), tests building custom business logic and interfaces on the Salesforce Platform with Apex, SOQL, triggers and Lightning Web Components. Guides quoting the current exam guide give 60 scored multiple-choice and multiple-select questions plus up to 5 unscored ones in 105 minutes, with 68% needed to pass. Salesforce's Trailhead cert prep weights its four sections Developer Fundamentals 27%, Process Automation and Logic 28%, User Interface 25%, and Testing, Debugging, and Deployment 20%.",
    rows: [
      { label: "Questions", value: "60 scored, plus up to 5 unscored (guides say)" },
      { label: "Time", value: "105 minutes (guides say)" },
      { label: "Passing score", value: "68% (guides say)" },
      { label: "Largest section", value: "Process Automation and Logic, 28%" },
      { label: "Formerly", value: "Platform Developer I (PDI)" },
      { label: "Run by", value: "Salesforce, registered through Trailhead" },
    ],
    basedOn: "Salesforce's Trailhead Platform Developer cert prep section weights, and the exam guide as quoted by study guides, checked November 2026",
    source: { name: "Trailhead: Salesforce Certified Platform Developer", url: "https://trailhead.salesforce.com/credentials/platformdeveloperi" },
  },
  carshair: {
    answer:
      "The Red Seal Hairstylist exam is the interprovincial certificate of qualification exam for hairstylists in Canada. It has 120 multiple-choice questions with four options each, a pass mark of 70%, and up to four hours to write it. The questions follow the Red Seal Occupational Standard for Hairstylist across 8 Major Work Activities, led by altering hair colour (25 questions) and cutting hair (24). Ontario (trade 332A) does not currently offer the Red Seal endorsement for this trade and uses its own Certificate of Qualification exam.",
    rows: [
      { label: "Questions", value: "120 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Hair colour 25, cutting 24, chemical texture 17, styling 16" },
      { label: "Other areas", value: "Common occupational skills 14, hair and scalp care 11, salon operations 7, specialized services 6" },
      { label: "Standard", value: "Red Seal Occupational Standard for Hairstylist" },
      { label: "Booked through", value: "Your provincial or territorial apprenticeship authority" },
    ],
    basedOn: "the Red Seal Hairstylist exam breakdown and the Red Seal Exam Preparation Guide, checked November 2026",
    source: { name: "Red Seal: Hairstylist exam information", url: "https://red-seal.ca/eng/trades/hairstylists/exam-information.shtml" },
  },
  carstruck: {
    answer:
      "The Red Seal Truck and Transport Mechanic exam is the interprovincial certificate of qualification exam for the trade in Canada (Truck and Coach Technician, trade code 310T, in Ontario). It has 135 multiple-choice questions with four options each, a pass mark of 70%, and four hours to write it. Red Seal's exam breakdown spreads the questions over 11 blocks of the occupational standard, led by electrical and electronic systems (22 questions), engines and supporting systems (21), and steering, frames, suspension, tires, wheels and hubs (18).",
    rows: [
      { label: "Questions", value: "135 multiple choice, 4 options each" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Electrical and electronic 22, engines 21, steering, frames, suspension and wheels 18" },
      { label: "Other areas", value: "Air systems and brakes 17, drive trains 17, common skills 8, trailers 8, hydraulics 8, climate control 7, cabs 5, hybrid and EV 4" },
      { label: "Standard", value: "Red Seal Occupational Standard for Truck and Transport Mechanic" },
      { label: "Booked through", value: "Your provincial or territorial apprenticeship authority" },
    ],
    basedOn: "the Red Seal exam information page for Truck and Transport Mechanic and the Red Seal Exam Preparation Guide, checked November 2026",
    source: { name: "Red Seal: Truck and Transport Mechanic exam information", url: "https://red-seal.ca/eng/trades/trucktranspmech/exam-information.shtml" },
  },
  carsrefrig: {
    answer:
      "The Red Seal Refrigeration and Air Conditioning Mechanic exam is the interprovincial certificate of qualification exam for the trade in Canada (trade code 313A in Ontario). It has 125 multiple-choice questions with four options each, a pass mark of 70%, and four hours to write it. Red Seal's exam breakdown spreads the questions over six Major Work Activities, led by maintenance and service (31 questions), installation (26) and commissioning (22). Red Seal says new exams on the 2024 standard are under development, so check with your apprenticeship authority which version you will write.",
    rows: [
      { label: "Questions", value: "125 multiple choice, 4 options each" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Maintenance and service 31, installation 26, commissioning 22" },
      { label: "Other areas", value: "Routine trade activities 20, planning installation 16, common occupational skills 10" },
      { label: "Standard", value: "Red Seal Occupational Standard for Refrigeration and Air Conditioning Mechanic" },
      { label: "Booked through", value: "Your provincial or territorial apprenticeship authority" },
    ],
    basedOn: "the Red Seal exam information page for Refrigeration and Air Conditioning Mechanic and the Red Seal Exam Preparation Guide, checked November 2026",
    source: { name: "Red Seal: Refrigeration and Air Conditioning Mechanic exam information", url: "https://red-seal.ca/eng/trades/refrig-ac-mech/exam-information.shtml" },
  },
  carscook: {
    answer:
      "The Red Seal Cook exam is the interprovincial certificate of qualification exam for cooks in Canada (trade code 415A in Ontario). It has 150 multiple-choice questions with four options each, a pass mark of 70%, and up to four hours to write it. The questions follow the Red Seal Occupational Standard for Cook across 13 Major Work Activities, led by meats, game, poultry and variety meats (16 questions) and fish and seafood (15).",
    rows: [
      { label: "Questions", value: "150 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Meats and poultry 16, fish and seafood 15, hygiene and safety 13, sauces 13" },
      { label: "Other areas", value: "Produce 12, stocks and soups 12, kitchen skills 11, grains and nuts 11, dairy and eggs 10, pasta 10, baking 10, salads 9, specialty 8" },
      { label: "Standard", value: "Red Seal Occupational Standard for Cook" },
      { label: "Booked through", value: "Your provincial or territorial apprenticeship authority" },
    ],
    basedOn: "the Red Seal Cook exam breakdown and the Red Seal Exam Preparation Guide, checked November 2026",
    source: { name: "Red Seal: Cook exam information", url: "https://red-seal.ca/eng/trades/cooks/exam-information.shtml" },
  },
  cadronebasic: {
    answer:
      "In Canada, anyone flying a drone that weighs 250 g to 25 kg needs a pilot certificate from Transport Canada, unless directly supervised by a certified pilot, and the drone must be registered and marked. The Pilot Certificate - Basic Operations comes from passing the Small Basic Exam online in Transport Canada's Drone Management Portal: 35 multiple-choice questions in 90 minutes, with 65% or higher to pass, open to people 14 and older. Questions are based on Transport Canada's knowledge requirements document TP 15263. A basic certificate covers flights in uncontrolled airspace, at least 30 m horizontally from people not involved, below 122 m (400 ft) above ground and outside 3 nautical miles of an airport and 1 nautical mile of a heliport. Flying in controlled airspace or near people needs the advanced certificate. The certificate does not expire, but pilots must show recent activity within 24 months.",
    rows: [
      { label: "Questions", value: "35 multiple choice" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "65%" },
      { label: "Minimum age", value: "14" },
      { label: "Based on", value: "TP 15263 (Fourth Edition, March 2025) and CARs Part IX" },
      { label: "Where", value: "Online, Transport Canada Drone Management Portal, English or French" },
      { label: "Retakes", value: "After a 24-hour wait, as often as needed" },
      { label: "Certificate", value: "Does not expire; 24-month recency rule" },
      { label: "Run by", value: "Transport Canada" },
    ],
    basedOn: "Transport Canada's Small Basic Exam page and TP 15263, and CARs Part IX as amended by SOR/2025-70, checked November 2026",
    source: { name: "Transport Canada: Small Basic Exam", url: "https://tc.canada.ca/en/aviation/drone-safety/drone-pilot-licensing/take-drone-pilot-online-exam/small-basic" },
  },
  nzforklift: {
    answer:
      "In New Zealand, forklift operators usually get a certificate by passing NZQA forklift standards on a course with a registered trainer or accredited provider: skill standard 40735 Operate a forklift safely, with 40736 for attachments and 40737 for working platforms (registered July 2025, replacing unit standards 10851 and 10852, which expire on 31 December 2027). There is no national written exam or pass mark: the trainer assesses your knowledge and a practical drive, graded Achieved. Under the Health and Safety at Work Act the PCBU must make sure operators are adequately trained or supervised. A course certificate does not cover the road: to drive a forklift on a road you need a full driver licence (class 1 up to 18,000 kg loaded, class 2 over) with an F endorsement from NZ Transport Agency Waka Kotahi.",
    rows: [
      { label: "Standards", value: "40735 Operate a forklift safely (Level 3, 4 credits); 40736 attachments; 40737 working platforms" },
      { label: "Replaces", value: "Unit standards 10851 and 10852, which expire on 31 December 2027" },
      { label: "Assessment", value: "Knowledge and practical tasks assessed by the trainer, graded Achieved" },
      { label: "Exam", value: "No national exam, question count or pass mark" },
      { label: "Minimum age", value: "15 to enrol (40735); no worker under 15 may drive a forklift (GRWM reg 47)" },
      { label: "On the road", value: "Full licence (class 1 to 18,000 kg loaded, class 2 above) plus F endorsement" },
      { label: "Refresher", value: "Every three years, as guidance in expiring unit standard 10851 recommends" },
    ],
    basedOn: "NZQA skill standards 40735, 40736 and 40737 and expiring unit standards 10851 and 10852, the Health and Safety at Work Act 2015, the GRWM Regulations 2016 and Waka Kotahi's F endorsement page, checked November 2026",
    source: { name: "NZQA: Skill standard 40735 Operate a forklift safely", url: "https://www.nzqa.govt.nz/nqfdocs/skills/pdf/40735.pdf" },
  },
  nzfirstaid: {
    answer:
      "Most New Zealand workplace first aid certificates are earned by passing NZQA first aid standards on a course run by an accredited training provider: unit standards 6401 Provide first aid and 6402 Provide basic life support, now replaced by skill standards 41052 Administer first aid and 41053 Administer basic life support (registered November 2025; the old unit standards expire on 31 December 2027). There is no national written exam or pass mark: the provider assesses you with simulated incidents, graded Achieved, and assessment must follow the ANZCOR guidelines. Basic life support covers DRSABCD, CPR and AED use on an adult or child and an infant, choking, severe bleeding including a tourniquet, shock and the recovery position.",
    rows: [
      { label: "Standards", value: "41052 Administer first aid and 41053 Administer basic life support (Level 2, 1 credit each)" },
      { label: "Replaces", value: "Unit standards 6401 and 6402, which expire on 31 December 2027" },
      { label: "Assessment", value: "Simulated incidents run by the training provider, graded Achieved" },
      { label: "Exam", value: "No national exam, question count or pass mark" },
      { label: "Guidelines", value: "ANZCOR guidelines (NZQA update, April 2026)" },
      { label: "Emergency number", value: "111" },
      { label: "Run by", value: "Accredited training providers; standards set by NZQA" },
    ],
    basedOn: "NZQA skill standards 41051, 41052 and 41053 and NZQA's November 2025 review summary and April 2026 change report, checked November 2026",
    source: { name: "NZQA: Skill standard 41053 Administer basic life support", url: "https://www.nzqa.govt.nz/nqfdocs/skills/pdf/41053.pdf" },
  },
  cadroneadv: {
    answer:
      "In Canada, flying a drone of 250 g to 150 kg in controlled airspace, closer than 30 m to people not involved, within 3 nautical miles of an airport or 1 nautical mile of a heliport, in extended visual line-of-sight or in a sheltered operation needs the Pilot Certificate - Advanced Operations from Transport Canada. To get it you pass the Advanced Exam online in Transport Canada's Drone Management Portal: 50 multiple-choice questions in 60 minutes, with 80% or higher to pass, open to people 16 and older. Then you complete an in-person flight review with a flight reviewer within the 12 months before applying. Questions are based on Transport Canada's knowledge requirements document TP 15263. Most advanced operations also need a drone whose model has a safety assurance declaration under Standard 922 for that operation, and flights in controlled airspace need an authorization from NAV CANADA or the air traffic services provider. The certificate does not expire, but pilots must show recent activity within 24 months.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Time", value: "60 minutes" },
      { label: "Pass mark", value: "80%" },
      { label: "Minimum age", value: "16" },
      { label: "Then", value: "In-person flight review with a flight reviewer" },
      { label: "Based on", value: "TP 15263 (Fourth Edition, March 2025), CARs Part IX and Standard 922" },
      { label: "Where", value: "Online, Transport Canada Drone Management Portal, English or French" },
      { label: "Retakes", value: "After a 24-hour wait, as often as needed" },
      { label: "Certificate", value: "Does not expire; 24-month recency rule" },
      { label: "Run by", value: "Transport Canada" },
    ],
    basedOn: "Transport Canada's Advanced Exam page and TP 15263, and CARs Part IX as amended by SOR/2025-70, checked November 2026",
    source: { name: "Transport Canada: Advanced Exam", url: "https://tc.canada.ca/en/aviation/drone-safety/drone-pilot-licensing/take-drone-pilot-online-exam/small-advanced" },
  },
  cahambasic: {
    answer:
      "In Canada, Innovation, Science and Economic Development Canada (ISED) issues the Amateur Radio Operator Certificate with Basic Qualification and a call sign, which together let you operate an amateur station without a separate station licence. The Basic exam has 100 multiple-choice questions, one drawn from each of the 100 topics in ISED's Basic syllabus (RIC-3), and the pass mark is 70%. A score of 80% or more earns Basic with Honours, which adds the amateur bands below 30 MHz; Basic alone covers every band above 30 MHz. ISED-accredited examiners give the exam in person or by videoconference. It is closed book except for ISED's approved formula and block diagram sheet, a calculator that cannot store formulas or text is allowed, and there is no set time limit. Since July 15, 2025 every Basic exam uses ISED's updated question bank.",
    rows: [
      { label: "Questions", value: "100 multiple choice, one from each of 100 syllabus topics" },
      { label: "Pass mark", value: "70%; 80% or more gives Basic with Honours" },
      { label: "Time", value: "No set limit; most finish within an hour" },
      { label: "Aids", value: "ISED formula and block diagram sheet; calculator without memory" },
      { label: "Run by", value: "ISED-accredited examiners, in person or by videoconference" },
      { label: "Basic privileges", value: "All amateur bands above 30 MHz, up to 250 W DC input" },
      { label: "Honours adds", value: "All amateur bands below 30 MHz (HF)" },
    ],
    basedOn: "ISED RIC-3 Issue 5 (March 2022), RIC-1 Issue 8 (May 2025), RBR-4 Issue 3 (July 2022) and the amateur radio exam generator page (updated July 15, 2025), checked November 2026",
    source: { name: "ISED: RIC-3, Information on the Amateur Radio Service", url: "https://ised-isde.canada.ca/site/spectrum-management-telecommunications/en/licences-and-certificates/radiocom-information-circulars-ric/ric-3-information-amateur-radio-service" },
  },
  afsp: {
    answer:
      "The Annual Federal Tax Refresher (AFTR) is a 6-hour continuing education course with a comprehension test at the end, part of the IRS Annual Filing Season Program for tax return preparers who are not attorneys, CPAs or enrolled agents. Each AFTR test has 100 multiple-choice questions with four answers and one correct answer, in at most 3 continuous hours, and 70 percent correct is needed to pass. IRS-approved continuing education providers write and give the test from the IRS course outline. The 2026 course covers preparing 2026 individual returns, must be finished by December 31, 2026, and counts toward the 2027 Annual Filing Season Program Record of Completion with 10 more hours of federal tax law and 2 of ethics.",
    rows: [
      { label: "Questions", value: "100 multiple choice, 4 answers each" },
      { label: "Time", value: "Up to 3 continuous hours" },
      { label: "Passing score", value: "70% correct" },
      { label: "Course", value: "6 CE hours, ending in the test" },
      { label: "Tax year covered", value: "2026 returns (2026 course, for the 2027 program)" },
      { label: "Deadline", value: "Course and test done by December 31" },
      { label: "Domains", value: "New tax law, general review, practices and procedures" },
      { label: "Given by", value: "IRS-approved continuing education providers" },
      { label: "Record of Completion", value: "18 CE hours, a renewed PTIN and Circular 230 consent" },
    ],
    basedOn: "IRS Publications 6079 (Rev. 5-2026), 6012 (Rev. 3-2026) and 6026 and the IRS Annual Filing Season Program FAQs, checked November 2026",
    source: { name: "IRS: Annual Filing Season Program frequently asked questions", url: "https://www.irs.gov/tax-professionals/frequently-asked-questions-annual-filing-season-program" },
  },
  ctec: {
    answer:
      "California requires anyone who prepares tax returns for a fee to register with the California Tax Education Council (CTEC) unless they are a California CPA, an enrolled agent or a State Bar attorney. A new preparer completes a 60-hour qualifying education course from a CTEC approved provider, 45 hours of federal tax subjects (2 of them ethics) and 15 hours of California tax law, which ends in a final exam. CTEC's provider standards require at least five multiple-choice questions per course hour, at least 300 in all, with the federal, ethics and California parts tested separately and 70 percent correct needed to pass. Within 18 months of the course the preparer registers with a Live Scan background check, an IRS PTIN and a $5,000 surety bond, then renews by October 31 each year with 20 hours of continuing education.",
    rows: [
      { label: "Course", value: "60 hours: 45 federal (2 ethics) and 15 California" },
      { label: "Final exam", value: "At least 5 multiple-choice questions per hour, 300 or more" },
      { label: "Passing score", value: "70% correct, each part tested separately" },
      { label: "Given by", value: "CTEC approved education providers" },
      { label: "Tax year covered", value: "2025 returns in this practice" },
      { label: "Register within", value: "18 months of finishing the course" },
      { label: "Also required", value: "Live Scan, IRS PTIN and a $5,000 surety bond" },
      { label: "Renewal", value: "By October 31, with 20 CE hours (10 federal, 3 update, 2 ethics, 5 California)" },
      { label: "Exempt", value: "California CPAs, enrolled agents and State Bar attorneys" },
    ],
    basedOn: "CTEC's 2026 qualifying education provider application with the CP23A curriculum guidelines (revised July 24, 2026), its new preparer and FAQ pages, and the 2025 IRS and Franchise Tax Board publications, checked November 2026",
    source: { name: "CTEC: New preparer application", url: "https://ctec.org/taxpreparers/new-application/" },
  },
  esthetician: {
    answer:
      "Most US states license estheticians (skin care specialists) and require a written theory exam and usually a practical exam. Many state boards use the NIC National Esthetics Theory Examination, developed by the National-Interstate Council of State Boards of Cosmetology. It has 110 multiple-choice questions, 100 of them scored, in 90 minutes, each with four options and one correct answer. The outline has two domains: Scientific Concepts, 55 percent (microbiology, infection control and safety, anatomy and physiology, the skin, skin disorders, hair and chemistry), and Skin Care and Services, 45 percent (consultation and skin analysis, facial procedures, electrical equipment, makeup, body treatments, lash and brow services, hair removal and advanced treatments). Each state board sets its passing score; many use 75. Training hours, fees, scope of practice and the practical exam vary by state, and some states use a different exam provider.",
    rows: [
      { label: "Questions", value: "110 (100 scored), four options each" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "Set by each board; 75 in many states (e.g. South Carolina)" },
      { label: "Largest domain", value: "Scientific Concepts, 55%" },
      { label: "Also required", value: "Usually a practical exam (varies by state)" },
      { label: "Developed by", value: "NIC (National-Interstate Council of State Boards of Cosmetology)" },
    ],
    basedOn: "the NIC National Esthetics Theory Examination candidate information bulletin, effective September 1, 2025 (revised March 1, 2026), checked November 2026",
    source: { name: "NIC Esthetics Theory CIB", url: "https://prov-testing.github.io/nic_cib/esthetics_national_theory_english.html" },
  },
  ascpht: {
    answer:
      "The HT(ASCP) exam is the histotechnician certification exam of the American Society for Clinical Pathology Board of Certification (ASCP BOC), which earns the HT(ASCP) credential (HT(ASCPi) internationally). The BOC content guideline (revised June 24, 2026) gives 100 multiple-choice questions with one best answer in 2 hours 30 minutes, delivered as computer adaptive testing. Content areas are Staining 30 to 40%, Fixation 15 to 25%, Embedding/Microtomy 15 to 25%, Processing 10 to 20% and Laboratory Operations 10 to 15%. Regulatory questions are based on U.S. sources. Some topics, such as immunohistochemistry staining theory, enzyme histochemistry staining and management, are on the HTL exam only. The BOC reports a scaled score from 100 to 999, with 400 to pass.",
    rows: [
      { label: "Questions", value: "100 multiple choice, one best answer" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Format", value: "Computer adaptive testing (CAT)" },
      { label: "Largest area", value: "Staining, 30 to 40%" },
      { label: "Pass mark", value: "Scaled score of 400 on a 100 to 999 scale" },
      { label: "Run by", value: "ASCP Board of Certification (BOC)" },
    ],
    basedOn: "The ASCP BOC Histotechnician HT(ASCP) and Scientist in Histotechnology HTL(ASCP) Examination Content Guideline (revised June 24, 2026), checked November 2026",
    source: { name: "ASCP BOC: HT and HTL Examination Content Guideline", url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_ht_htl_content_guideline.pdf" },
  },
  ascpmls: {
    answer:
      "The MLS(ASCP) exam is the medical laboratory scientist certification exam of the American Society for Clinical Pathology Board of Certification (ASCP BOC), which earns the MLS(ASCP) credential (MLS(ASCPi) internationally). The BOC content guideline (revised September 25, 2025) gives 100 multiple-choice questions with one best answer in 2 hours 30 minutes, delivered as computer adaptive testing. Blood Banking, Chemistry, Hematology and Microbiology are 17 to 22% each, and Urinalysis and Other Body Fluids, Immunology and Laboratory Operations are 5 to 10% each. Regulatory questions are based on U.S. sources. The BOC reports a scaled score from 100 to 999, with 400 to pass.",
    rows: [
      { label: "Questions", value: "100 multiple choice, one best answer" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Format", value: "Computer adaptive testing (CAT)" },
      { label: "Largest areas", value: "Blood banking, chemistry, hematology and microbiology, 17 to 22% each" },
      { label: "Pass mark", value: "Scaled score of 400 on a 100 to 999 scale" },
      { label: "Run by", value: "ASCP Board of Certification (BOC)" },
    ],
    basedOn: "The ASCP BOC Medical Laboratory Scientist MLS(ASCP) and MLS(ASCPi) Examination Content Guideline (revised September 25, 2025), checked November 2026",
    source: { name: "ASCP BOC: MLS(ASCP) Examination Content Guideline", url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mls_content_guideline.pdf" },
  },
  cobit: {
    answer:
      "The ISACA COBIT 2019 Foundation exam has 75 multiple-choice questions in 2 hours, taken online with a remote proctor, and you need a score of 65 percent or higher to pass. There are no prerequisites. ISACA weights it by domain: Governance System and Components 30 percent, Governance and Management Objectives 23, Principles 13, Framework Introduction 12, Implementation 8, Designing a Tailored Governance System 7, Performance Management 4 and Business Case 3. ISACA replaced it with the COBIT 7 Foundation certificate on 19 November 2026, and the COBIT 2019 exam can still be bought until 30 June 2027.",
    rows: [
      { label: "Questions", value: "75 multiple choice" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "65 percent or higher" },
      { label: "Biggest domain", value: "Governance System and Components, 30%" },
      { label: "Delivery", value: "Online, remotely proctored" },
      { label: "Last day to buy", value: "30 June 2027 (COBIT 7 Foundation replaces it)" },
    ],
    basedOn: "ISACA's COBIT Foundation certificate page and ISACA's public COBIT 2019 material, checked November 2026",
    source: { name: "ISACA", url: "https://www.isaca.org/credentialing/cobit/cobit-foundation" },
  },
  pmiacp: {
    answer:
      "The PMI Agile Certified Practitioner (PMI-ACP) exam has 120 questions, 100 scored and 20 unscored pretest items, in 3 hours, with one 10-minute break after question 60. Questions are multiple choice, multiple response, drag-and-drop and exhibit items. They follow PMI's PMI-ACP Examination Content Outline (November 2024, revised March 2026): Mindset 28%, Leadership 25%, Product 19% and Delivery 28%. PMI does not publish a passing score. You can take it at a Pearson VUE test center or online, up to three times in your one-year eligibility period.",
    rows: [
      { label: "Questions", value: "120 (100 scored, 20 pretest)" },
      { label: "Time", value: "3 hours, one 10-minute break" },
      { label: "Domains", value: "Mindset 28%, Leadership 25%, Product 19%, Delivery 28%" },
      { label: "Pass mark", value: "Not published by PMI" },
      { label: "Delivery", value: "Pearson VUE test center or online proctored" },
      { label: "Given by", value: "Project Management Institute (PMI)" },
    ],
    basedOn: "PMI's PMI-ACP Examination Content Outline (November 2024, revised March 2026)",
    source: { name: "PMI", url: "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/agile-certified-exam-outline.pdf" },
  },
  istqb: {
    answer:
      "The ISTQB Certified Tester Foundation Level (CTFL v4.0) exam has 40 multiple-choice questions worth one point each, and you need 26 points (65 percent) to pass. You have 60 minutes, or 75 minutes if you take it in a language that is not your native one. Questions come from six syllabus chapters: Fundamentals of Testing 8, Testing Throughout the SDLC 6, Static Testing 4, Test Analysis and Design 11, Managing the Test Activities 9 and Test Tools 2. The current syllabus document is v4.0.1.",
    rows: [
      { label: "Questions", value: "40 multiple choice, one point each" },
      { label: "Time", value: "60 minutes (75 in a non-native language)" },
      { label: "Pass mark", value: "26 of 40 points (65 percent)" },
      { label: "Biggest chapter", value: "Test Analysis and Design, 11 of 40" },
      { label: "Syllabus", value: "CTFL v4.0, document v4.0.1 (2024)" },
      { label: "Given by", value: "ISTQB member boards and exam providers" },
    ],
    basedOn: "the ISTQB CTFL v4.0.1 syllabus and the ISTQB Exam Structure Tables v1.21 (November 2026)",
    source: { name: "ISTQB", url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" },
  },
  crc: {
    answer:
      "The CRC exam is AAPC's certification test for risk adjustment coders. It has 100 multiple-choice questions in one 4-hour sitting, and you need 70 percent to pass, so more than 30 wrong answers fails. You may bring a current or prior year ICD-10-CM code book, and an on-screen calculator is provided. The questions cover eight domains: compliance (15), diagnosis coding (30), documentation improvement (12), pathophysiology, terminology and anatomy (5), purpose and use of risk adjustment models (10), quality of care (3), risk adjustment models such as CMS-HCC, ACA and CDPS (15) and coding cases at the end of the exam (10). You can take it at a testing center or at home with a live remote proctor.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "4 hours, one sitting" },
      { label: "Pass mark", value: "70% (no more than 30 wrong)" },
      { label: "Code book", value: "ICD-10-CM only" },
      { label: "Biggest domain", value: "Diagnosis coding, 30 questions" },
      { label: "Where", value: "Testing center or live remote proctor" },
      { label: "Run by", value: "AAPC" },
    ],
    basedOn: "AAPC's Taking the CRC exam page, checked November 2026",
    source: { name: "AAPC: Taking the CRC exam", url: "https://www.aapc.com/certifications/crc/taking-the-crc-exam" },
  },
  hha: {
    answer:
      "The home health aide (HHA) competency evaluation is the test a home health aide must pass before caring for patients of a Medicare home health agency, under the federal rule 42 CFR 484.80. A registered nurse runs it, and it must cover every subject the rule lists: communication, vital signs, personal hygiene, transfers and range of motion are checked by watching the aide with a patient or stand-in, and the other subjects may be tested in writing, orally or by observation. States and agencies set their own written tests and pass marks. In the District of Columbia, for example, the written exam has 70 to 75 multiple-choice questions on four areas (role of the aide 25%, physical care 50%, psychosocial care 13%, household tasks 12%) plus a five-skill evaluation, and no passing percentage is published.",
    rows: [
      { label: "Rule", value: "42 CFR 484.80 (CMS home health Conditions of Participation)" },
      { label: "Written part", value: "Set by each state or agency; DC: 70 to 75 multiple-choice questions" },
      { label: "Skills part", value: "Observed by a registered nurse; DC: five skills, all must be Satisfactory" },
      { label: "Passing score", value: "Varies; DC publishes none, NC recommends 80% for agency knowledge tests" },
      { label: "Training", value: "At least 75 hours, with 16 classroom hours before 16 supervised practical hours" },
      { label: "Fail rule", value: "Unsatisfactory in more than one required area fails the evaluation" },
      { label: "In-service", value: "At least 12 hours every 12 months" },
      { label: "Lapse", value: "24 months without paid aide work means a new program" },
    ],
    basedOn: "42 CFR 484.80, 484.50, 484.60 and 484.70 on eCFR, the DC Board of Nursing HHA candidate handbook and Credentia's DC HHA help center, and NC DHHS in-home aide testing directions, checked November 2026",
    source: { name: "eCFR: 42 CFR 484.80 Home health aide services", url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-484/subpart-B/section-484.80" },
  },
  coc: {
    answer:
      "The Certified Outpatient Coder (COC) exam, formerly CPC-H, is AAPC's certification exam for coders who work on the facility side of hospital outpatient departments and ambulatory surgery centers. It has 100 multiple-choice questions, at least 70 of which must be answered, in one four-hour sitting, and an overall score of 70% passes, so more than 30 wrong answers fails. Approved books are the current AMA CPT Professional Edition and current ICD-10-CM and HCPCS Level II books, and a calculator is built into the testing platform. The sections are surgery and modifiers 22 questions, ICD-10-CM 15, payment methodologies 13, CPT 13, cases 10, medical terminology 7, anatomy 7, HCPCS Level II 7, coding guidelines 3 and compliance 3. It is taken online with a live remote proctor or at a testing center.",
    rows: [
      { label: "Questions", value: "100 multiple choice, at least 70 answered" },
      { label: "Time", value: "4 hours, one sitting" },
      { label: "Pass mark", value: "70% overall" },
      { label: "Code books", value: "CPT Professional, ICD-10-CM, HCPCS Level II (current year)" },
      { label: "Biggest section", value: "Surgery and modifiers, 22 questions" },
      { label: "Where", value: "Online with a live remote proctor or at a testing center" },
      { label: "Run by", value: "AAPC" },
    ],
    basedOn: "AAPC's Taking the COC exam page and COC certification page, checked November 2026",
    source: { name: "AAPC: Taking the COC exam", url: "https://www.aapc.com/certifications/coc/taking-the-coc-exam" },
  },
  lmrt: {
    answer:
      "The Limited Scope of Practice in Radiography exam is an ARRT exam given for state licensing agencies to people who will take x-rays of selected body parts without being full radiographers, such as limited x-ray machine operators in clinics and podiatry offices. It is delivered in modules: every candidate takes the Core module (100 scored questions plus 15 unscored, 1 hour 55 minutes) on patient care, radiation safety and image production, plus the procedure modules the state assigns: Chest (20 questions), Extremities (25), Skull/Sinuses (20), Spine (25) and Podiatric (20), each with 5 extra unscored questions. ARRT reports the number correct in each module to the state, and the state decides whether you pass. Passing is not an ARRT credential. It is taken at Pearson VUE test centers.",
    rows: [
      { label: "Core module", value: "100 scored + 15 pilot questions, 1 hr 55 min" },
      { label: "Core content", value: "Patient Care 18, Safety 40, Image Production 42" },
      { label: "Procedure modules", value: "Chest 20, Extremities 25, Skull/Sinuses 20, Spine 25, Podiatric 20 (each + 5 pilot)" },
      { label: "Which modules", value: "Core plus the modules your state assigns" },
      { label: "Scoring", value: "Number correct per module, sent to the state; the state sets the pass mark" },
      { label: "Where", value: "Pearson VUE test centers, no breaks between modules" },
      { label: "Given by", value: "ARRT, on behalf of state licensing agencies" },
    ],
    basedOn: "ARRT Limited Scope of Practice in Radiography content specifications (in effect January 1, 2023) and the 2026 Handbook for State Candidates, checked November 2026",
    source: { name: "ARRT: Examination content specifications", url: "https://www.arrt.org/Content-Specifications" },
  },
  cbcs: {
    answer:
      "The Certified Billing and Coding Specialist (CBCS) exam is the National Healthcareer Association's (NHA) certification exam for medical billing and coding specialists. NHA's test plan gives it 100 scored questions plus 25 unscored pretest questions, with 3 hours to finish. It is scored on a 200 to 500 scale and 390 passes, which is not a fixed percentage. The test plan, based on a 2020 job analysis, has four domains: Billing and Reimbursement 33 items, Coding and Coding Guidelines 32, Insurance Eligibility and Other Payer Requirements 20, and The Revenue Cycle and Regulatory Compliance 15. Since September 24, 2024 code books are not allowed; each coding question shows the information it needs. It is taken at a school, a PSI test center or by live remote proctoring.",
    rows: [
      { label: "Questions", value: "125 (100 scored, 25 pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Domains", value: "Billing and Reimbursement 33, Coding 32, Insurance Eligibility 20, Revenue Cycle and Compliance 15" },
      { label: "Code books", value: "Not allowed since September 24, 2024" },
      { label: "Eligibility", value: "Billing and coding program within 5 years, or diploma plus 1 year of supervised work in the last 3 years (or 2 in the last 5)" },
      { label: "Where", value: "School, PSI test center or live remote proctoring" },
      { label: "Retakes", value: "After 30 days; three attempts, then one year between attempts" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "NHA's CBCS test plan (2020 job analysis), CBCS FAQ (June 2025), certification page and Candidate Handbook (updated October 2026), checked November 2026",
    source: { name: "NHA: Billing and Coding Specialist (CBCS)", url: "https://www.nhanow.com/certifications/billing-coding" },
  },
  cpb: {
    answer:
      "The CPB exam is AAPC's certification test for professional medical billers. It has 135 multiple-choice questions in one 4-hour sitting, and you need 70 percent, at least 95 correct, to pass. You may bring the approved AMA CPT Professional Edition, ICD-10-CM and HCPCS Level II code books, and an on-screen calculator is provided. The questions cover seven domains: types of insurance (29), billing regulations (17), HIPAA and compliance (7), reimbursement and collections (19), claims and billing (19), coding (10) and case analysis with source documents such as claim forms, payment policies and appeal letters (34). You can take it at a testing center or at home with a live remote proctor.",
    rows: [
      { label: "Questions", value: "135 multiple choice" },
      { label: "Time", value: "4 hours, one sitting" },
      { label: "Pass mark", value: "70% (95 of 135)" },
      { label: "Code books", value: "CPT Professional, ICD-10-CM, HCPCS Level II" },
      { label: "Biggest domain", value: "Case analysis, 34 questions" },
      { label: "Where", value: "Testing center or live remote proctor" },
      { label: "Run by", value: "AAPC" },
    ],
    basedOn: "AAPC's Taking the CPB exam page, checked November 2026",
    source: { name: "AAPC: Taking the CPB exam", url: "https://www.aapc.com/certifications/cpb/taking-the-cpb-exam" },
  },
  ieplumbt2: {
    answer:
      "Phase 2 of the SOLAS National Plumbing Apprenticeship is the first off-the-job phase: 21 weeks in an Education and Training Board (ETB) training centre. It has four modules: Thermal Processes and Mild Steel Pipework, Domestic Hot and Cold Water Services, Central Heating, and Communications and Team Leadership. Apprentices are assessed by theory exams, practical assessments and skills demonstrations, set centrally by SOLAS, marked out of 100 by the training centre and graded fail, pass, merit or distinction. The SOLAS pass grade is 50%; an apprentice who falls short is referred and may sit again. SOLAS does not publish the number of questions or the time for each theory paper. The whole apprenticeship takes at least four years and leads to a Level 6 Advanced Certificate Craft - Plumbing.",
    rows: [
      { label: "Run by", value: "SOLAS, delivered in ETB training centres" },
      { label: "Phase 2 length", value: "21 weeks off the job" },
      { label: "Modules", value: "Thermal processes and mild steel pipework; domestic hot and cold water; central heating; communications and team leadership" },
      { label: "Assessment", value: "Theory exams, practical assessments and skills demonstrations" },
      { label: "Pass grade", value: "50% (graded fail, pass, merit or distinction)" },
      { label: "Question count and time", value: "Not published by SOLAS" },
      { label: "Award at the end", value: "Level 6 Advanced Certificate Craft - Plumbing" },
    ],
    basedOn: "the SOLAS plumbing programme brochure and the SOLAS Craft Apprenticeship Assessment Rules (2023), checked November 2026",
    source: { name: "SOLAS Craft Apprenticeship Assessment Rules", url: "https://www.solas.ie/f/70398/x/04d6f462bc/solas-craft-apprenticeship-assessment-rules-2023.pdf" },
  },
  trapper: {
    answer:
      "Trapper education is a course, not a single national exam. The Association of Fish and Wildlife Agencies (AFWA) runs the North American Trapper Education Program and publishes its manual, updated in 2022, so that state courses teach the same core content. Many states require first-time trappers to complete the course before buying a trapping license; each state runs its own course, often online followed by a field day, and sets its own test and passing score. The manual covers trapping's history and role, furbearer management, regulations, Best Management Practices, traps and equipment, selective water and land sets, cable devices, safety, running a trapline and handling fur.",
    rows: [
      { label: "Program", value: "North American Trapper Education Program (AFWA)" },
      { label: "Course text", value: "AFWA Trapper Education Manual (2022)" },
      { label: "Who requires it", value: "Many states, for first-time trappers; check your own" },
      { label: "Question count and pass mark", value: "Set by each state's course" },
      { label: "Formats", value: "Online course, classroom and field day, varying by state" },
      { label: "Covers", value: "Management, BMPs, traps, sets, cable devices, safety, fur handling" },
    ],
    basedOn: "the AFWA Trapper Education Manual (2022) and the AFWA trapping Best Management Practices, checked November 2026",
    source: { name: "Association of Fish and Wildlife Agencies", url: "https://www.fishwildlife.org/afwa-inspires/furbearer-management" },
  },
  cafsc: {
    answer:
      "In California you need a valid Firearm Safety Certificate (FSC) to buy or receive any firearm except an antique, unless you are exempt (Penal Code 31615). You earn it by passing a written test from the California Department of Justice, given by DOJ Certified Instructors, generally at licensed firearms dealers. The test has 30 true/false and multiple choice questions and you pass with 75%, 23 correct. If you fail, the same instructor can give you another version after 24 hours at no extra charge. The certificate is valid for five years, and you must be at least 18 to take the test. Everything on the test is in the DOJ Firearm Safety Certificate Study Guide. Before you take delivery of a firearm you also perform a safe handling demonstration with an instructor.",
    rows: [
      { label: "Questions", value: "30, true/false and multiple choice" },
      { label: "Pass mark", value: "75%, 23 of 30 correct" },
      { label: "Retake", value: "Another version after 24 hours, same instructor, no extra charge" },
      { label: "Valid for", value: "5 years from issue" },
      { label: "Minimum age", value: "18 to take the test" },
      { label: "Given by", value: "DOJ Certified Instructors, generally at licensed dealers" },
    ],
    basedOn: "the DOJ Firearm Safety Certificate page, its FSC FAQ and the Firearm Safety Certificate Study Guide (2025, revised June 2025), checked November 2026",
    source: { name: "California DOJ: Firearm Safety Certificate FAQ", url: "https://oag.ca.gov/firearms/fscfaqs" },
  },
  atvsafety: {
    answer:
      "ATV and snowmobile safety courses are run by each state, usually by its natural resources or parks agency, not as one national exam. Many states require young riders to pass a course before riding on public land or trails, and some require it of adults born after a set date; Minnesota, for example, requires an ATV safety certificate for anyone born after July 1, 1987, and Pennsylvania requires one for riders 8 to 15 off their family's land. Courses are online, in a classroom or hands-on with volunteer instructors, and each state sets its own written test and passing score (New York's snowmobile course asks for 75% on its final exam). Course outlines cover the machine and its controls, safety features, protective gear, riding skills, laws, loading and towing, ethics, hazards and the environment.",
    rows: [
      { label: "Who runs it", value: "Each state (usually the DNR or parks agency)" },
      { label: "Who must take it", value: "Varies by state; often youth riders, sometimes adults" },
      { label: "Question count and pass mark", value: "Set by each state's course" },
      { label: "Formats", value: "Online, classroom or hands-on class" },
      { label: "Machine standards", value: "CPSC youth ATV categories by age (Y-6+, Y-10+, Y-12+, T)" },
      { label: "Covers", value: "Machine, gear, riding skills, hills, laws, ethics, ice and trailering" },
    ],
    basedOn: "Minnesota Rules 6102.0070 and 6100.5500, the NY State Parks snowmobile safety course guide (revised August 2024), CPSC's ATV safety pages and Pennsylvania DCNR's ATV safety page, checked November 2026",
    source: { name: "Minnesota DNR: ATV safety training", url: "https://www.dnr.state.mn.us/safety/vehicle/atv/index.html" },
  },
  bowhunter: {
    answer:
      "Bowhunter education is a course, not a single national exam. The National Bowhunter Education Foundation (NBEF) runs the International Bowhunter Education Program, which follows the IHEA-USA bowhunter education standards and is offered in every US state and Canadian province, online or in classes led mostly by volunteer instructors. Some states and provinces require the course before you can bowhunt or get a bowhunting license, so check your own. Each state sets its own course test, number of questions and passing score. The standards cover bow and arrow equipment, crossbows, archery and tree stand safety, shooting skills and distance judging, shot placement, game recovery, ethics and conservation.",
    rows: [
      { label: "Program", value: "International Bowhunter Education Program (NBEF)" },
      { label: "Content standard", value: "IHEA-USA bowhunter education standards" },
      { label: "Who requires it", value: "Some states and provinces; check your own" },
      { label: "Question count and pass mark", value: "Set by each state's course" },
      { label: "Formats", value: "Online course or instructor-led class" },
      { label: "Covers", value: "Equipment, crossbows, tree stands, shot placement, recovery, ethics" },
    ],
    basedOn: "the IHEA-USA bowhunter education standards (hosted by NBEF) and the NBEF-approved course study guide, checked November 2026",
    source: { name: "National Bowhunter Education Foundation", url: "https://nbef.org/" },
  },
  pesticide: {
    answer:
      "Anyone who uses or supervises restricted use pesticides in the US must be certified by a state, tribe or federal agency under 40 CFR 171. Commercial applicators pass a written core exam on the general standards every applicator needs (label comprehension, safety, the environment, pests, pesticides, equipment, application methods, laws, supervising noncertified applicators and professionalism) plus an exam for each category of work; private applicators, who produce agricultural commodities, are certified to a similar general standard. Federal rules require the exam to be written and proctored, with photo ID (government-issued or another form the agency accepts) and only reference materials the agency approves, and commercial applicators must be at least 18. Each certifying authority sets its own question count, time limit and passing score. Certification lasts at most five years before recertification by exam or continuing education.",
    rows: [
      { label: "Who sets the exam", value: "Your state, tribal or federal certifying authority" },
      { label: "Exam rules", value: "Written, proctored, photo ID required (40 CFR 171.103)" },
      { label: "Minimum age", value: "18 for commercial applicators" },
      { label: "Question count and pass mark", value: "Set by each certifying authority" },
      { label: "Certification length", value: "5 years at most" },
      { label: "Covers", value: "Labels, laws, IPM, formulations, toxicity, PPE, environment, storage, calibration" },
    ],
    basedOn: "40 CFR 171 (Certification of Pesticide Applicators, 2017 revision) and the National Pesticide Applicator Certification Core Manual, checked November 2026",
    source: { name: "US EPA certification standards", url: "https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators" },
  },
  backflow: {
    answer:
      "Water suppliers and states require backflow prevention assemblies, such as reduced pressure principle assemblies, double checks and pressure vacuum breakers, to be tested by a certified backflow tester. ASSE International certifies testers under its 5110 standard: a candidate completes a tester course built on ASSE's 14 instructional objectives, then sits a written exam and a practical exam on real assemblies. ASSE's written exam instructions allow 2 hours, closed book with no notes or references, a calculator for math questions, one correct or best answer per question, grading by ASSE, and a passing score of 70% or better. ASSE does not publish the number of questions. California's State Water Resources Control Board recognized ASSE 5110 in June 2025. Many programs accept other certifications too, such as ABPA's, so check which your water supplier or state accepts.",
    rows: [
      { label: "Written exam time", value: "2 hours" },
      { label: "Book rule", value: "Closed book; calculator allowed" },
      { label: "Passing score", value: "70% or better" },
      { label: "Practical exam", value: "Yes, field tests on real assemblies" },
      { label: "Graded by", value: "ASSE International" },
      { label: "Covers", value: "Cross-connections, hydraulics, assemblies, test kits, test procedures, troubleshooting, safety" },
    ],
    basedOn: "ASSE's tester course objectives and written exam instructions, checked November 2026",
    source: { name: "ASSE backflow instructor guide", url: "https://asse-plumbing.org/personnel-certification/backflow-prevention/guidelines-and-forms/asse-backflow-instructor-guide" },
  },
  r410a: {
    answer:
      "The R-410A Safety Certification is a specialty certification offered by the ESCO Institute, from the AC&R Safety Coalition program. ESCO describes it as a 50-question exam covering proper safety, handling and application of R-410A refrigerant systems, and persons who pass receive a certificate and an AC&R Safety Coalition R-410A patch. ESCO's training manual covers servicing R-410A and R-407C systems, the R-22 phase-out, refrigerant and oil applications, service techniques and safe handling. ESCO does not publish a time limit or passing score for this exam on its program pages. It does not replace EPA Section 608 certification, which federal law requires to buy and handle R-410A for stationary equipment.",
    rows: [
      { label: "Questions", value: "50" },
      { label: "Covers", value: "Proper safety, handling and application of R-410A" },
      { label: "Passing score", value: "Not published by ESCO; Tigertest uses 70% as a readiness line" },
      { label: "On passing", value: "Certificate and AC&R Safety Coalition R-410A patch" },
      { label: "Prerequisite", value: "None listed" },
      { label: "Offered by", value: "ESCO Institute (HVAC Excellence)" },
    ],
    basedOn: "ESCO Institute's R-410A Safety & Training and Specialty Certifications pages, checked November 2026",
    source: { name: "ESCO Institute R-410A program", url: "https://www.escogroup.org/Training/R410A.aspx" },
  },
  waterop: {
    answer:
      "The Water Treatment Operator Class I exam is the entry-level certification exam for drinking water treatment plant operators. Most US states certify operators themselves, and many use the standardized exam from Water Professionals International (WPI, formerly the Association of Boards of Certification, ABC). WPI's 2025 Need-to-Know Criteria give it 100 scored questions plus up to 10 unscored pre-test questions: Treatment Process 31, Equipment Operation and Maintenance 26, Laboratory Analysis 16, Source Water Characteristics 15, and Security, Safety, and Administrative Procedures 12. About 10% are calculations, printed in US and metric units, and WPI's formula/conversion table is provided. The pass mark, time limit and class names are set by each state; North Carolina, for example, requires 70 percent.",
    rows: [
      { label: "Questions", value: "100 scored + up to 10 unscored pre-test (WPI standardized exam)" },
      { label: "Weights", value: "Treatment 31, Equipment 26, Lab 16, Source water 15, Safety and admin 12" },
      { label: "Calculations", value: "About 10%, with WPI's formula/conversion table provided" },
      { label: "Passing score", value: "Set by each state (70% in North Carolina and many others)" },
      { label: "Given by", value: "State operator certification programs" },
      { label: "Class names", value: "Vary by state (Class I, Grade 1, Class D and others)" },
    ],
    basedOn: "WPI's Water Treatment Operator Class I Need-to-Know Criteria (2025) and Formula/Conversion Table (2024), and North Carolina DEQ's operator FAQ, checked November 2026",
    source: { name: "WPI Water Treatment Class I Need-to-Know Criteria (PDF, hosted by ADEM)", url: "https://adem.alabama.gov/sites/default/files/2025-08/NTK%20WT2.pdf" },
  },
  wastewaterop: {
    answer:
      "The Wastewater Treatment Operator Class I exam is the entry-level certification exam for wastewater treatment plant operators. Most US states certify operators themselves, and many use the standardized exam from Water Professionals International (WPI, formerly the Association of Boards of Certification, ABC). WPI's 2025 Need-to-Know Criteria give it 100 scored questions plus up to 10 unscored pre-test questions: Equipment Evaluation, Maintenance and/or Operation 39, Treatment Process Evaluation and Adjustment 38, Laboratory Analysis 10, and Security, Safety, and Administrative Procedures 13. About 10% are calculations, printed in US and metric units, with WPI's formula/conversion table provided. WPI reports a scaled score, and 70 scaled score units passes on its 2025 exams (not the same as 70% correct). Time limits and class names vary by state, and states that write their own exams set their own pass marks.",
    rows: [
      { label: "Questions", value: "100 scored + up to 10 unscored pre-test (WPI standardized exam)" },
      { label: "Weights", value: "Equipment 39, Treatment process 38, Safety and admin 13, Lab 10" },
      { label: "Calculations", value: "About 10%, with WPI's formula/conversion table provided" },
      { label: "Passing score", value: "70 scaled score units on WPI's 2025 exams (not 70% correct); states with their own exams set their own" },
      { label: "Given by", value: "State operator certification programs" },
      { label: "Class names", value: "Vary by state (Class I, Grade 1, Class D and others)" },
    ],
    basedOn: "WPI's Wastewater Treatment Operator Class I Need-to-Know Criteria (2025) and Formula/Conversion Table, and Oregon DEQ's 2025 exam fact sheet, checked November 2026",
    source: { name: "WPI Wastewater Treatment Class I Need-to-Know Criteria (PDF, hosted by ADEM)", url: "https://adem.alabama.gov/sites/default/files/2025-08/NTK%20WWT1.pdf" },
  },
  natecore: {
    answer:
      "The NATE Core exam is the knowledge exam from North American Technician Excellence (NATE) that tests an HVACR technician's general knowledge, construction knowledge and HVACR knowledge in safety, tools, basic construction, basic science, achieving desired conditions, taking measurements and basic electricity. NATE says it is a requirement for most installation or service specialty certifications. It has 50 questions, is closed book with a 1.5 hour time limit, and is scored pass/fail; NATE sets the passing score through a Passing Score Study and does not publish a percentage. On the traditional pathway a technician passes the Core exam and a 100-question Specialty exam. NATE certifications are renewed every two years.",
    rows: [
      { label: "Questions", value: "50" },
      { label: "Time limit", value: "1.5 hours, closed book" },
      { label: "Scoring", value: "Pass/fail; no percentage published (Tigertest uses 70% as a readiness line)" },
      { label: "Weights", value: "Electricity 26%, Safety 18%, Measurements 14%, Desired Conditions 14%, Tools 10%, Basic Science 10%, Construction 8%" },
      { label: "Needed for", value: "Most NATE installation or service specialty certifications" },
      { label: "Renewal", value: "Every two years (16 continuing education hours or a Specialty retake)" },
    ],
    basedOn: "NATE's Core exam KATE, Traditional Pathway and Recertification FAQ pages, checked November 2026",
    source: { name: "NATE Core exam KATE (PDF)", url: "https://natex.org/wp-content/uploads/2022/06/Core-KATE-Final.pdf" },
  },
  hvacjourney: {
    answer:
      "The HVAC or mechanical journeyman exam is the written exam a state or city gives before it licenses a journeyman to install and service heating, ventilation, air conditioning and refrigeration systems under a licensed contractor. There is no national exam: each board sets its own, usually through PSI, Prometric or ICC, and most are open book on the International Mechanical Code edition it has adopted, often with the Fuel Gas Code. Maryland's HVACR Journeyman exam, for example, is 100 questions in 240 minutes with 70% to pass and covers electrical, piping, refrigeration, heating, air distribution and safety. ICC's current model code is the 2024 IMC; many boards still use the 2018 or 2021 edition.",
    rows: [
      { label: "Questions", value: "Varies by state (Maryland HVACR Journeyman: 100)" },
      { label: "Time", value: "Varies (Maryland: 240 minutes)" },
      { label: "Passing score", value: "Varies, often 70%" },
      { label: "Format", value: "Usually open book on the adopted IMC edition" },
      { label: "Current model code", value: "2024 International Mechanical Code and Fuel Gas Code" },
      { label: "Given by", value: "State and city licensing boards via PSI, Prometric or ICC" },
    ],
    basedOn: "The 2024 IMC and IFGC on ICC's free public-access site and Maryland's PSI HVACR candidate bulletin (updated 9/1/2024), checked November 2026",
    source: { name: "Maryland HVACR candidate information bulletin (PSI)", url: "https://dllr.state.md.us/LICENSE/hvacr/hvacrcandidateinfobulletin.pdf" },
  },
  plumberjourney: {
    answer:
      "The journeyman plumber exam is the written exam a state, county or city requires before it licenses a journeyman plumber, who then works under a master plumber or licensed contractor. There is no national license: each jurisdiction picks its exam. Many that have adopted the International Plumbing Code accept the International Code Council's National Journeyman Plumber exam, given by Pearson VUE: 70 multiple-choice questions in 4 hours, open book on the 2021 IPC, with general regulations 40%, fixtures 17%, water supply 14%, sanitary drainage 13%, vents 7%, traps and interceptors 7% and storm drainage 2%. From December 1, 2026 ICC offers it with a 70% or a 75% passing score and the jurisdiction says which it requires. Other states write their own exam, and some test the Uniform Plumbing Code instead.",
    rows: [
      { label: "Questions", value: "70 multiple choice (ICC National Journeyman Plumber)" },
      { label: "Time", value: "4 hours" },
      { label: "Passing score", value: "70% or 75%, set by the jurisdiction" },
      { label: "Format", value: "Open book, on computer at Pearson VUE" },
      { label: "Reference", value: "2021 International Plumbing Code (2015 and 2018 versions also offered)" },
      { label: "Retake", value: "10-day wait after a failed attempt" },
      { label: "Given by", value: "International Code Council via Pearson VUE, for the jurisdictions that accept it" },
    ],
    basedOn: "ICC's 2021 National Contractor/Trades Examination Information Bulletin (published October 12, 2026), checked November 2026",
    source: { name: "ICC National Contractor/Trades Examination Information Bulletin (2021 codes)", url: "https://www.iccsafe.org/wp-content/uploads/2021-National_Contractor_Bulletin.pdf" },
  },
  contractorlaw: {
    answer:
      "The contractor Business and Law exam is the business part of the licensing exam that many state contractor boards require, often next to a trade exam. Each state writes and runs its own, usually through PSI or Prometric, and many base it on a state edition of the NASCLA Contractors Guide to Business, Law and Project Management. Georgia's is 50 questions in 120 minutes with 70 percent to pass and open book; Hawaii's is 80 questions in 180 minutes with 75 percent to pass, closed book. Topics include licensing, estimating and bidding, financial management, tax and labor law, contracts, project management and liens, risk management and safety.",
    rows: [
      { label: "Questions", value: "Varies by state (Georgia 50, Hawaii 80)" },
      { label: "Time", value: "Varies (Georgia 120 min, Hawaii 180 min)" },
      { label: "Passing score", value: "Varies (Georgia 70%, Hawaii 75%)" },
      { label: "Format", value: "Open or closed book, set by each state" },
      { label: "Reference", value: "Often a state edition of the NASCLA Contractors Guide" },
      { label: "Given by", value: "State contractor boards via PSI or Prometric" },
    ],
    basedOn: "PSI candidate bulletins for the Georgia (April 2025) and Hawaii (January 2026) Business and Law exams, checked November 2026",
    source: { name: "PSI: Georgia contractor candidate information bulletin", url: "https://test-takers.psiexams.com/api/content/bulletin/972" },
  },
  danbice: {
    answer:
      "The Infection Control (ICE) exam is the Dental Assisting National Board's (DANB) test of the infection prevention and control knowledge dental assistants need. It is one of the component exams of DANB's CDA, NELDA and COA certifications, and there are no eligibility requirements. It has 75 multiple-choice questions in 60 minutes, given by computer adaptive testing at a test center or by remote online proctoring, and is scored on a 100 to 900 scale with 400 to pass.",
    rows: [
      { label: "Questions", value: "75 multiple choice" },
      { label: "Time", value: "60 minutes" },
      { label: "Passing score", value: "400 on a 100 to 900 scaled score" },
      { label: "Content", value: "Disease transmission 20%, cross-contamination 34%, instrument processing 26%, occupational safety 20%" },
      { label: "Format", value: "Computer adaptive" },
      { label: "Where", value: "Test center or remote online proctoring" },
      { label: "Languages", value: "English, Spanish and Vietnamese" },
      { label: "Eligibility", value: "None" },
      { label: "Retakes", value: "No limit; reapply and pay the full fee each time" },
      { label: "Given by", value: "Dental Assisting National Board (DANB)" },
    ],
    basedOn: "DANB's ICE Exam Outline and References (effective March 12, 2025), 2026 ICE Application Packet and 2026 Candidate Handbook, checked November 2026",
    source: { name: "DANB: Infection Control (ICE) exam", url: "https://www.danb.org/exams/exam/ice" },
  },
  danbrhs: {
    answer:
      "The Radiation Health and Safety (RHS) exam is the Dental Assisting National Board's (DANB) test of the knowledge dental assistants need to take dental radiographs safely. Many states recognize or require it before an assistant may expose radiographs, and it is one of the component exams of DANB's CDA and NELDA certifications. It has 75 multiple-choice questions in 60 minutes, given by computer adaptive testing at a test center or by remote online proctoring, in English or Spanish. DANB's outline, effective March 12, 2025, weights it as purpose and technique 50%, radiation characteristics and protection 25%, and infection prevention and control 25%, and it covers digital radiography only. Scores run from 100 to 900 and 400 passes, which is not a percentage. There are no eligibility requirements.",
    rows: [
      { label: "Questions", value: "75 multiple choice" },
      { label: "Time", value: "60 minutes" },
      { label: "Passing score", value: "400 on a 100 to 900 scaled score" },
      { label: "Content", value: "Purpose and technique 50%, radiation protection 25%, infection control 25%" },
      { label: "Format", value: "Computer adaptive; digital radiography only" },
      { label: "Where", value: "Test center or remote online proctoring" },
      { label: "Languages", value: "English and Spanish" },
      { label: "Eligibility", value: "None" },
      { label: "Retakes", value: "No limit; reapply and pay the full fee each time" },
      { label: "Given by", value: "Dental Assisting National Board (DANB)" },
    ],
    basedOn: "DANB's RHS exam page, RHS Exam Outline and References (effective March 12, 2025) and 2026 Candidate Handbook, checked November 2026",
    source: { name: "DANB: Radiation Health and Safety (RHS) exam", url: "https://www.danb.org/exams/exam/rhs" },
  },
  cnor: {
    answer:
      "The CNOR exam is the Competency & Credentialing Institute's (CCI) certification for perioperative registered nurses. It has 200 multiple-choice questions, 185 scored and 15 unscored pretest questions, with 3 hours 45 minutes to finish, at PSI test centers or by remote proctoring. The largest subject area is patient care and safety (25%), then infection prevention and control (16%), pre/postoperative assessment and diagnosis (15%), communication and documentation (11%), emergency situations (10%), management of personnel, services and materials (9%), plan of care (8%) and professional accountabilities (6%). Scores are scaled from 200 to 800 and 620 passes, which is not a percentage. Candidates need a current RN license and 2 years and 2,400 hours of perioperative experience, at least 1,200 of them intraoperative. CCI plans new CNOR exam content with six areas in 2027.",
    rows: [
      { label: "Questions", value: "200 (185 scored, 15 pretest)" },
      { label: "Time", value: "3 hours 45 minutes" },
      { label: "Passing score", value: "620 on a 200 to 800 scale" },
      { label: "Largest area", value: "Patient care and safety, 25%" },
      { label: "Eligibility", value: "RN license, 2 years and 2,400 perioperative hours (1,200 intraoperative)" },
      { label: "Where", value: "PSI test centers or remote proctoring" },
      { label: "Valid for", value: "5 years" },
      { label: "Upcoming change", value: "New six-area content outline in 2027" },
      { label: "Given by", value: "Competency & Credentialing Institute (CCI)" },
    ],
    basedOn: "CCI's CNOR page, CNOR Candidate Handbook (updated May 2026) and Task & Knowledge Statements (December 2023), checked November 2026",
    source: { name: "CCI: Certified Perioperative Nurse (CNOR)", url: "https://www.cc-institute.org/cnor/" },
  },
  crat: {
    answer:
      "The Certified Rhythm Analysis Technician (CRAT) exam is Cardiovascular Credentialing International's (CCI) credential for monitor and telemetry technicians who watch and interpret heart rhythms. It is a two-hour computer-based exam of 130 questions, 110 scored and 20 unscored, taken at Pearson VUE test centers. For exams after July 1, 2023 CCI weights it as analyzing abnormal rhythms 60%, analyzing normal rhythms 16%, initiating cardiac monitoring services 9%, administering cardiac tests 9% and processing test findings 6%. Scores run from 0 to 900 and 650 passes, which is not a percentage. Applicants need a high school diploma or GED plus a cardiovascular or allied health program, related work experience, or a science or health degree.",
    rows: [
      { label: "Questions", value: "130 (110 scored, 20 unscored)" },
      { label: "Time", value: "2 hours (1 hour 50 minutes for questions)" },
      { label: "Passing score", value: "650 on a 0 to 900 scale" },
      { label: "Largest area", value: "Analyzing abnormal rhythms, 60%" },
      { label: "Item types", value: "Single answer, multiple response, hot spot, drag and place" },
      { label: "Eligibility", value: "Diploma or GED plus a program, related work or a science degree" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Renewal", value: "Every 3 years with 16 CEUs after the first renewal" },
      { label: "Given by", value: "Cardiovascular Credentialing International (CCI)" },
    ],
    basedOn: "CCI's CRAT credential page and CRAT Examination Overview (June 2022, matrix for exams after July 1, 2023), checked November 2026",
    source: { name: "CCI: Certified Rhythm Analysis Technician (CRAT)", url: "https://cci-online.org/credentials/certified-rhythm-analysis-technician/" },
  },
  cct: {
    answer:
      "The Certified Cardiographic Technician (CCT) exam is Cardiovascular Credentialing International's (CCI) credential for ECG, Holter and stress test technicians. It is a two-hour computer-based exam of 130 questions, 110 scored and 20 unscored, taken at Pearson VUE test centers. CCI weights it as rhythm analysis 40%, analyzing the 12-lead ECG 22%, performing the resting ECG 14%, pre-procedural activities 10%, stress tests 10% and ambulatory monitoring 4%. Scores run from 0 to 900 and 650 passes, which is not a percentage. Applicants need a high school diploma or GED plus a cardiovascular or allied health program, related work experience, or a science or health degree.",
    rows: [
      { label: "Questions", value: "130 (110 scored, 20 unscored)" },
      { label: "Time", value: "2 hours (1 hour 50 minutes for questions)" },
      { label: "Passing score", value: "650 on a 0 to 900 scale" },
      { label: "Largest area", value: "Rhythm analysis, 40%" },
      { label: "Item types", value: "Single answer, multiple response, hot spot, drag and place" },
      { label: "Eligibility", value: "Diploma or GED plus a program, related work or a science degree" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Renewal", value: "Every 3 years with 16 CEUs after the first renewal" },
      { label: "Given by", value: "Cardiovascular Credentialing International (CCI)" },
    ],
    basedOn: "CCI's CCT credential page and CCT Examination Overview (June 2022), checked November 2026",
    source: { name: "CCI: Certified Cardiographic Technician (CCT)", url: "https://cci-online.org/credentials/certified-cardiographic-technician/" },
  },
  acls: {
    answer:
      "ACLS (Advanced Cardiovascular Life Support) is the American Heart Association course for health care professionals who manage adult cardiac arrest and other cardiovascular emergencies. The instructor-led course ends with a proctored written exam, usually taken online, and the AHA's 2025 ACLS course orientation says students must pass it with a minimum score of 84%. Before class, students must also pass a precourse self-assessment with at least 70%. In the HeartCode blended course the cognitive assessment is part of the online portion instead. Skills, including a megacode, are tested separately. The 2025 course follows the 2025 AHA Guidelines for CPR and Emergency Cardiovascular Care, published in October 2025.",
    rows: [
      { label: "Passing score", value: "84% on the course exam" },
      { label: "Precourse self-assessment", value: "At least 70% before class" },
      { label: "Exam format", value: "Proctored, usually online, at the end of the course" },
      { label: "Course formats", value: "Instructor-led, HeartCode blended learning, RQI" },
      { label: "Science", value: "2025 AHA Guidelines for CPR and ECC (October 2025)" },
      { label: "Skills testing", value: "Separate, including a megacode" },
      { label: "Given by", value: "American Heart Association training centers" },
    ],
    basedOn: "The AHA's 2025 ACLS Product and Course Orientation and the 2025 Guidelines highlights, checked November 2026",
    source: { name: "AHA: 2025 ACLS Product and Course Orientation", url: "https://www.heart.org/-/media/4700782A8F784D86BC7B41D5A2016E2F.pdf" },
  },
  pals: {
    answer:
      "PALS (Pediatric Advanced Life Support) is the American Heart Association course for health care professionals who direct or manage respiratory emergencies, shock and cardiopulmonary arrest in infants and children. The AHA's PALS course FAQ lists completion of an open-resource written exam with a minimum score of 84%, and every student must score at least 70% on a mandatory precourse self-assessment before class. Skills and simulated cases are tested separately. The 2025 course follows the 2025 AHA and American Academy of Pediatrics Guidelines for CPR and Emergency Cardiovascular Care, published in October 2025, and leads to a two-year course completion card.",
    rows: [
      { label: "Passing score", value: "84% on the open-resource written exam" },
      { label: "Precourse self-assessment", value: "At least 70% before class" },
      { label: "Course formats", value: "Instructor-led, HeartCode blended learning, RQI" },
      { label: "Completion card", value: "Valid for two years" },
      { label: "Science", value: "2025 AHA and AAP Guidelines for CPR and ECC (October 2025)" },
      { label: "Skills testing", value: "Separate, with simulated case scenarios" },
      { label: "Given by", value: "American Heart Association training centers" },
    ],
    basedOn: "The AHA's PALS Provider Course FAQ and training memo, the 2025 PALS product sheet and the 2025 Guidelines highlights, checked November 2026",
    source: { name: "AHA: PALS Provider Course FAQ", url: "https://www.heart.org/-/media/CPR-Files/Course-FAQs/2020-Course-FAQs/2020-PALS-ILT-FAQ_102120.pdf" },
  },
  excpt: {
    answer:
      "The ExCPT (Exam for the Certification of Pharmacy Technicians) is the National Healthcareer Association's (NHA) exam for the Certified Pharmacy Technician (CPhT) credential. NHA's test plan, from a 2023 job analysis and used for exams from July 9, 2025, gives it 100 scored questions plus 20 unscored pretest questions, with 2 hours 10 minutes to finish. Of the scored questions, 15 cover the technician's role and practice, 15 pharmacy law (9 federal requirements, 6 controlled substances), 13 drugs and drug therapy, 43 the dispensing process (13 prescription intake, 13 dispensing, 7 calculations, 10 compounding and repackaging) and 14 medication safety and quality assurance. It is scored on a 200 to 500 scale and 390 passes, which is not a fixed percentage. It is taken at a PSI testing center or by live remote proctoring.",
    rows: [
      { label: "Questions", value: "120 (100 scored, 20 pretest)" },
      { label: "Time", value: "2 hours 10 minutes" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Largest domain", value: "Dispensing process, 43 of 100" },
      { label: "Current plan", value: "2023 job analysis, exams from July 9, 2025" },
      { label: "Eligibility", value: "Training program within 5 years, or 1 year (1,200 hours) of supervised work in the last 3 years" },
      { label: "Where", value: "PSI testing center or live remote proctoring" },
      { label: "Renewal", value: "Every 2 years, 20 CE credits (1 law, 1 patient safety)" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "NHA's ExCPT test plan (2023 job analysis), CPhT certification page and 2024 pass rate report, checked November 2026",
    source: { name: "NHA: Certified Pharmacy Technician (CPhT)", url: "https://www.nhanow.com/certification/nha-certifications/certified-pharmacy-technician-(cpht)" },
  },
  ea3: {
    answer:
      "The Special Enrollment Examination (SEE) is the IRS exam for becoming an enrolled agent, a tax practitioner who can represent taxpayers before the IRS. Part 3 covers representation, practices and procedures. Each of the three parts has 100 multiple-choice questions, 85 scored and 15 unscored, in 3.5 hours, and results are scaled from 200 to 800 with 500 to pass, which is not a fixed percentage. Part 3's four domains are practices and procedures (26 scored questions), representation before the IRS (25), specific areas of representation (20) and the filing process (14). For exams from July 1, 2026 to February 28, 2027, questions follow the Code, regulations and IRS forms and publications as amended through December 31, 2025, and the bulletin names Treasury Department Circular 230 as a study source.",
    rows: [
      { label: "Questions", value: "100 (85 scored, 15 unscored)" },
      { label: "Time", value: "3.5 hours" },
      { label: "Passing score", value: "500 on a 200 to 800 scale" },
      { label: "Rules tested", value: "Law as of December 31, 2025, for July 1, 2026 to February 28, 2027" },
      { label: "Largest domains", value: "Practices and procedures 26, representation 25" },
      { label: "Where", value: "PSI test center or remote proctoring, both in the U.S.; international testing delayed" },
      { label: "Attempts", value: "Up to four per part each testing window" },
      { label: "Passed parts", value: "Carry over for three years" },
      { label: "Given by", value: "PSI for the IRS" },
    ],
    basedOn: "the PSI Candidate Information Bulletin for the IRS SEE (revised October 9, 2026) and the IRS enrolled agent FAQs, checked November 2026",
    source: { name: "IRS: Enrolled agents frequently asked questions", url: "https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions" },
  },
  ea2: {
    answer:
      "The Special Enrollment Examination (SEE) is the IRS exam for becoming an enrolled agent, a tax practitioner who can represent taxpayers before the IRS. Part 2 covers businesses. Each of the three parts has 100 multiple-choice questions, 85 scored and 15 unscored, in 3.5 hours, and results are scaled from 200 to 800 with 500 to pass, which is not a fixed percentage. Part 2's three domains are business entities and considerations (30 scored questions), business tax preparation (37) and specialized returns and taxpayers (18). For exams from July 1, 2026 to February 28, 2027, questions follow tax law as amended through December 31, 2025 and relate to calendar year 2025.",
    rows: [
      { label: "Questions", value: "100 (85 scored, 15 unscored)" },
      { label: "Time", value: "3.5 hours" },
      { label: "Passing score", value: "500 on a 200 to 800 scale" },
      { label: "Tax year tested", value: "2025, for July 1, 2026 to February 28, 2027" },
      { label: "Largest domain", value: "Business tax preparation, 37 scored questions" },
      { label: "Where", value: "PSI test center or remote proctoring, both in the U.S.; international testing delayed" },
      { label: "Attempts", value: "Up to four per part each testing window" },
      { label: "Passed parts", value: "Carry over for three years" },
      { label: "Given by", value: "PSI for the IRS" },
    ],
    basedOn: "the PSI Candidate Information Bulletin for the IRS SEE (revised October 9, 2026) and the IRS enrolled agent FAQs, checked November 2026",
    source: { name: "IRS: Enrolled agents frequently asked questions", url: "https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions" },
  },
  linuxplus: {
    answer:
      "The CompTIA Linux+ exam (XK0-006) has a maximum of 90 questions in 90 minutes, multiple choice and performance-based, and you need 720 on a 100 to 900 scale to pass. It covers System Management 23%, Services and User Management 20%, Security 18%, Automation, Orchestration, and Scripting 17% and Troubleshooting 22%. XK0-006 launched on July 15, 2025, and the English XK0-005 exam retired on January 13, 2026.",
    rows: [
      { label: "Questions", value: "Up to 90" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "720 on a 100 to 900 scale" },
      { label: "Exam code", value: "XK0-006 (replaced XK0-005)" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA Linux+ XK0-006 exam objectives (Document Version 5.0)",
    source: { name: "CompTIA", url: "https://www.comptia.org/en-us/certifications/linux/" },
  },
  nailtech: {
    answer:
      "Most US states license nail technicians (called manicurists in some states) and require a written theory exam and usually a practical exam. Many state boards use the NIC National Nail Technology Theory Examination, developed by the National-Interstate Council of State Boards of Cosmetology. It has 110 multiple-choice questions, 100 of them scored, in 90 minutes, each with four options and one correct answer. The outline weights infection control and safety 15 percent, anatomy and physiology 15 percent, chemistry of nail products 10 percent, pre-service 5 percent, nail service tools 13 percent, manicure and pedicure services 18 percent, nail enhancement services 20 percent and post-service 4 percent. Each state board sets its passing score; many use 75. Training hours, fees and the practical exam vary by state, and some states use a different exam provider.",
    rows: [
      { label: "Questions", value: "110 (100 scored), four options each" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "Set by each board; 75 in many states (e.g. South Carolina)" },
      { label: "Largest area", value: "Nail enhancement services, 20%" },
      { label: "Also required", value: "Usually a practical exam (varies by state)" },
      { label: "Developed by", value: "NIC (National-Interstate Council of State Boards of Cosmetology)" },
    ],
    basedOn: "the NIC National Nail Technology Theory Examination candidate information bulletin, effective September 1, 2025 (revised March 1, 2026), checked November 2026",
    source: { name: "NIC Nail Technology Theory CIB", url: "https://prov-testing.github.io/nic_cib/nail_technology_national_theory_english.html" },
  },
  frvtc: {
  "answer": "France's VTC chauffeur theory examination has seven weighted subjects, with 91 multiple-choice questions and 16 short written answers over 230 minutes. Eligibility for the separate practical assessment requires a weighted average of at least 10/20 and at least 6/20 in every subject except English, which requires 4/20. The practical assessment includes at least 20 minutes of driving and requires 12/20.",
  "rows": [
    {
      "label": "Official theory",
      "value": "7 subjects; 91 QCM and 16 short answers"
    },
    {
      "label": "Official theory time",
      "value": "230 minutes"
    },
    {
      "label": "Theory threshold",
      "value": "Weighted average 10/20 plus subject minima of 6/20 (English 4/20)"
    },
    {
      "label": "Language",
      "value": "French, with English at CEFR A2"
    },
    {
      "label": "Separate practical assessment",
      "value": "At least 20 minutes of driving; 12/20 required"
    },
    {
      "label": "Practice target",
      "value": "70% (35/50); editorial study target, not an official score conversion"
    }
  ],
  "basedOn": "Consolidated 6 April 2017 order and Annex I, including the 2024 syllabus addition; current primary transport, road and business sources checked November 17, 2026",
  "source": {
    "name": "Légifrance: VTC examination order",
    "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034379046"
  },
  "tigertest": "200 original French-language questions in four shorter 50-question tests. Free to start. Each item has one correct answer out of four. Written production, spelling assessment, official weighted section scoring, oral interaction and practical driving are not reproduced. Model language review only."
},
  cdm: {
    answer: "The CBDM CDM, CFPP exam has 160 multiple-choice questions in three hours: 140 scored and 20 unscored pretest items. Its five domains are nutrition, foodservice, personnel and communications, sanitation and safety, and business operations.",
    rows: [
      { label: "Questions", value: "160 total; 140 scored and 20 pretest" },
      { label: "Time", value: "180 minutes" },
      { label: "Passing score", value: "CBDM-set cut score; historically about 70% of scored items" },
      { label: "Delivery", value: "Computer-based through PSI" },
      { label: "Practice target", value: "70% on these shorter 50-question tests" },
    ],
    basedOn: "CBDM content outline effective March 1, 2025; CBDM 2025 practice standards and FDA Food Code 2022. Sources checked November 17, 2026.",
    source: { name: "CBDM official exam FAQ and scoring", url: "https://www.cbdmonline.org/exam-prep/credentialing-exam-faq" },
    tigertest: "200 original questions in five topic sets and four 50-question tests. Focused study, not a full-length simulation or exhaustive textbook replacement. Free to start; later steps require Premium.",
  },

  zafirearm: {
  "answer": "South African firearm competency involves prescribed legal knowledge and practical training through an accredited provider, followed by the SAPS competency process and the appropriate firearm licence. This independent practice focuses on Firearms Control Act knowledge associated with SAQA Unit Standard 117705. It does not award credits, practical proficiency, a competency certificate or a firearm licence.",
  "rows": [
    {
      "label": "Knowledge scope",
      "value": "Unit Standard 117705: Firearms Control Act and relevant regulations"
    },
    {
      "label": "This practice",
      "value": "200 original questions; four 50-question tests"
    },
    {
      "label": "Question weights",
      "value": "Editorial topic balance, not an official blueprint"
    },
    {
      "label": "Study target",
      "value": "70%; not a provider pass requirement"
    },
    {
      "label": "Separate requirements",
      "value": "Accredited training, practical assessment, SAPS competency and licensing"
    },
    {
      "label": "Language",
      "value": "English legal knowledge practice"
    }
  ],
  "basedOn": "SAQA 117705 and current PFTC quality-assurance listing; Firearms Control Act with enacted amendments and Firearms Control Regulations, checked November 17, 2026",
  "source": {
    "name": "SAQA Unit Standard 117705",
    "url": "https://allqs.saqa.org.za/showUnitStandard.php?id=117705"
  }
},
  appraiser: {
  "answer": "The national AQB Licensed Residential Real Property Appraiser examination has 125 questions: 110 scored and 15 unscored, with four hours allowed. The April 2026 outline covers market analysis, property description, land valuation, sales comparison, cost, income, reconciliation, USPAP and statistics. These 200 original questions provide four shorter practice tests. They do not cover Certified Residential, Certified General or state licensing requirements.",
  "rows": [
    {
      "label": "Official questions",
      "value": "125: 110 scored and 15 unscored"
    },
    {
      "label": "Official time",
      "value": "4 hours"
    },
    {
      "label": "Official passing score",
      "value": "75 scaled; not 75% correct"
    },
    {
      "label": "This practice",
      "value": "Four 50-question tests; 70% study target only"
    },
    {
      "label": "Standards",
      "value": "USPAP 2024, current edition"
    },
    {
      "label": "Scope",
      "value": "National Licensed Residential; state rules and full guidance manual excluded"
    }
  ],
  "basedOn": "AQB Licensed Residential outline effective April 1, 2026; current USPAP 2024; national scoring information in the PSI Colorado bulletin, checked November 17, 2026",
  "source": {
    "name": "The Appraisal Foundation national examination overview",
    "url": "https://appraisalfoundation.org/pages/national-uniform-licensing-and-certification-examination"
  }
},
  nccco: {
  "answer": "The CCO Mobile Crane Operator Core examination covers site conditions, operations, technical knowledge and load charts. The current handbook lists 95 questions in 90 minutes without a calculator. Certification also requires the applicable specialty written examination and practical examination. These 200 original questions provide shorter Core knowledge practice, not a full certification simulation or operator qualification.",
  "rows": [
    {
      "label": "Core questions",
      "value": "95"
    },
    {
      "label": "Core time",
      "value": "90 minutes"
    },
    {
      "label": "Calculator",
      "value": "Not permitted"
    },
    {
      "label": "Official domains",
      "value": "Site 22%, Operations 28%, Technical 23%, Load Charts 27%"
    },
    {
      "label": "This practice",
      "value": "Four 50-question tests; 70% study target only"
    },
    {
      "label": "Excluded",
      "value": "Specialty exams, practical skills and actual manufacturer charts"
    }
  ],
  "basedOn": "CCO Mobile Crane Operator Candidate Handbook, cover revision January 2025, linked by CCO on November 17, 2026; OSHA construction crane rules",
  "source": {
    "name": "CCO current handbooks and forms",
    "url": "https://ccocert.org/en/handbooks-forms/"
  }
},
  osssc: {
    answer: "OSSSC CRE-2025 advertisement IIE-120/2025-3219 covers RI, ICDS Supervisor, VAW, Junior Assistant, ARI, Amin and SFS recruitment. Its Stage I written paper has 100 questions in 90 minutes: mathematics 20, general studies 20, English 20, Odia 15, computer knowledge 15 and logical reasoning 10, at minimum HSC standard. Stage II is a qualifying basic-computer practical; this is distinct from OSSC, Odisha Police and OSSSC CRE-2025(II).",
    rows: [
      { label: "Official written paper", value: "100 MCQs, 100 marks, 90 minutes" },
      { label: "Official marking", value: "+1 correct, −0.25 wrong, 0 blank; not reproduced by this practice score" },
      { label: "Computer practical", value: "Stage II: 50 marks, 60 minutes, 40% qualifying; excluded here" },
      { label: "Practice scope", value: "Two 85-question English-language tests; Odia, current affairs and practical excluded" },
      { label: "Practice score", value: "Percentage correct only; no negative marking or normalization, no selection prediction" },
    ],
    basedOn: "OSSSC CRE-2025 advertisement IIE-120/2025-3219 dated 30 December 2025, pages 10–11, checked November 2026. Selected written subjects only, not an exhaustive syllabus simulation.",
    source: { name: "OSSSC CRE-2025 official advertisement", url: "https://www.osssc.gov.in/Docs/CRE-2025-3219.pdf" },
    tigertest: "200 original questions, five subject drills and two 85-question tests with a chosen 90-minute subset timer. Free to start; the second half of the steps requires Premium. The second test stays out of drills.",
  },
  bcrealestate: {
      answer:
        "The British Columbia real estate trading services exam is the final exam of the UBC Sauder Real Estate Trading Services Licensing Course, the course BCFSA requires before a representative licence to provide trading services (selling, leasing and advising on real estate) under the Real Estate Services Act. UBC's Real Estate Division gives it as 100 multiple-choice questions, one mark each, in three hours, with a passing grade of 70%. After passing, candidates complete the Residential or Commercial Trading Services Applied Practice Course run by BCFSA before applying for a licence. The exam is not offered outside Canada.",
      rows: [
        { label: "Format", value: "100 multiple-choice questions, one mark each, in 3 hours" },
        { label: "Pass mark", value: "70% (UBC Sauder Real Estate Division)" },
        { label: "Course", value: "Real Estate Trading Services Licensing Course, UBC Sauder, with assignments and a final exam" },
        { label: "Regulator", value: "BC Financial Services Authority (BCFSA), under the Real Estate Services Act" },
        { label: "After the exam", value: "Residential or Commercial Trading Services Applied Practice Course, then a licence application within one year" },
        { label: "Calculator", value: "A financial calculator such as the HP 10bII+ is recommended for the mortgage and valuation questions" },
        { label: "Age", value: "At least 19 and of good reputation to be licensed" },
      ],
      basedOn: "the UBC Sauder Real Estate Division course page and student handbook, BCFSA's Education and Licensing Guidelines, and BC Laws consolidations of the Real Estate Services Act and Rules, Property Law Act, Land Title Act, Strata Property Act and Real Estate Development Marketing Act current to November 10, 2026, checked November 2026",
      source: { name: "UBC Sauder: Real Estate Trading Services Licensing Course", url: "https://www.sauder.ubc.ca/programs/real-estate/licensing-registration-courses/bc-licensing-courses/real-estate-trading-services-licensing" },
    },
  nzboat: {
    answer:
      "Day Skipper is Coastguard Boating Education's introductory course for recreational boaties and crew in New Zealand, especially people new to being skipper of their own boat. Its learning outcomes are the parts of a boat and its equipment, basic boat handling, navigational charts, basic tide and weather terms, navigational marks, Maritime Rules and Regulations, emergencies and common marine knots. It runs in a classroom (four weeks including two days in class), a virtual classroom or online self-study within four weeks, and every version ends with an online assessment. Coastguard Boating Education does not publish the number of questions or a pass mark; a learner who falls short gets feedback and a second attempt at the questions they got wrong. The certificate is an internal Coastguard Education certificate, not an NZQA qualification. New Zealand requires no licence to skipper a recreational boat, but skippers must follow the Maritime Rules and regional bylaws.",
    rows: [
      { label: "Run by", value: "Coastguard Boating Education" },
      { label: "Assessment", value: "Online assessment at the end of the course; no question count or pass mark published" },
      { label: "Resits", value: "Feedback, then a second attempt at the questions answered wrongly" },
      { label: "Course", value: "Classroom (2 days), virtual classroom or online self-study, within 4 weeks" },
      { label: "Covers", value: "Boat and equipment, handling, charts, tides and weather, marks, Maritime Rules, emergencies, knots" },
      { label: "Eligibility", value: "Domestic learners aged 16 and over" },
      { label: "Certificate", value: "Coastguard Education internal certificate (not NZQA)" },
      { label: "Licence needed to skipper?", value: "No, but the Maritime Rules and regional bylaws apply" },
    ],
    basedOn: "Coastguard Boating Education's Day Skipper course page, its Domestic Learner Handbook (18 March 2026) and FAQ, checked November 2026",
    source: { name: "Coastguard Boating Education: Day Skipper", url: "https://www.boatingeducation.org.nz/courses/1/day-skipper/" },
  },
  ea1: {
    answer:
      "The Special Enrollment Examination (SEE) is the IRS exam for becoming an enrolled agent, a tax practitioner who can represent taxpayers before the IRS. Part 1 covers individuals. Each of the three parts has 100 multiple-choice questions, 85 scored and 15 unscored, in 3.5 hours, and results are scaled from 200 to 800 with 500 to pass, which is not a fixed percentage. Part 1's six domains are preliminary work and taxpayer data (14 scored questions), income and assets (17), deductions and credits (17), taxation (15), advising the individual taxpayer (11) and specialized returns for individuals (11). For exams from July 1, 2026 to February 28, 2027, questions follow tax law as amended through December 31, 2025 and relate to calendar year 2025.",
    rows: [
      { label: "Questions", value: "100 (85 scored, 15 unscored)" },
      { label: "Time", value: "3.5 hours" },
      { label: "Passing score", value: "500 on a 200 to 800 scale" },
      { label: "Tax year tested", value: "2025, for July 1, 2026 to February 28, 2027" },
      { label: "Largest domains", value: "Income and assets 17, deductions and credits 17" },
      { label: "Where", value: "PSI test center or remote proctoring, both in the U.S.; international testing delayed" },
      { label: "Attempts", value: "Up to four per part each testing window" },
      { label: "Passed parts", value: "Carry over for three years" },
      { label: "Given by", value: "PSI for the IRS" },
    ],
    basedOn: "the PSI Candidate Information Bulletin for the IRS SEE (revised October 9, 2026) and the IRS enrolled agent FAQs, checked November 2026",
    source: { name: "IRS: Enrolled agents frequently asked questions", url: "https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions" },
  },
  cpaisc: {
    answer:
      "ISC, Information Systems and Controls, is one of the three Discipline sections of the Uniform CPA Examination; candidates take the three Core sections and one Discipline section of their choice. ISC runs 4 hours with 82 multiple-choice questions in two testlets of 41 and 6 task-based simulations; multiple choice is 60% of the score and simulations 40%, and scores are reported from 0 to 99 with 75 to pass. Under the AICPA's blueprint effective January 2026 it covers information systems and data management (35 to 45%), security, confidentiality and privacy (35 to 45%) and considerations for SOC engagements (15 to 25%); the 2027 changes only narrow its blockchain coverage.",
    rows: [
      { label: "Section time", value: "4 hours" },
      { label: "Multiple-choice questions", value: "82, in two testlets of 41" },
      { label: "Task-based simulations", value: "6" },
      { label: "Score weighting", value: "60% MCQ, 40% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Smallest area", value: "SOC engagements, 15 to 25%" },
      { label: "Run by", value: "AICPA, with NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA's Uniform CPA Examination Blueprints effective January 2026, its summary of 2027 changes and NASBA's score information, checked November 2026",
    source: { name: "AICPA: Learn what is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam" },
  },
  cpabar: {
    answer:
      "BAR, Business Analysis and Reporting, is one of the three Discipline sections of the Uniform CPA Examination; candidates take the three Core sections and one Discipline section of their choice. BAR runs 4 hours with 50 multiple-choice questions and 7 task-based simulations, each worth half the score, and scores are reported from 0 to 99 with 75 to pass. Under the AICPA's blueprint effective January 2026, with only one task reworded for 2027, it covers business analysis (40 to 50%), technical accounting and reporting (35 to 45%) and state and local governments (10 to 20%).",
    rows: [
      { label: "Section time", value: "4 hours" },
      { label: "Multiple-choice questions", value: "50, in two testlets of 25" },
      { label: "Task-based simulations", value: "7" },
      { label: "Score weighting", value: "50% MCQ, 50% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Largest area", value: "Business analysis, 40 to 50%" },
      { label: "Run by", value: "AICPA, with NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA's Uniform CPA Examination Blueprints effective January 2026, its summary of 2027 changes and NASBA's score information, checked November 2026",
    source: { name: "AICPA: Learn what is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam" },
  },
  cehrs: {
    answer:
      "The Certified Electronic Health Records Specialist (CEHRS) exam is the National Healthcareer Association's (NHA) certification exam for people who keep electronic health records accurate, secure and usable. NHA's test plan gives it 100 scored questions plus 25 unscored pretest questions, with 125 minutes to finish. It is scored on a 200 to 500 scale and 390 passes, which is not a fixed percentage. The test plan, based on a 2019 job analysis, has five domains: Clinical Operations 32 items, Non-Clinical Operations 28, Revenue Cycle/Finance 15, Regulatory Compliance 15 and Reporting 10. It is taken at a school, a PSI testing center or by live remote proctoring.",
    rows: [
      { label: "Questions", value: "125 (100 scored, 25 pretest)" },
      { label: "Time", value: "125 minutes" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Largest domains", value: "Clinical Operations 32, Non-Clinical Operations 28" },
      { label: "Eligibility", value: "Diploma or GED plus an EHR specialist program within 5 years or supervised EHR work experience" },
      { label: "Where", value: "School, PSI testing center or live remote proctoring" },
      { label: "Retakes", value: "After 30 days; three attempts, then one year between attempts" },
      { label: "Renewal", value: "Every two years with 10 continuing education credits" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "NHA's CEHRS test plan (2019 job analysis), CEHRS certification page and Candidate Handbook (updated October 2026), checked November 2026",
    source: { name: "NHA: Electronic Health Records Specialist (CEHRS)", url: "https://www.nhanow.com/certifications/electronic-health-records-specialist" },
  },
  cpcta: {
    answer:
      "The Certified Patient Care Technician/Assistant (CPCT/A) exam is the National Healthcareer Association's (NHA) certification exam for patient care technicians and assistants. NHA's test plan gives it 100 scored questions plus 20 unscored pretest questions, with 2 hours to finish. It is scored on a 200 to 500 scale and 390 passes, which is not a fixed percentage. The new exam that NHA launches on January 13, 2027 follows a test plan from a 2025 job analysis with five domains: Patient Care 43 items, Compliance, Safety, and Professional Responsibility 19, Infection Control 16, Phlebotomy and Nonblood Specimen Collection 12, and EKG 10. Exams before that date follow the 2018 plan (45, 20, 11, 14 and 10). It is taken at a school, a PSI test center or by live remote proctoring.",
    rows: [
      { label: "Questions", value: "120 (100 scored, 20 pretest)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Domains (2025 plan)", value: "Patient Care 43, Compliance and Safety 19, Infection Control 16, Phlebotomy 12, EKG 10" },
      { label: "New exam", value: "From January 13, 2027 (2025 test plan)" },
      { label: "Eligibility", value: "Training program within 5 years, or 1 year of supervised work in the last 3 years (or 2 in the last 5)" },
      { label: "Where", value: "School, PSI test center or live remote proctoring" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "NHA's CPCT/A test plans (2025 and 2018 job analyses), CPCT/A certification page and 2024 pass rate report, checked November 2026",
    source: { name: "NHA: Patient Care Technician (CPCT/A)", url: "https://www.nhanow.com/certifications/patient-care-technician" },
  },
  pance: {
    answer:
      "The PANCE (Physician Assistant National Certifying Exam) is the National Commission on Certification of Physician Assistants' (NCCPA) exam that graduates of accredited PA programs pass to earn the PA-C credential. It has 300 multiple-choice questions in five blocks of 60, with 60 minutes per block, 45 minutes of total break time and a 15-minute tutorial, about 5 hours in all, taken by computer at Pearson VUE test centers. Scores are reported on a 200 to 800 scale and the passing standard is 350, set by the modified Angoff method; wrong answers are not penalized. The content blueprint effective January 2025 spreads questions over 14 organ systems plus professional practice (6%), led by cardiovascular (11%) and pulmonary (9%), with 12 to 15% on pediatric patients. Candidates may take it once in 90 days or three times in a calendar year, whichever is fewer, and up to six times within six years of finishing their program.",
    rows: [
      { label: "Questions", value: "300 multiple choice, in five blocks of 60" },
      { label: "Time", value: "5 hours: five 60-minute blocks, 45 minutes of breaks, 15-minute tutorial" },
      { label: "Pass mark", value: "Scaled score of 350 on a 200 to 800 scale (modified Angoff)" },
      { label: "Content", value: "Cardiovascular 11%, pulmonary 9%, GI and musculoskeletal 8% each, other systems 4 to 7%, professional practice 6%" },
      { label: "Patients", value: "12 to 15% pediatric; up to 8 to 10% general surgery" },
      { label: "Where", value: "Computer based at Pearson VUE test centers" },
      { label: "Attempts", value: "Once in 90 days or three times a year (whichever is fewer); six times within six years of graduation" },
      { label: "Run by", value: "National Commission on Certification of Physician Assistants (NCCPA)" },
    ],
    basedOn: "NCCPA's PANCE Content Blueprint (effective January 2025), What to Expect on Test Day, Exam Development and Scoring pages and PANCE at a Glance presentation, checked November 2026",
    source: { name: "NCCPA: PANCE Content Blueprint", url: "https://www.nccpa.net/become-certified/pance-blueprint/" },
  },
  cpatcp: {
    answer:
      "TCP, Tax Compliance and Planning, is one of the three Discipline sections of the Uniform CPA Examination; candidates take the three Core sections and one Discipline section of their choice. TCP runs 4 hours with 68 multiple-choice questions and 7 task-based simulations, each worth half the score, and scores are reported from 0 to 99 with 75 to pass. Under the AICPA's blueprint effective January 2026, unchanged for 2027, it covers tax compliance and planning for individuals and personal financial planning (30 to 40%), entity tax compliance (30 to 40%), entity tax planning (10 to 20%) and property transactions (10 to 20%). Candidates are not tested on tax amounts indexed to inflation.",
    rows: [
      { label: "Section time", value: "4 hours" },
      { label: "Multiple-choice questions", value: "68, in two testlets of 34" },
      { label: "Task-based simulations", value: "7" },
      { label: "Score weighting", value: "50% MCQ, 50% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Largest areas", value: "Individuals and personal financial planning, and entity compliance, 30 to 40% each" },
      { label: "Run by", value: "AICPA, with NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA's Uniform CPA Examination Blueprints effective January 2026, its summary of 2027 changes and NASBA's score information, checked November 2026",
    source: { name: "AICPA: Learn what is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam" },
  },
  jncia: {
    answer:
      "JNCIA-Junos (Junos, Associate) is Juniper Networks' entry-level certification for Junos OS, earned by passing exam JN0-106, which replaced JN0-105 on April 6, 2026. It covers networking fundamentals, Junos OS architecture (the Routing Engine and Packet Forwarding Engine), the CLI and configuration files, configuration basics, operational monitoring and maintenance, routing fundamentals, and routing policy and firewall filters, based on Junos OS 21.2. The exam has 65 multiple-choice questions in 90 minutes, in English, at Pearson VUE. Juniper reports pass or fail right after the exam and publishes no passing score. The certification is valid for three years, and there is no prerequisite.",
    rows: [
      { label: "Exam code", value: "JN0-106 (replaced JN0-105 on April 6, 2026)" },
      { label: "Questions", value: "65 multiple choice" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "Not published; pass or fail shown at the end" },
      { label: "Software", value: "Junos OS 21.2" },
      { label: "Language", value: "English" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "Juniper Networks, through Pearson VUE" },
    ],
    basedOn: "the Juniper Learning Portal JNCIA-Junos exam page and certification news, checked November 2026",
    source: { name: "Juniper: Junos, Associate (JNCIA-Junos)", url: "https://learningportal.juniper.net/juniper/user_activity_info.aspx?id=14354" },
  },
  pl900: {
    answer:
      "PL-900, Microsoft Power Platform Fundamentals, is Microsoft's beginner exam for people starting to build solutions with Power Platform, and the only exam for the Microsoft Certified: Power Platform Fundamentals certification. It covers the business value of Power Platform, Microsoft Dataverse and environment administration, Power Apps, Power Automate and agents in Microsoft Copilot Studio. The skills measured as of July 24, 2026 dropped Power BI and the separate Power Pages area and added Copilot Studio at 20 to 25 percent. Candidates have 45 minutes; Microsoft publishes no question count for PL-900. Scores run from 1 to 1000 and 700 is needed to pass. Microsoft says the English exam will be updated on December 18, 2026. It is offered in English and 11 other languages, and the price depends on the country where it is taken.",
    rows: [
      { label: "Time", value: "45 minutes, proctored" },
      { label: "Questions", value: "Not published for PL-900" },
      { label: "Passing score", value: "700 on a scale of 1 to 1000" },
      { label: "Skill areas", value: "Business value 5-10%, environment 20-25%, Power Apps 20-25%, Power Automate 20-25%, Copilot Studio agents 20-25%" },
      { label: "Next update", value: "English exam updated December 18, 2026" },
      { label: "Languages", value: "English and 11 others, including Spanish, German, French and Japanese" },
      { label: "Given by", value: "Microsoft" },
    ],
    basedOn: "the Microsoft Learn PL-900 study guide (skills measured as of July 24, 2026) and the Power Platform Fundamentals certification page, checked November 2026",
    source: { name: "Microsoft Learn: Study guide for Exam PL-900", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-900" },
  },
  ai901: {
    answer:
      "AI-901, Microsoft Azure AI Fundamentals, is Microsoft's beginner exam for people at the start of a career in AI solution development. It replaced AI-900, which Microsoft retired on June 30, 2026, and it is now the only exam for the Microsoft Certified: Azure AI Fundamentals certification. Unlike AI-900 it is hands on: candidates are expected to know Python syntax and Azure resources and to build small apps and agents in Microsoft Foundry. Fundamentals exams run 45 minutes, and Microsoft says most of its exams have 40 to 60 questions. Scores run from 1 to 1000 and 700 is needed to pass. The skills measured as of April 15, 2026 are Identify AI concepts and capabilities (40 to 45 percent) and Implement AI solutions by using Microsoft Foundry (55 to 60 percent). It is offered in English and 12 other languages, and the price depends on the country where it is taken.",
    rows: [
      { label: "Time", value: "45 minutes (Microsoft's length for fundamentals exams), proctored" },
      { label: "Questions", value: "Not published for AI-901; Microsoft says most exams have 40 to 60" },
      { label: "Passing score", value: "700 on a scale of 1 to 1000" },
      { label: "Skill areas", value: "AI concepts and capabilities 40-45%, AI solutions with Microsoft Foundry 55-60%" },
      { label: "Replaces", value: "AI-900, retired on June 30, 2026" },
      { label: "Languages", value: "English and 12 others, including Japanese, Spanish, French and German" },
      { label: "Given by", value: "Microsoft" },
    ],
    basedOn: "the Microsoft Learn AI-901 study guide (skills measured as of April 15, 2026), the AI-901 and AI-900 exam pages and Microsoft's exam duration page, checked November 2026",
    source: { name: "Microsoft Learn: Study guide for Exam AI-901", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901" },
  },
  sc900: {
    answer:
      "SC-900, Microsoft Security, Compliance, and Identity Fundamentals, is Microsoft's beginner exam for business stakeholders, IT professionals and students who want to understand Microsoft's security, compliance and identity solutions across Azure and Microsoft 365. Passing it earns the Microsoft Certified: Security, Compliance, and Identity Fundamentals certification. The exam is 45 minutes, proctored, and can include interactive question types; Microsoft does not publish a question count, but guides report 40 to 60 questions. Scores run from 1 to 1000 and 700 is needed to pass. The skills measured as of October 21, 2026 are the concepts of security, compliance and identity (10 to 15 percent), the capabilities of Microsoft Entra (25 to 30 percent), Microsoft security solutions (35 to 40 percent) and Microsoft compliance solutions (20 to 25 percent). A first retake is allowed after 24 hours, and the price depends on the country where the exam is taken.",
    rows: [
      { label: "Time", value: "45 minutes, proctored" },
      { label: "Questions", value: "Not published by Microsoft; guides report 40 to 60" },
      { label: "Passing score", value: "700 on a scale of 1 to 1000" },
      { label: "Skill areas", value: "Concepts 10-15%, Microsoft Entra 25-30%, security solutions 35-40%, compliance solutions 20-25%" },
      { label: "Retake", value: "First retake after 24 hours" },
      { label: "Languages", value: "English and 12 others, including Japanese, Spanish, French and German" },
      { label: "Given by", value: "Microsoft, through Pearson VUE (Certiport for students and educators)" },
    ],
    basedOn: "the Microsoft Learn SC-900 study guide (skills measured as of October 21, 2026) and the Security, Compliance, and Identity Fundamentals certification page, checked November 2026",
    source: { name: "Microsoft Learn: Study guide for Exam SC-900", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900" },
  },
  safe: {
    answer:
      "The SAFe Agilist (SA) exam is the certification exam that follows Scaled Agile's Leading SAFe class. It has 45 single-select multiple-choice questions in 90 minutes, it is web-based and closed book, and the passing score is 80 percent, so 36 of 45. Unanswered questions count as wrong when time runs out. The current exam study guide (October 2026) covers six domains: Adapt and Thrive with SAFe 7-9%, Build a Foundation with Mindset, Value, and Principles 21-23%, Establish Team and Technical Agility 10-12%, Product Development Flow 25-28%, Explore Lean Portfolio Management 21-23% and Lead the Change 7-9%. The exam is taken from the Learning Plan after the course, and the first two attempts are included when taken within 60 days of finishing it.",
    rows: [
      { label: "Exam", value: "SAFe Agilist (SA), the exam for Leading SAFe" },
      { label: "Questions", value: "45, multiple choice, one answer each" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "80% (36 of 45)" },
      { label: "Format", value: "Web-based, closed book, taken after the Leading SAFe course" },
      { label: "Content", value: "Adapt and thrive 7-9%, mindset, value and principles 21-23%, team and technical agility 10-12%, product development flow 25-28%, Lean Portfolio Management 21-23%, lead the change 7-9%" },
      { label: "Attempts", value: "First two included within 60 days of the course; retakes are paid" },
      { label: "Run by", value: "Scaled Agile, Inc." },
    ],
    basedOn: "Scaled Agile's exam study guide for the AI-Empowered SA - SAFe Agilist exam (October 20, 2026) and the Scaled Agile Framework articles, checked November 2026",
    source: { name: "Scaled Agile: SAFe Agilist exam study guide", url: "https://support.scaledagile.com/en/articles/13835858-exam-study-guide-ai-empowered-sa-safe-agilist-exam-for-leading-safe" },
  },
  cloudplus: {
    answer:
      "CompTIA Cloud+ (exam CV0-004) is CompTIA's certification for cloud administrators and cloud engineers. CV0-004 launched on September 24, 2024, and CompTIA expects it to retire about three years after launch. The exam has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and the passing score is 750 on a scale of 100 to 900. The CV0-004 objectives cover six domains: Cloud Architecture 23%, Deployment 19%, Operations 17%, Security 19%, DevOps Fundamentals 10% and Troubleshooting 12%. CompTIA recommends 2 to 3 years of hands-on experience as a systems administrator or cloud engineer and offers the exam in English and Japanese. Draft objectives for a future CV0-005 have been published, with no launch date yet.",
    rows: [
      { label: "Exam code", value: "CV0-004 (Cloud+ V4)" },
      { label: "Questions", value: "Maximum of 90, multiple choice and performance-based" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "750 on a scale of 100 to 900" },
      { label: "Content", value: "Cloud architecture 23%, deployment 19%, operations 17%, security 19%, DevOps fundamentals 10%, troubleshooting 12%" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Experience", value: "2 to 3 years as a systems administrator or cloud engineer, recommended" },
      { label: "Run by", value: "CompTIA" },
    ],
    basedOn: "the CompTIA Cloud+ CV0-004 exam objectives and the Cloud+ certification page, checked November 2026",
    source: { name: "CompTIA: Cloud+ certification", url: "https://www.comptia.org/en-us/certifications/cloud/" },
  },
  dataplus: {
    answer:
      "CompTIA Data+ (exam DA0-002) is CompTIA's certification for data analysts. DA0-002 launched on October 14, 2025 and replaced DA0-001, which has now retired. The exam has a maximum of 90 multiple-choice and performance-based questions in 90 minutes, and the passing score is 675 on a scale of 100 to 900. The DA0-002 objectives cover five domains: Data Concepts and Environments 20%, Data Acquisition and Preparation 22%, Data Analysis 24%, Visualization and Reporting 20% and Data Governance 14%. CompTIA recommends 18 to 24 months of experience as a data analyst or in a similar role and offers the exam in English and Japanese.",
    rows: [
      { label: "Exam code", value: "DA0-002 (replaced DA0-001)" },
      { label: "Questions", value: "Maximum of 90, multiple choice and performance-based" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "675 on a scale of 100 to 900" },
      { label: "Content", value: "Data concepts and environments 20%, acquisition and preparation 22%, data analysis 24%, visualization and reporting 20%, data governance 14%" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Experience", value: "18 to 24 months as a data analyst or in a similar role, recommended" },
      { label: "Run by", value: "CompTIA" },
    ],
    basedOn: "the CompTIA Data+ DA0-002 exam objectives and the Data+ certification page, checked November 2026",
    source: { name: "CompTIA: Data+ certification", url: "https://www.comptia.org/en-us/certifications/data/" },
  },
  ccst: {
    answer:
      "Cisco Certified Support Technician (CCST) Networking, exam 100-150, is Cisco's entry-level networking certification and a first step toward CCNA. The exam lasts 50 minutes, the number of questions varies, and Cisco reports the result only as Pass or Fail, with no published passing score. It covers six domains: standards and concepts, addressing and subnet formats, endpoints and media types, infrastructure, diagnosing problems, and security. It is delivered by Certiport and Pearson VUE at a test centre or online with a proctor, there are no prerequisites, and certifications earned on or after July 15, 2025 are valid for five years.",
    rows: [
      { label: "Exam code", value: "100-150 CCST Networking" },
      { label: "Time", value: "50 minutes" },
      { label: "Questions", value: "Varies; Cisco publishes no fixed count" },
      { label: "Result", value: "Pass or Fail, no published passing score" },
      { label: "Content", value: "Standards and concepts, addressing and subnets, endpoints and media, infrastructure, diagnosing problems, security" },
      { label: "Languages", value: "English, Arabic, Chinese, Spanish, French, Japanese, Portuguese" },
      { label: "Delivery", value: "Certiport or Pearson VUE, test centre or online proctored" },
      { label: "Prerequisites", value: "None" },
      { label: "Valid for", value: "5 years if earned on or after July 15, 2025" },
      { label: "Run by", value: "Cisco" },
    ],
    basedOn: "Cisco's 100-150 CCST Networking exam page, the CCST certifications FAQ and the CCST Networking objectives, checked November 2026",
    source: { name: "Cisco: 100-150 CCST Networking", url: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-networking.html" },
  },
  serverplus: {
    answer:
      "CompTIA Server+ (exam SK0-005) is CompTIA's certification for people who install, manage and troubleshoot servers in data centers, on premises and in hybrid environments. The exam has a maximum of 90 questions, multiple choice and performance-based, in 90 minutes, and the passing score is 750 on a scale of 100 to 900. The SK0-005 objectives cover four domains: Server Hardware Installation and Management 18%, Server Administration 30%, Security and Disaster Recovery 24%, and Troubleshooting 28%. CompTIA recommends two years of hands-on server experience and A+ or equivalent knowledge. A beta of the next version (SK0-006) runs until February 4, 2027, and CompTIA expects to launch it in summer 2027.",
    rows: [
      { label: "Exam code", value: "SK0-005 (launched May 18, 2021)" },
      { label: "Questions", value: "Maximum of 90, multiple choice and performance-based" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "750 on a scale of 100 to 900" },
      { label: "Content", value: "Hardware installation and management 18%, server administration 30%, security and disaster recovery 24%, troubleshooting 28%" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Experience", value: "Two years of hands-on server work and A+ or equivalent knowledge recommended" },
      { label: "Next version", value: "SK0-006 expected in summer 2027 (beta to February 4, 2027)" },
      { label: "Run by", value: "CompTIA" },
    ],
    basedOn: "the CompTIA Server+ SK0-005 exam objectives (document version 7.0), the Server+ certification page and CompTIA's November 17, 2026 announcement of the SK0-006 beta, checked November 2026",
    source: { name: "CompTIA: Server+ certification", url: "https://www.comptia.org/en-us/certifications/server/" },
  },
  techplus: {
    answer:
      "CompTIA Tech+ (exam FC0-U71) is CompTIA's entry-level certification for people new to IT, and it replaced CompTIA IT Fundamentals+ (ITF+), whose FC0-U61 exam retired on July 31, 2025 in English. The exam has a maximum of 70 multiple-choice questions in 60 minutes, and the passing score is 650 on a scale of 900. The FC0-U71 objectives cover six domains: IT Concepts and Terminology 13%, Infrastructure 24%, Applications and Software 18%, Software Development Concepts 13%, Data and Database Fundamentals 13% and Security 19%. CompTIA recommends it for high school students and non-IT professionals, with no prior experience needed, and offers it in English and Japanese.",
    rows: [
      { label: "Exam code", value: "FC0-U71 (replaced ITF+ FC0-U61)" },
      { label: "Questions", value: "Maximum of 70, multiple choice" },
      { label: "Time", value: "60 minutes" },
      { label: "Pass mark", value: "650 on a scale of 900" },
      { label: "Content", value: "IT concepts 13%, infrastructure 24%, applications and software 18%, software development 13%, data and databases 13%, security 19%" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Experience", value: "None required; aimed at high school students and non-IT professionals" },
      { label: "Run by", value: "CompTIA" },
    ],
    basedOn: "the CompTIA Tech+ FC0-U71 exam objectives (document version 4.0) and the Tech+ certification page, checked November 2026",
    source: { name: "CompTIA: Tech+ certification", url: "https://www.comptia.org/en-us/certifications/tech/" },
  },
  dp900: {
    answer:
      "Exam DP-900: Microsoft Azure Data Fundamentals is the exam for the Microsoft Certified: Azure Data Fundamentals certification, a beginner exam for people starting to work with data in the cloud. Microsoft gives 45 minutes and a passing score of 700 on a scale of 1 to 1,000; it does not publish a question count. The skills measured as of July 21, 2026 are Describe core data concepts 25-30%, Identify considerations for relational data on Azure 20-25%, Describe considerations for working with non-relational data on Azure 15-20% and Describe an analytics workload 25-30%, which now names Azure Databricks and Microsoft Fabric. The exam is proctored, scheduled through Pearson VUE (or Certiport for students and educators) in 13 languages, and can be retaken 24 hours after a first failed attempt.",
    rows: [
      { label: "Time", value: "45 minutes" },
      { label: "Questions", value: "Not published by Microsoft" },
      { label: "Pass mark", value: "700 on a scale of 1 to 1,000" },
      { label: "Content", value: "Core data concepts 25-30%, relational data 20-25%, non-relational data 15-20%, analytics workload 25-30%" },
      { label: "Languages", value: "English, Japanese, Chinese (Simplified and Traditional), Korean, French, German, Spanish, Portuguese (Brazil), Russian, Indonesian, Arabic, Italian" },
      { label: "Where", value: "Proctored, scheduled through Pearson VUE or Certiport" },
      { label: "Retakes", value: "First retake after 24 hours" },
      { label: "Renewal", value: "None: Fundamentals certifications do not expire" },
      { label: "Run by", value: "Microsoft" },
    ],
    basedOn: "Microsoft Learn's DP-900 study guide (skills measured as of July 21, 2026) and the Azure Data Fundamentals certification page, checked November 2026",
    source: { name: "Microsoft Learn: DP-900 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-900" },
  },
  az104: {
    answer:
      "Exam AZ-104: Microsoft Azure Administrator is the exam for the Microsoft Certified: Azure Administrator Associate certification. Microsoft gives 100 minutes and a passing score of 700 on a scale of 1 to 1,000; it does not publish a fixed question count, and says most of its certification exams have 40 to 60 questions, with types that can include case studies and, on some role-based exams, labs. The skills measured as of October 26, 2023, still the current list in November 2026, are Manage Azure identities and governance 20-25%, Implement and manage storage 15-20%, Deploy and manage Azure compute resources 20-25%, Implement and manage virtual networking 15-20% and Monitor and maintain Azure resources 10-15%. The exam is proctored through Pearson VUE in 10 languages, and the certification is renewed every 12 months with a free online assessment.",
    rows: [
      { label: "Time", value: "100 minutes" },
      { label: "Questions", value: "Not published (Microsoft: most exams have 40 to 60)" },
      { label: "Pass mark", value: "700 on a scale of 1 to 1,000" },
      { label: "Content", value: "Identities and governance 20-25%, storage 15-20%, compute 20-25%, virtual networking 15-20%, monitor and maintain 10-15%" },
      { label: "Languages", value: "English, Chinese (Simplified and Traditional), Korean, Japanese, French, Spanish, German, Portuguese (Brazil), Italian" },
      { label: "Where", value: "Proctored, scheduled through Pearson VUE" },
      { label: "Renewal", value: "Every 12 months, free online assessment on Microsoft Learn" },
      { label: "Run by", value: "Microsoft" },
    ],
    basedOn: "Microsoft Learn's AZ-104 study guide (skills measured as of October 26, 2023), the Azure Administrator Associate certification page and Microsoft's exam duration page, checked November 2026",
    source: { name: "Microsoft Learn: AZ-104 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104" },
  },
  sc200: {
    answer:
      "Exam SC-200: Microsoft Security Operations Analyst is the exam for the Microsoft Certified: Security Operations Analyst Associate certification. Microsoft gives 100 minutes and a passing score of 700 on a scale of 1 to 1,000; it does not publish a fixed question count, and says most of its certification exams have 40 to 60 questions, with types that can include case studies and, on some role-based exams, labs. The skills measured as of October 21, 2026 are Manage a security operations environment 40-45%, Respond to security incidents 35-40% and Perform threat hunting 20-25%, across Microsoft Defender XDR, Microsoft Sentinel, Microsoft Entra ID, Microsoft Purview, Defender for Cloud and KQL. The exam is proctored through Pearson VUE in 10 languages, and the certification is renewed every 12 months with a free online assessment.",
    rows: [
      { label: "Time", value: "100 minutes" },
      { label: "Questions", value: "Not published (Microsoft: most exams have 40 to 60)" },
      { label: "Pass mark", value: "700 on a scale of 1 to 1,000" },
      { label: "Content", value: "Manage a security operations environment 40-45%, Respond to security incidents 35-40%, Perform threat hunting 20-25%" },
      { label: "Languages", value: "English, Japanese, Chinese (Simplified and Traditional), Korean, French, German, Spanish, Portuguese (Brazil), Italian" },
      { label: "Where", value: "Proctored, scheduled through Pearson VUE" },
      { label: "Renewal", value: "Every 12 months, free online assessment on Microsoft Learn" },
      { label: "Run by", value: "Microsoft" },
    ],
    basedOn: "Microsoft Learn's SC-200 study guide (skills measured as of October 21, 2026), the Security Operations Analyst Associate certification page and Microsoft's exam duration page, checked November 2026",
    source: { name: "Microsoft Learn: SC-200 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200" },
  },
  ceh: {
    answer:
      "The EC-Council Certified Ethical Hacker exam (CEH v13, exam 312-50) has 125 multiple-choice questions in 4 hours and is not open book. EC-Council sets a cut score for each exam form between 60% and 85%, depending on how hard that form's questions are. The CEH Exam Blueprint v5.0 weights nine domains: Information Security and Ethical Hacking Overview 6%, Reconnaissance Techniques 17%, System Hacking Phases and Attack Techniques 15%, Network and Perimeter Hacking 24%, Web Application Hacking 14%, Wireless Network Hacking 5%, Mobile Platform, IoT and OT Hacking 10%, Cloud Computing 5% and Cryptography 5%. The credential is valid for three years and is renewed with 120 continuing education credits.",
    rows: [
      { label: "Questions", value: "125 multiple choice" },
      { label: "Time", value: "4 hours" },
      { label: "Passing score", value: "60% to 85%, set for each exam form" },
      { label: "Exam code", value: "312-50 (CEH v13)" },
      { label: "Valid for", value: "3 years, renewed with 120 credits" },
      { label: "Given by", value: "EC-Council, at ECC Exam Centres, Pearson VUE or remote proctoring" },
    ],
    basedOn: "EC-Council's CEH Exam Blueprint v5.0, the CEH certification page and the CEH Candidate Handbook, checked November 2026",
    source: { name: "EC-Council: Certified Ethical Hacker", url: "https://cert.eccouncil.org/certified-ethical-hacker.html" },
  },
  sscp: {
    answer: "ISC2 SSCP assesses operational security across seven domains. The current exam uses computerized adaptive testing: 100-125 items in two hours, including multiple-choice and advanced item types. Tigertest provides 260 original MCQs, seven drills and two fixed 100-question tests. CAT, unscored items and advanced interactive formats are not simulated.",
    rows: [
      { label: "Current outline", value: "Effective 1 October 2025; seven domains" },
      { label: "Official format", value: "CAT; 100-125 items, including 25 unscored items" },
      { label: "Official time", value: "2 hours" },
      { label: "Official passing standard", value: "700/1000; not a 70% raw-score cutoff" },
      { label: "Practice coverage", value: "260 original MCQs; seven drills and two fixed 100-question tests" },
      { label: "Not simulated", value: "CAT, no-backtracking rule, unscored items and advanced formats" },
      { label: "Practice scoring", value: "Percentage correct; 80% editorial study goal" },
      { label: "Access", value: "Free to start; later drills and Practice Test 2 require Premium" },
    ],
    basedOn: "ISC2 SSCP outline effective October 2025 and current CAT FAQ, checked 17 November 2026. Each practice test follows domain weights of 16/15/15/14/9/16/15% exactly. Selected concepts, not exhaustive outline coverage",
    source: { name: "ISC2 SSCP exam outline", url: "https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline" },
  },
  servicenowcsa: {
    answer: "ServiceNow CSA assesses platform administration across six domains. The January 2026 blueprint specifies 60 questions in 90 minutes, including single-answer and multiple-select items. Tigertest provides 200 original questions, six drills and two 60-question practice tests. This is selected conceptual and applied practice, not a hands-on platform assessment.",
    rows: [
      { label: "Current blueprint", value: "Updated January 2026; six domains" },
      { label: "Official format", value: "60 single-answer and multiple-select questions" },
      { label: "Official time", value: "90 minutes" },
      { label: "Official cut score", value: "Not published; no fixed raw-percentage claim" },
      { label: "Practice coverage", value: "200 original questions; six drills and two 60-question tests" },
      { label: "Multiple-select scoring", value: "All correct choices required; no partial credit" },
      { label: "Practice goal", value: "80% editorial study target, not a passing-score prediction" },
      { label: "Access", value: "Free to start; later drills and Practice Test 2 require Premium" },
    ],
    basedOn: "ServiceNow CSA blueprint updated January 2026, checked 17 November 2026. Domain weights 7/10/20/20/30/13% become 4/6/12/12/18/8 questions per test after rounding. Selected coverage; no official exam-release codename claimed",
    source: { name: "ServiceNow CSA exam blueprint", url: "https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554" },
  },
  securityx: {
    answer: "CompTIA SecurityX (CAS-005, formerly CASP+) assesses advanced enterprise security across governance, architecture, engineering and operations. The exam has a maximum of 90 multiple-choice and performance-based questions in 165 minutes. Tigertest provides 240 original conceptual MCQs, six drills and two 90-question tests. Interactive performance tasks are not included.",
    rows: [
      { label: "Current outline", value: "CAS-005 V5; objectives document version 7.0" },
      { label: "Official format", value: "Maximum 90 questions; multiple-choice and performance-based" },
      { label: "Official time", value: "165 minutes" },
      { label: "Official result", value: "Pass/fail only; no scaled score" },
      { label: "Practice coverage", value: "240 original MCQs; six drills and two 90-question tests" },
      { label: "Not included", value: "Interactive performance tasks and exhaustive technology coverage" },
      { label: "Practice scoring", value: "Percentage correct; 80% study goal is not an official threshold" },
      { label: "Access", value: "Free to start; later drills and Practice Test 2 require Premium" },
    ],
    basedOn: "CompTIA CAS-005 V5 objectives document version 7.0, checked 17 November 2026. Official domain weights 20/27/31/22% are rounded to 18/24/28/20 questions per practice test",
    source: { name: "CompTIA SecurityX CAS-005 objectives", url: "https://lecbyo.files.cmp.optimizely.com/download/35cf5f02b73211efa0ca8e42e80f1a8f" },
  },
  pentestplus: {
    answer:
      "The CompTIA PenTest+ exam (PT0-003) has a maximum of 90 questions in 165 minutes, multiple choice and performance-based, and you need 750 on a 100 to 900 scale to pass. It covers Engagement Management 13%, Reconnaissance and Enumeration 21%, Vulnerability Discovery and Analysis 17%, Attacks and Exploits 35% and Post-exploitation and Lateral Movement 14%. PT0-003 launched on December 17, 2024 and replaced PT0-002, which retired on June 17, 2025.",
    rows: [
      { label: "Questions", value: "Up to 90" },
      { label: "Time", value: "165 minutes" },
      { label: "Passing score", value: "750 on a 100 to 900 scale" },
      { label: "Exam code", value: "PT0-003 (replaced PT0-002)" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA PenTest+ PT0-003 exam objectives (Document Version 5.0)",
    source: { name: "CompTIA", url: "https://www.comptia.org/en-us/certifications/pentest/" },
  },
  fortinse: {
    answer:
      "Fortinet NSE 1 in Cybersecurity is Fortinet's entry-level certification, and since July 15, 2026 it replaces Fortinet Certified Fundamentals (FCF) in Cybersecurity; people with an active FCF were awarded NSE 1 and NSE 2. To earn it you pass the online exam presented at the end of the free self-paced course Cybersecurity and Cloud Fundamentals on the Fortinet Training Institute, which Fortinet estimates at about 11 hours. The course has ten modules: Intro to Cybersecurity, Threat Landscape, Social Engineering, Malware, Cryptography and the Public Key Infrastructure, Secure Networking, Authentication and Access Control, Endpoint Security, Secure Data and Applications, and Cloud Security and Virtualization. Fortinet does not publish a question count, time limit or pass mark. The certification is active for two years.",
    rows: [
      { label: "Replaces", value: "Fortinet Certified Fundamentals (FCF) in Cybersecurity, from July 15, 2026" },
      { label: "How to earn it", value: "Pass the online exam at the end of the Cybersecurity and Cloud Fundamentals course" },
      { label: "Course", value: "Free, self-paced, about 11 hours, ten modules" },
      { label: "Questions, time and pass mark", value: "Not published by Fortinet" },
      { label: "Valid for", value: "Two years" },
      { label: "Given by", value: "Fortinet Training Institute" },
    ],
    basedOn: "Fortinet's NSE Certification Program Updates 2026 page, the Training Institute NSE 1 and FCF certification pages and the Cybersecurity and Cloud Fundamentals course page, checked November 2026",
    source: { name: "Fortinet Training Institute: NSE 1 in Cybersecurity", url: "https://training.fortinet.com/local/staticpage/view.php?page=nse_1" },
  },
  aufasa: {
    answer:
      "In South Australia, the Registrar of Firearms (SAPOL Firearms Branch) may refuse a first firearms licence until the applicant has completed training in the safe handling, use, storage and transport of firearms (Firearms Act 2015 (SA), s 15), and may require a nominated course, a written examination and a practical examination (Firearms Regulations 2017, reg 28). You apply first with form PD303; an accepted application brings an approval letter saying what training is needed and who runs it. TAFE SA's SAPOL-approved category A and B course has online exercises followed by a day of theory, assessments and practical assessment. No question count or pass mark is published. A new licence cannot be granted until 28 days after the application.",
    rows: [
      { label: "Training", value: "SAPOL-approved firearm safety training named in your approval letter (TAFE SA runs the category A and B and category H courses)" },
      { label: "Assessment", value: "Theory and practical assessment on the course day; no published question count or pass mark" },
      { label: "Before you enrol", value: "Apply to SAPOL with form PD303 and receive an approval letter; TAFE SA training within 6 months of it" },
      { label: "Eligibility", value: "Australian citizen or permanent resident usually resident in SA, fit and proper, with a genuine reason" },
      { label: "Licence age", value: "18, with exceptions for juniors on club and primary production licences" },
      { label: "First licence", value: "Not granted until at least 28 days after applying; up to 5 years for categories A, B and C only, 3 years otherwise" },
      { label: "Licensing body", value: "South Australia Police, Firearms Branch (Registrar of Firearms)" },
    ],
    basedOn: "The Firearms Act 2015 (SA) and Firearms Regulations 2017 on legislation.sa.gov.au, SAPOL Firearms Branch licence pages and TAFE SA's firearm safety training course pages, checked November 2026",
    source: { name: "SAPOL: Apply for a firearms licence", url: "https://www.police.sa.gov.au/services-and-events/firearms-and-weapons/firearm-licenses/apply-for-a-license" },
  },
  aufatas: {
    answer:
      "In Tasmania, the Commissioner of Police cannot grant a firearms licence unless the applicant has satisfactorily completed an approved firearms safety course (Firearms Act 1996, s 29). The Commissioner has approved TasTAFE to run these courses, which determine the competency of licence applicants. You lodge a licence application at Service Tasmania first, and Firearms Services then gives written approval to enrol in the course for the category approved. Tasmania Police publishes no question count or pass mark for the course. An applicant must be at least 18, fit and proper and have a genuine reason, and a licence can be granted only after 28 days from lodging.",
    rows: [
      { label: "Course", value: "Approved firearms safety course run by TasTAFE, one for each licence category" },
      { label: "Enrolment", value: "Only with written approval from Tasmania Police Firearms Services" },
      { label: "Licence age", value: "18; minor's permits from 12 to 17" },
      { label: "Waiting period", value: "At least 28 days after lodging the licence application" },
      { label: "Licence term", value: "3 or 5 years for Categories A, B and H; 12 months for Category D" },
      { label: "Permit to acquire", value: "Needed for each firearm, valid 90 days" },
      { label: "Licensing body", value: "Tasmania Police Firearms Services" },
    ],
    basedOn: "The Firearms Act 1996 (Tas) authorised version of 2 December 2024, the Firearms Regulations 2026 and Tasmania Police Firearms Services pages and information sheets, checked November 2026",
    source: { name: "Tasmania Police Firearms Services: firearms safety training course enrolment", url: "https://fas.police.tas.gov.au/firearms-safety-training-course-enrolment/" },
  },
  aufirearmswa: {
    answer:
      "In Western Australia, anyone applying for a firearm authority (a licence, permit or approval, including approval as an authorised person) who has not held a licence or been an authorised person in the last 3 years must complete the Firearm Safety Training Course (Firearms Act 2024, s 166; Firearms Regulations 2024, r 224). Part 1 is an online theory course and assessment delivered by Central Regional TAFE: 40 questions drawn at random from a question bank, with at least 80% needed overall across three sections and 3 attempts. Part 2 is in-person practical training and assessment with a licensed firearms dealer or another approved firearms trainer. Licences are issued by the WA Police Force; a first licence cannot be granted until 42 days after applying.",
    rows: [
      { label: "Course", value: "Firearm Safety Training Course: Part 1 theory (online, CRTAFE) and Part 2 practical (approved firearms trainer)" },
      { label: "Theory assessment", value: "40 questions drawn at random, at least 80% overall across three sections" },
      { label: "Attempts", value: "3, then wait at least 30 days and re-enrol" },
      { label: "Certificate", value: "Valid 12 months for a licence application" },
      { label: "Licence age", value: "18 for a licence or permit; 15 for an authorised person approval" },
      { label: "First licence", value: "Not granted until at least 42 days after applying; terms of 1, 3 or 5 years" },
      { label: "Licensing body", value: "Western Australia Police Force, Licensing Services" },
    ],
    basedOn: "The Firearms Act 2024 and Firearms Regulations 2024 on legislation.wa.gov.au and WA Police Force information sheets on the Firearm Safety Training Course and the CRTAFE theory course, checked November 2026",
    source: { name: "WA Police Force: Firearm Safety Training Course information sheet", url: "https://www.wa.gov.au/media/159424/download" },
  },
  hspacis: {
    answer:
      "The Certified Instrument Specialist (CIS) exam is the Healthcare Sterile Processing Association's (HSPA) advanced certification for sterile processing technicians who identify, inspect, test, assemble and track surgical instruments. HSPA's handbook gives it 150 multiple-choice questions, 125 scored and 25 unscored pretest items, taken on a computer at a Prometric test center in 3 hours. Pass or fail depends on the number of scored questions answered correctly against a passing point HSPA sets by the Angoff method and does not publish as a percentage. To apply, candidates must hold a current CRCST and document 200 hours of hands-on sterile processing experience, separate from their CRCST hours, and the certification is renewed every year with continuing education.",
    rows: [
      { label: "Questions", value: "150 multiple choice (125 scored, 25 pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "Set number of scored questions correct (Angoff method); no percentage published" },
      { label: "Largest section", value: "Instrumentation identification, 32%" },
      { label: "Eligibility", value: "Current CRCST plus 200 hours of hands-on sterile processing experience" },
      { label: "Where", value: "Computer based at Prometric test centers" },
      { label: "Renewal", value: "Every year, with continuing education" },
      { label: "Run by", value: "Healthcare Sterile Processing Association (HSPA)" },
    ],
    basedOn: "HSPA's CIS Exam Content Outline (revised October 2024) and Certification Handbook (revised January 2026), checked November 2026",
    source: { name: "HSPA: Certified Instrument Specialist (CIS)", url: "https://myhspa.org/certification/certification-overview/certified-instrument-specialist-cis/" },
  },
  mace: {
    answer:
      "The Medication Aide Certification Examination (MACE) is the national written exam that many states use to certify medication aides, also called medication assistants or MA-Cs: nurse aides with extra training who give selected medications under a licensed nurse's supervision. NCSBN created it and now says it no longer develops or owns it; Credentia develops and runs it for the states that use it. The exam has 60 multiple-choice questions in two hours, 50 of them scored, in three content areas: Authorized Duties 16% (8 questions), Medication Administration, Observation and Reporting 60% (30 questions) and Medication Concepts and Measurements 24% (12 questions). It is taken online, and results appear in the candidate's Credentia account. Who is eligible, how many attempts are allowed and what a certified aide may do are set by each state.",
    rows: [
      { label: "Questions", value: "60 multiple choice, 50 scored" },
      { label: "Time", value: "2 hours" },
      { label: "Largest area", value: "Medication Administration, Observation and Reporting, 60% (30 questions)" },
      { label: "Other areas", value: "Medication Concepts and Measurements 24%, Authorized Duties 16%" },
      { label: "Pass mark", value: "Not published by Credentia" },
      { label: "Attempts and scope", value: "Set by each state" },
      { label: "Run by", value: "Credentia (developed by NCSBN, which no longer owns it)" },
    ],
    basedOn: "The national MACE content outline in Credentia's state handbooks (2025 and 2026) and NCSBN's MA-C Model Curriculum, checked November 2026",
    source: { name: "Credentia: national MACE content outline", url: "https://kb.wamace.credentia.com/en/article/national-medication-aide-certification-examination-mace-content-outline" },
  },
  ncma: {
    answer:
      "The National Certified Medical Assistant (NCMA) exam is the National Center for Competency Testing's (NCCT) certification exam for medical assistants. NCCT's detailed test plan, effective January 2024, gives it 125 scored questions plus 25 unscored pretest questions, with three hours to finish; about 92% are four-option multiple choice and 8% are alternative items such as drag and drop, multi-select and hotspot. Scores run from 200 to 720 and a scaled 575 passes, which is not a fixed percentage. The plan has four content categories: Pharmacology and General Medical Knowledge 18 items, Clinical Medical Procedures 72 (Infection Control and Safety 15, Patient Intake and Care 32, Phlebotomy 15, ECG 10), Medical Administrative Duties 15, and Law and Ethics 20. It is taken on a computer at a test site or by remote proctoring, in English only.",
    rows: [
      { label: "Questions", value: "150 (125 scored, 25 pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "575 on a 200 to 720 scale" },
      { label: "Largest areas", value: "Patient Intake and Care 32, Law and Ethics 20, Pharmacology and General Medical Knowledge 18" },
      { label: "Eligibility", value: "NCCT-authorized medical assistant program (student or graduate within 5 years), 1 year of full-time work as a medical assistant within the past 5 years, or military training" },
      { label: "Where", value: "Computer based, at a test site or by remote proctoring; English only" },
      { label: "Retakes", value: "After 30 days for a 2nd and 3rd try, 90 days for a 4th, then 180 days with an appeal" },
      { label: "Given by", value: "NCCT" },
    ],
    basedOn: "NCCT's NCMA Detailed Test Plan (effective January 2024) and Candidate Handbook (revised January 2026), checked November 2026",
    source: { name: "NCCT: NCMA Detailed Test Plan", url: "https://www.ncctinc.com/Documents/MA%20Detailed%20Test%20Plan.pdf" },
  },
  ncpt: {
    answer:
      "The National Certified Phlebotomy Technician (NCPT) exam is the National Center for Competency Testing's (NCCT) certification exam for phlebotomy technicians. NCCT's detailed test plan, effective January 2025, gives it 100 scored questions plus 25 unscored pretest questions, with three hours to finish; about 92% are four-option multiple choice and 8% are alternative items such as drag and drop, multi-select and hotspot. Scores run from 200 to 720 and a scaled 575 passes, which is not a fixed percentage. The plan has five content categories: Infection Control and Safety 15 items, Preparing for Specimen Collection 25 (Equipment Selection 12, Patient and Site Preparation 13), Specimen Collection 30, Collection Complications and Troubleshooting 15, and Law and Ethics 15. It is taken on a computer at a test site or by remote testing, in English only.",
    rows: [
      { label: "Questions", value: "125 (100 scored, 25 pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "575 on a 200 to 720 scale" },
      { label: "Largest areas", value: "Specimen Collection 30, Preparing for Specimen Collection 25, then 15 each for the other three" },
      { label: "Eligibility", value: "NCCT-authorized phlebotomy program (student or graduate within 5 years), 1 year of full-time work as a phlebotomy technician within the past 5 years, or military training; most routes need a critical skills form" },
      { label: "Where", value: "Computer based, at a test site or by remote testing; English only" },
      { label: "Retakes", value: "After 30 days for a 2nd and 3rd try, 90 days for a 4th, then 180 days with an appeal" },
      { label: "Given by", value: "NCCT" },
    ],
    basedOn: "NCCT's NCPT Detailed Test Plan (effective January 2025) and Candidate Handbook (revised January 2026), checked November 2026",
    source: { name: "NCCT: NCPT Detailed Test Plan", url: "https://www.ncctinc.com/Documents/NCPT_2025.pdf" },
  },
  aufirearmsvic: {
    answer:
      "In Victoria, a firearm licence is not issued unless the applicant has satisfactorily completed an approved course of firearms safety and has a good knowledge of firearms law (Firearms Act 1996, s 17). Victoria Police sets the minimum course requirements and approves independent instructors; the longarm course ends with a short multiple-choice safety and law knowledge test sat in person, and a pass earns a certificate for the licence application. Licences are issued by Victoria Police's Licensing and Regulation Division. An adult applicant must be 18 or over, live or work in Victoria, be a fit and proper person with a genuine reason, and be able to meet the storage rules. A first licence cannot be issued until 28 days after applying.",
    rows: [
      { label: "Course", value: "Approved firearm safety course for the licence type (longarm course for categories A and B and junior licences)" },
      { label: "Assessment", value: "Short multiple-choice safety and law knowledge test, sat in person" },
      { label: "Licence age", value: "18 for an adult licence; 12 to 17 for a junior licence with written parental consent" },
      { label: "Waiting period", value: "28 days after applying for a licence" },
      { label: "Licence term", value: "Up to 5 years for categories A and B; up to 3 years for C, D and E" },
      { label: "Permit to acquire", value: "Needed for every firearm, valid 28 days" },
      { label: "Licensing body", value: "Victoria Police Licensing and Regulation Division" },
    ],
    basedOn: "The Firearms Act 1996 (authorised version in force from 19 August 2026) on legislation.vic.gov.au, the Victoria Police eligibility page and the Firearm Safety Code booklet, checked November 2026",
    source: { name: "Victoria Police: eligibility requirements for firearm applications", url: "https://www.police.vic.gov.au/firearm-licence-eligibility-requirements" },
  },
  cmaa: {
    answer:
      "The Certified Medical Administrative Assistant (CMAA) exam is the National Healthcareer Association's (NHA) certification exam for front office and administrative medical assistants. NHA's test plan gives it 110 scored questions plus 25 unscored pretest questions, with 2 hours 15 minutes to finish. It is scored on a 200 to 500 scale and 390 passes, which is not a fixed percentage. The test plan, based on a 2021 job analysis, has seven domains: Communication and Professionalism 21 items, Patient Encounter 21, Medical Law, Ethics, and Compliance 17, Scheduling 16, Medical Practice Administrative Procedures and Logistics 14, Billing and Revenue Cycle 11, and Foundational Knowledge 10. It is taken at a school, a PSI test center or by live remote proctoring.",
    rows: [
      { label: "Questions", value: "135 (110 scored, 25 pretest)" },
      { label: "Time", value: "2 hours 15 minutes" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Largest domains", value: "Communication and Professionalism 21, Patient Encounter 21, Law and Compliance 17" },
      { label: "Eligibility", value: "Training program within 5 years, or diploma plus 1 year of supervised work in the last 3 years (or 2 in the last 5)" },
      { label: "Where", value: "School, PSI test center or live remote proctoring" },
      { label: "Retakes", value: "After 30 days; three attempts, then one year between attempts" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "NHA's CMAA test plan (2021 job analysis), CMAA certification page and Candidate Handbook (updated October 2026), checked November 2026",
    source: { name: "NHA: Medical Administrative Assistant (CMAA)", url: "https://www.nhanow.com/certifications/medical-administrative-assistant" },
  },
  cbspd: {
    answer:
      "The Certified Sterile Processing and Distribution Technician (CSPDT) exam is the Certification Board for Sterile Processing and Distribution's (CBSPD) certification exam for sterile processing and central service technicians. CBSPD's 2026 candidate bulletin gives it 150 multiple-choice questions, 125 scored and 25 unscored pretest items, taken on a computer at a PSI test center in 3 hours, four times a year in a one-week window. The passing scaled score is 70, which is not the same as 70 percent correct; candidates testing in the U.S. get an official pass or fail at the end, and only failing candidates receive a numeric score. Certification is valid for five years and is renewed with 100 points of continuing education and related activity over that time.",
    rows: [
      { label: "Questions", value: "150 multiple choice (125 scored, 25 pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "Scaled score of 70 (not a percent correct)" },
      { label: "Largest areas", value: "Decontamination and disinfection 19%, sterilization 18%" },
      { label: "Where", value: "Computer based at PSI test centers, four windows a year" },
      { label: "Renewal", value: "Every 5 years, with 100 recertification points" },
      { label: "Run by", value: "Certification Board for Sterile Processing and Distribution (CBSPD)" },
    ],
    basedOn: "CBSPD's Technician Candidate Bulletin (2026 version) and 2020 technician test specifications, checked November 2026",
    source: { name: "CBSPD: Technician certification", url: "https://www.cbspd.net/tech/" },
  },
  ascpmlt: {
    answer:
      "The MLT(ASCP) exam is the medical laboratory technician certification exam of the American Society for Clinical Pathology Board of Certification (ASCP BOC), which earns the MLT(ASCP) credential (MLT(ASCPi) internationally). The BOC content guideline (revised September 25, 2025) gives 100 multiple-choice questions with one best answer in 2 hours 30 minutes, delivered as computer adaptive testing. Content areas are Chemistry 20 to 25%, Hematology 20 to 25%, Blood Banking 15 to 20%, Microbiology 15 to 20%, and Urinalysis and Other Body Fluids, Immunology and Laboratory Operations 5 to 10% each. Regulatory questions are based on U.S. sources. The BOC reports a scaled score from 100 to 999, with 400 to pass.",
    rows: [
      { label: "Questions", value: "100 multiple choice, one best answer" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Format", value: "Computer adaptive testing (CAT)" },
      { label: "Largest areas", value: "Chemistry and Hematology, 20 to 25% each" },
      { label: "Pass mark", value: "Scaled score of 400 on a 100 to 999 scale" },
      { label: "Run by", value: "ASCP Board of Certification (BOC)" },
    ],
    basedOn: "The ASCP BOC Medical Laboratory Technician MLT(ASCP) and MLT(ASCPi) Examination Content Guideline (revised September 25, 2025), checked November 2026",
    source: { name: "ASCP BOC: MLT(ASCP) Examination Content Guideline", url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_mlt_content_guideline.pdf" },
  },
  aufirearmsnsw: {
      answer:
        "In New South Wales, a person who has never held a firearms licence must complete the firearms training and safety course prescribed for the licence before it can be issued (Firearms Act 1996, s 11(3)(b)). The NSW Police users guide calls the longarm course the Firearms Licence Qualification course, run by approved clubs, organisations or trainers, with theory and a practical component. Licences are issued by the NSW Police Force Firearms Registry. An applicant must be 18 or over, an NSW resident, have a genuine reason such as approved club membership or permission to shoot on rural land, and be able to meet the storage rules. A first licence cannot be issued until 28 days after applying, and since 1 July 2026 a licence lasts up to 2 years.",
      rows: [
        { label: "Course", value: "Firearms safety course prescribed for a first licence (longarms: Firearms Licence Qualification course)" },
        { label: "Licence age", value: "18 for a licence; minors use a minor's firearms permit with written parental consent" },
        { label: "Waiting period", value: "28 days after applying for a first licence; not for renewals" },
        { label: "Licence term", value: "Up to 2 years for licences issued from 1 July 2026" },
        { label: "Permit to acquire", value: "One per firearm, valid 90 days, usually after a 28-day wait" },
        { label: "Licensing body", value: "NSW Police Force Firearms Registry" },
      ],
      basedOn: "The Firearms Act 1996 (current version from 1 July 2026) on legislation.nsw.gov.au, the NSW Police Firearms (Longarms) Users Guide and the NSW Government's 1 July 2026 release, checked November 2026",
      source: { name: "NSW Legislation: Firearms Act 1996", url: "https://legislation.nsw.gov.au/view/whole/html/inforce/current/act-1996-046" },
    },
  nzham: {
      answer:
        "The New Zealand amateur radio exam leads to the General Amateur Operator's Certificate of Competency (GAOC) and a ZL callsign, which together let you transmit under the General User Radio Licence for Amateur Radio Operators. Radio Spectrum Management (RSM, part of MBIE) sets the rules, and the syllabus is the international HAREC syllabus. NZART runs the exam through RSM-approved Approved Radio Examiners (ARXs): each paper has 60 multiple-choice questions, one drawn from every ten in a public 600-question bank across 30 topics, with 2 hours allowed, and 40 or more correct answers pass. A calculator may be used. A pass is recorded on an exam result notice, then the ARX issues the certificate and callsign. Only New Zealand citizens and permanent residents can normally be granted a GAOC.",
      rows: [
        { label: "Questions", value: "60 multiple choice, one from every ten in 30 syllabus topics" },
        { label: "Pass mark", value: "40 or more correct answers" },
        { label: "Time", value: "2 hours; a calculator is allowed" },
        { label: "Syllabus", value: "HAREC (CEPT T/R 61-02), set out by NZART in 30 topics" },
        { label: "Run by", value: "NZART through RSM-approved Approved Radio Examiners (ARXs)" },
        { label: "You get", value: "A General Amateur Operator's Certificate and a ZL callsign" },
        { label: "First 3 months", value: "No 5 to 25 MHz until 3 months and 50 logged contacts" },
      ],
      basedOn: "NZART's 2025 Examination Procedure and Study Guide (19/10/2025), RSM PIB 46 Issue 19.1 (July 2025) and the General User Radio Licence for Amateur Radio Operators Notice 2025, checked November 2026",
      source: { name: "RSM: Get a certificate and/or callsign", url: "https://www.rsm.govt.nz/licensing/how-do-i/get-a-certificate-callsign" },
    },
  cadc: {
      answer:
        "The IC&RC Alcohol and Drug Counselor (ADC) exam is the certification exam of the International Certification & Reciprocity Consortium, used by many US state boards for their alcohol and drug counselor credential (called CADC, LADC, CAC or another name depending on the state). IC&RC's candidate guide (effective November 2022) lists 150 multiple-choice questions, 125 scored and 25 unscored pretest, in 3 hours, each with three or four choices and one best answer. It covers Scientific Principles of Substance Use and Co-Occurring Disorders (25%), Evidence-Based Screening and Assessment (20%), Evidence-Based Treatment, Counseling, and Referral (30%) and Professional, Ethical, and Legal Responsibilities (25%). Prometric delivers it on computer at a test center or by remote proctoring where the board allows it. Scores are scaled from 200 to 800 and 500 passes; a candidate who fails waits at least 90 days to retest.",
      rows: [
        { label: "Questions", value: "150 (125 scored, 25 pretest), three or four choices each" },
        { label: "Time", value: "3 hours" },
        { label: "Pass mark", value: "Scaled score of 500 (scale 200 to 800)" },
        { label: "Largest domain", value: "Treatment, Counseling, and Referral, 30%" },
        { label: "Where", value: "Prometric test centers, or remote proctoring if your board allows it" },
        { label: "Retakes", value: "At least 90 days after the previous attempt" },
        { label: "Run by", value: "IC&RC, through its member state boards" },
      ],
      basedOn: "IC&RC's ADC Exam Candidate Guide (effective November 2022) and the IC&RC General Candidate Guide (2025), checked November 2026",
      source: { name: "IC&RC: credentials and candidate guides", url: "https://internationalcredentialing.org/icrc-credentials/credentials/" },
    },
  uksqe1: {
      answer:
        "SQE1 is the first stage of the Solicitors Qualifying Examination, set by the Solicitors Regulation Authority (SRA) for qualifying as a solicitor in England and Wales. It is two closed book assessments of single best answer questions with five options: FLK1 (business law and practice, dispute resolution, contract, tort, the legal system with constitutional, administrative and EU law, and legal services) and FLK2 (property practice, wills and the administration of estates, solicitors accounts, land law, trusts, criminal liability and criminal law and practice), with ethics tested across both. From January 2027 each assessment has 170 questions, in two sessions of 85 questions of 2 hours 33 minutes each. The SRA sets the pass mark for each sitting as a number of correct answers, and you must pass FLK1 and FLK2 separately.",
      rows: [
        { label: "Assessments", value: "FLK1 and FLK2, each passed separately" },
        { label: "Questions", value: "170 per assessment from January 2027 (180 before), single best answer from five options" },
        { label: "Time", value: "Two sessions of 85 questions per assessment, 2 hours 33 minutes each" },
        { label: "Pass mark", value: "Set by the SRA for each sitting; scores reported on 0 to 500 with the pass at 300" },
        { label: "Attempts", value: "Three per assessment, within six years of your first SQE assessment" },
        { label: "Format", value: "Closed book; ethics and professional conduct tested in both assessments" },
        { label: "Run by", value: "Solicitors Regulation Authority (SRA)" },
      ],
      basedOn: "the SRA SQE1 Assessment Specification (applicable from 1 September 2026, updated April 2026), the SRA SQE Assessment Regulations and the SRA's September 2026 SQE update, checked November 2026",
      source: { name: "SRA: SQE1 Assessment Specification", url: "https://sqe.sra.org.uk/docs/default-source/pdfs/sqe1-assessment-specification-(from-1-september-2026).pdf?sfvrsn=9a3f672d_2" },
    },
  auham: {
    answer:
      "The Foundation exam is the entry-level Australian amateur radio exam for an ACMA recognition certificate (Foundation). It has a 25-question multi-choice paper on theory and regulations, 30 minutes when sat in one session, and a practical assessment of operating a station. You need 70 percent, 18 of 25, plus competence in every practical element. Exams are run free by ACMA accredited assessors; after passing you apply to the ACMA for the certificate and a call sign. Foundation operators may use parts of the 80, 40, 15, 10 and 2 metre and 70 centimetre bands at up to 10 watts PEP under the Amateur Class Licence.",
    rows: [
      { label: "Multi-choice paper", value: "25 questions on theory and regulations, 30 minutes" },
      { label: "Pass mark", value: "70% (18 of 25), plus every practical element" },
      { label: "Practical", value: "Operating a station, mainly syllabus section 8" },
      { label: "Run by", value: "ACMA accredited assessors (free to sit)" },
      { label: "Resit", value: "At least 3 months later, on a different paper" },
      { label: "Foundation power", value: "10 W peak envelope power (pX)" },
    ],
    basedOn: "the ACMA recognition certificate (Foundation) Syllabus and examination information (February 2024), ACMA's qualifications page and the Radiocommunications (Amateur Stations) Class Licence 2023, checked November 2026",
    source: { name: "ACMA: Qualifications to operate amateur radio", url: "https://www.acma.gov.au/qualifications-operate-amateur-radio" },
  },
  grol: {
    answer:
      "The FCC General Radiotelephone Operator License (GROL, license class PG) is the commercial license needed to adjust, maintain or internally repair FCC-licensed radiotelephone transmitters in the aviation, maritime and international fixed public services. You earn it by passing two written elements with a Commercial Operator License Examination Manager (COLEM): Element 1, basic radio law and operating practice, 24 questions with 18 correct to pass; and Element 3, general radiotelephone electronics, 100 questions with 75 correct to pass. Questions come from FCC pools approved in June 2009. You then file FCC Form 605 in ULS with your Proof of Passing Certificates, and the license is issued for your lifetime.",
    rows: [
      { label: "Element 1", value: "24 questions, 18 correct to pass (radio law and operating practice)" },
      { label: "Element 3", value: "100 questions, 75 correct to pass (general radiotelephone)" },
      { label: "Question pools", value: "FCC Elements 1 and 3, approved June 25, 2009" },
      { label: "Given by", value: "Commercial Operator License Examination Managers (COLEMs)" },
      { label: "License term", value: "Holder's lifetime" },
      { label: "Apply with", value: "FCC Form 605 in ULS and your Proof of Passing Certificates" },
    ],
    basedOn: "the FCC commercial radio operator license pages, 47 CFR 13.201 and 13.203, and FCC Public Notice DA 09-1417, checked November 2026",
    source: { name: "FCC: Types of commercial radio operator licenses", url: "https://www.fcc.gov/types-licenses" },
  },
  ukdrone: {
      answer:
        "In the UK, anyone flying a drone or model aircraft of 100g or more needs a Flyer ID from the Civil Aviation Authority (CAA), and the person responsible for one of 250g or more, or 100g or more with a camera, needs an Operator ID. To get a Flyer ID you pass the CAA's free online theory test: 40 multiple-choice questions with a pass mark of 30, open book with the Drone and Model Aircraft Code, based on the rules in force from 1 January 2026. A Flyer ID lasts five years and lets you fly in the Over People (A1) and Far from People (A3) subcategories. Flying a UK2 class drone near people in the Near People (A2) subcategory also needs the A2 Certificate of Competency, taken with a CAA-recognised assessment entity after self-practical training: a theory exam of at least 30 multiple-choice questions on meteorology, UAS flight performance and ground risk mitigations, passed at 75%.",
      rows: [
        { label: "Flyer ID test", value: "40 multiple-choice questions, pass mark 30, open book, free" },
        { label: "Who needs it", value: "Anyone flying a drone or model aircraft of 100g or more (from 1 January 2026)" },
        { label: "Flyer ID lasts", value: "5 years, renewed by passing the test again" },
        { label: "Operator ID", value: "From 250g, or 100g with a camera; operator 18 or over; renewed every year" },
        { label: "A2 CofC exam", value: "At least 30 questions, 75% to pass, at a CAA-recognised assessment entity" },
        { label: "A2 CofC lasts", value: "5 years" },
        { label: "Run by", value: "UK Civil Aviation Authority (CAA)" },
      ],
      basedOn: "the CAA Drone and Model Aircraft Code (updated March 2026), the CAA Flyer ID theory test page, the A2 CofC page and AMC2 UAS.OPEN.030(2)(c), checked November 2026",
      source: { name: "CAA: Prepare for the Flyer ID theory test", url: "https://www.caa.co.uk/drones/getting-started-with-drones-and-model-aircraft/prepare-for-the-flyer-id-theory-test/" },
    },
  nzdrone: {
      answer:
        "New Zealand drones and model aircraft are flown under Civil Aviation Rule Part 101, made by the Civil Aviation Authority of New Zealand (CAA); since 22 December 2025 most of the detail for remotely piloted aircraft sits in the transport instrument CATI 101-1. A drone must weigh 25 kg or less (15 to 25 kg needs an approved person or organisation), stay in visual line of sight, below the cloud base and below 400 ft above ground level, give way to all manned aircraft, and fly over people or property only with their consent. Flying unshielded within 4 km of an aerodrome needs a pilot qualification from an approved person or organisation (or supervision, or a Part 61 or Part 149 licence) plus ATC authorisation or the aerodrome operator's agreement, and controlled airspace needs prior ATC authorisation, applied for through Airshare, unless the flight is shielded. There is no single official exam: approved organisations under rule 101.202 issue pilot qualifications with their own assessments. Operations outside Part 101 need a Part 102 operator certificate.",
      rows: [
        { label: "Rules", value: "Part 101 and transport instrument CATI 101-1 (in force 22 December 2025)" },
        { label: "Weight limit", value: "25 kg; 15 to 25 kg needs an approved person or organisation" },
        { label: "Height limit", value: "400 ft above ground level, unless CATI 101-1's conditions are met" },
        { label: "Aerodromes", value: "4 km from the boundary, unless qualified and authorised or shielded" },
        { label: "Pilot qualification", value: "Issued by approved organisations under rule 101.202; no official exam or pass mark" },
        { label: "Outside Part 101", value: "Part 102 unmanned aircraft operator certificate" },
        { label: "Run by", value: "Civil Aviation Authority of New Zealand (CAA)" },
      ],
      basedOn: "CAA Part 101 consolidation (22 December 2025), CATI 101-1 and AC101-1 Revision 2, checked November 2026",
      source: { name: "CAA: Advisory Circular AC101-1, Remotely Piloted Aircraft Systems", url: "https://www.aviation.govt.nz/assets/rules/advisory-circulars/AC101-1a-Remotely-Piloted-Aircraft-Systems.pdf" },
    },
  crfsc: {
      answer:
        "The Canadian Restricted Firearms Safety Course (CRFSC) is the RCMP Canadian Firearms Program course for anyone who wants to acquire restricted firearms, such as most handguns. To apply for a Possession and Acquisition Licence for restricted firearms you must have passed both the CFSC and the CRFSC; a CFSC passed before February 1, 1999 counts for both. The course ends with a written test and a practical test. The RCMP does not publish the length or pass mark; course providers say the written test is multiple choice and the pass mark is 80% on each test. Since October 21, 2022 most individuals cannot acquire handguns under the national handgun freeze, but the course still covers all restricted firearms.",
      rows: [
        { label: "Tests", value: "A written test and a practical test" },
        { label: "Pass mark", value: "Not published by the RCMP; course providers say 80% on each test" },
        { label: "Who it is for", value: "Anyone who wants to acquire restricted firearms (RCMP: over 18)" },
        { label: "Licence", value: "A restricted PAL needs both the CFSC and the CRFSC" },
        { label: "Taught by", value: "Qualified instructors designated through the Chief Firearms Officer" },
        { label: "Topics", value: "Handgun parts and actions, ammunition, firing, care, the law, storage and transport" },
        { label: "Handgun freeze", value: "Most individuals cannot acquire handguns since October 21, 2022" },
      ],
      basedOn: "the RCMP Canadian Firearms Program safety course pages and PAL application notes (form RCMP 5592), the Firearms Act and its storage and transport regulations as current to 2026-10-19, and Public Safety Canada's handgun freeze page, checked November 2026",
      source: { name: "RCMP: Firearms safety courses", url: "https://rcmp.ca/en/firearms/firearms-safety-training-transport-and-storage/safety-courses" },
    },
  ascppbt: {
      answer:
        "The PBT(ASCP) exam is the phlebotomy technician certification exam of the American Society for Clinical Pathology Board of Certification (ASCP BOC), which earns the PBT(ASCP) credential (PBT(ASCPi) internationally). The BOC content guideline (revised September 25, 2025) gives 80 multiple-choice questions with one best answer in 2 hours, delivered as computer adaptive testing. Content areas are Specimen Collection 45 to 50%, Specimen Handling, Transport, and Processing 15 to 20%, Laboratory Operations 15 to 20%, and the Circulatory System, Waived and Point-of-Care Testing and Non-Blood Specimens 5 to 10% each. Regulatory questions are based on U.S. sources. The BOC reports a scaled score; guides say the scale is 100 to 999 with 400 to pass.",
      rows: [
        { label: "Questions", value: "80 multiple choice, one best answer" },
        { label: "Time", value: "2 hours" },
        { label: "Format", value: "Computer adaptive testing (CAT)" },
        { label: "Largest area", value: "Specimen Collection, 45 to 50%" },
        { label: "Pass mark", value: "Scaled score; guides say 400 on a 100 to 999 scale" },
        { label: "Run by", value: "ASCP Board of Certification (BOC)" },
      ],
      basedOn: "The ASCP BOC Phlebotomy Technician PBT(ASCP) and PBT(ASCPi) Examination Content Guideline (revised September 25, 2025), checked November 2026",
      source: { name: "ASCP BOC: PBT(ASCP) Examination Content Guideline", url: "https://ascpcontentwebsite.blob.core.windows.net/boccontent/docs/default-source/explore-credentials/content-guidelines/ascp_ascpi_pbt_content_guideline.pdf?sfvrsn=aa1319c7_1" },
    },
  rpt: {
      answer:
        "The Registered Phlebotomy Technician (RPT) exam is the certification exam of American Medical Technologists (AMT) for phlebotomists, which earns the RPT (AMT) credential. AMT's examination specifications list 200 four-option multiple-choice questions in eight work areas: Obtaining Blood Samples 68 (34%), Specimen Collection and Processing 30 (15%), Safety Standards and Procedures 30 (15%), Time Management and Assignment Organization 20 (10%), Legal, Ethical, and Professional Considerations 20 (10%), Professional Communications 11 (5.5%), Clerical Skills and Duties 11 (5.5%) and Terminology, Anatomy, and Physiology 10 (5%). The exam is taken on a computer in 2.5 hours, scheduled through Pearson VUE or by a candidate's school, and may include unscored pretest items. Scores are scaled from 0 to 100, and 70 is the minimum passing score; it is not a percentage. A candidate who fails retakes the whole exam and may test up to four times in all.",
      rows: [
        { label: "Questions", value: "200 multiple choice, four options, single best answer" },
        { label: "Time", value: "2.5 hours" },
        { label: "Pass mark", value: "Scaled score of 70 (scale 0 to 100, not a percentage)" },
        { label: "Largest area", value: "Obtaining Blood Samples, 68 questions (34%)" },
        { label: "Where", value: "Computer based, scheduled through Pearson VUE or your school" },
        { label: "Retakes", value: "Whole exam, up to four attempts in all, with a retest fee" },
        { label: "Run by", value: "American Medical Technologists (AMT)" },
      ],
      basedOn: "AMT's RPT Certification Competencies and Examination Specifications (2025) and the AMT Candidate Handbook (revised April 2026), checked November 2026",
      source: { name: "AMT: Registered Phlebotomy Technician exam", url: "https://americanmedtech.org/phlebotomy-technician/rpt-exam" },
    },
  hspachl: {
      answer:
        "The Certified Healthcare Leader (CHL) exam is the Healthcare Sterile Processing Association's (HSPA) certification exam for sterile processing managers and supervisors. HSPA's handbook gives it 150 multiple-choice questions, 125 scored and 25 unscored pretest items, taken on a computer at a Prometric test center in 3 hours. Pass or fail depends on the number of scored questions answered correctly against a passing point HSPA sets by the Angoff method and does not publish as a percentage. The content outline revised August 2025 and updated January 2026 has four sections: Planning and Decision Making 25%, Organizing 23%, Leading 29%, and Governing and Compliance 23%. A current CRCST is required, and from October 2026 HSPA also asks for 12 months of sterile processing or leadership experience or an associate degree.",
      rows: [
        { label: "Questions", value: "150 multiple choice (125 scored, 25 pretest)" },
        { label: "Time", value: "3 hours" },
        { label: "Pass mark", value: "Set number of scored questions correct (Angoff method); no percentage published" },
        { label: "Content", value: "Leading 29%, Planning 25%, Organizing 23%, Governing and Compliance 23%" },
        { label: "Eligibility", value: "Current CRCST, plus (from Oct 2026) 12 months of SP or leadership experience or an associate degree" },
        { label: "Where", value: "Computer based at Prometric test centers" },
        { label: "Renewal", value: "Every year, with continuing education; CRCST must stay current" },
        { label: "Run by", value: "Healthcare Sterile Processing Association (HSPA)" },
      ],
      basedOn: "HSPA's CHL Exam Content Outline (revised August 2025, updated January 2026), CHL eligibility update page and Certification Handbook (revised January 2026), checked November 2026",
      source: { name: "HSPA: Certified Healthcare Leader (CHL)", url: "https://myhspa.org/certification/certification-overview/certified-healthcare-leader-chl/" },
    },
  hspacer: {
      answer:
        "The Certified Endoscope Reprocessor (CER) exam is the Healthcare Sterile Processing Association's (HSPA) certification exam for people who pre-clean, leak test, clean, inspect, disinfect or sterilize, transport and store endoscopes. HSPA's handbook gives it 150 multiple-choice questions, 125 scored and 25 unscored pretest items, taken on a computer at a Prometric test center in 3 hours. Pass or fail depends on the number of scored questions answered correctly against a passing point HSPA sets by the Angoff method and does not publish as a percentage. CER is a standalone certification: the CRCST is not required, but candidates need at least three months of hands-on endoscope reprocessing experience within the past three years, and certification is renewed every year with continuing education.",
      rows: [
        { label: "Questions", value: "150 multiple choice (125 scored, 25 pretest)" },
        { label: "Time", value: "3 hours" },
        { label: "Pass mark", value: "Set number of scored questions correct (Angoff method); no percentage published" },
        { label: "Largest section", value: "Endoscope processing steps, 32%" },
        { label: "Eligibility", value: "Three months of hands-on endoscope reprocessing within the past three years" },
        { label: "Where", value: "Computer based at Prometric test centers" },
        { label: "Renewal", value: "Every year, with continuing education" },
        { label: "Run by", value: "Healthcare Sterile Processing Association (HSPA)" },
      ],
      basedOn: "HSPA's CER Exam Content Outline (revised May 2022) and Certification Handbook (revised January 2026), checked November 2026",
      source: { name: "HSPA: Certified Endoscope Reprocessor (CER)", url: "https://myhspa.org/certification/certification-overview/certified-endoscope-reprocessor-cer/" },
    },
  qabaabat: {
      answer:
        "The ABAT exam is the certification exam for the Applied Behavior Analysis Technician credential from the Qualified Applied Behavior Analysis Credentialing Board (QABA), an entry-level credential for technicians who carry out ABA treatment plans and collect data under the supervision of a QBA, QASP-S, BCBA, BCaBA or other qualified professional. Candidates first complete 40 hours of approved coursework, 15 hours of supervised fieldwork and the application. The exam has 125 questions in 2 hours: 100 scored and 25 unscored pretest questions that are not identified. It is taken online with a live proctor, and the pass point is 72%, with a pass or fail result given right away. QABA's test specifications spread the 100 scored questions over 14 domains, led by autism spectrum disorder basics (12%), functional analysis (11%) and person-centered planning (10%).",
      rows: [
        { label: "Questions", value: "125 (100 scored, 25 unscored pretest)" },
        { label: "Time", value: "2 hours" },
        { label: "Pass mark", value: "72%, pass or fail shown right after the exam" },
        { label: "Content", value: "14 domains (ABAT job analysis test specifications)" },
        { label: "Biggest domain", value: "Autism Spectrum Disorder Basics, 12 of 100" },
        { label: "Retakes", value: "Second attempt right away, then 7 days before a third or fourth; at most 8 in a year" },
        { label: "Where", value: "Online, live-proctored by Premier Proctoring" },
        { label: "Run by", value: "Qualified Applied Behavior Analysis Credentialing Board (QABA)" },
      ],
      basedOn: "QABA's ABAT job analysis test specifications (reviewed August 2023), the ABAT Competency Standards (January 2023) and the ABAT Candidate Handbook (January 2026), checked November 2026",
      source: { name: "QABA: ABAT certification", url: "https://qababoard.com/pages/?p=8977" },
    },
  bcaba: {
      answer:
        "The BCaBA exam is the Behavior Analyst Certification Board's certification exam for Board Certified Assistant Behavior Analysts, the undergraduate-level credential in behavior analysis; BCaBAs practice under the supervision of a BCBA and may supervise RBTs. It has 175 multiple-choice questions in 4 hours, 150 scored and 25 unscored, each with 4 options and 1 correct answer, taken in English on a computer at Pearson VUE testing centers. It follows the BCaBA Test Content Outline (6th ed.): 90 tasks in 9 domains, led by behavior-change procedures (15%). The result is pass or fail against a passing score set by the modified Angoff method, not published as a percentage. Candidates may test up to 8 times in the 2-year authorization period, 30 days apart.",
      rows: [
        { label: "Questions", value: "175 multiple choice (150 scored, 25 unscored), 4 options each" },
        { label: "Time", value: "4 hours" },
        { label: "Pass mark", value: "Pass/fail; passing score set by modified Angoff, no published percentage" },
        { label: "Content", value: "9 domains, 90 tasks (6th ed. outline)" },
        { label: "Biggest domain", value: "Behavior-Change Procedures, 22 of 150" },
        { label: "Retakes", value: "Up to 8 attempts in 2 years, 30 days apart" },
        { label: "Where", value: "Pearson VUE testing centers, English only" },
        { label: "Run by", value: "Behavior Analyst Certification Board (BACB)" },
      ],
      basedOn: "The BACB BCaBA Test Content Outline (6th ed.) and the BCaBA Handbook (updated October 2026), checked November 2026",
      source: { name: "BACB: BCaBA certification", url: "https://www.bacb.com/bcaba/" },
    },
  bcba: {
      answer:
        "The BCBA exam is the Behavior Analyst Certification Board's certification exam for Board Certified Behavior Analysts, the graduate-level credential in behavior analysis. It has 185 multiple-choice questions in 4 hours, 175 scored and 10 unscored, each with 4 options and 1 correct answer, taken in English on a computer at Pearson VUE testing centers. It follows the BCBA Test Content Outline (6th ed.): 104 tasks in 9 domains, from concepts and principles and behavior-change procedures (14% each) to behaviorism and philosophical foundations (5%). The result is pass or fail against a passing score set by the modified Angoff method, not published as a percentage. Candidates may test up to 8 times in the 2-year authorization period, 30 days apart.",
      rows: [
        { label: "Questions", value: "185 multiple choice (175 scored, 10 unscored), 4 options each" },
        { label: "Time", value: "4 hours" },
        { label: "Pass mark", value: "Pass/fail; passing score set by modified Angoff, no published percentage" },
        { label: "Content", value: "9 domains, 104 tasks (6th ed. outline)" },
        { label: "Biggest domains", value: "Behavior-Change Procedures 25 and Concepts and Principles 24 of 175" },
        { label: "Retakes", value: "Up to 8 attempts in 2 years, 30 days apart" },
        { label: "Where", value: "Pearson VUE testing centers, English only" },
        { label: "Run by", value: "Behavior Analyst Certification Board (BACB)" },
      ],
      basedOn: "The BACB BCBA Test Content Outline (6th ed.) and the BCBA Handbook (updated November 2026), checked November 2026",
      source: { name: "BACB: BCBA certification", url: "https://www.bacb.com/bcba/" },
    },
  aufirearmsqld: {
      answer:
        "In Queensland, a person applying for a weapons licence must show adequate knowledge of safety practices, usually by completing an approved safety training course within 1 year before applying (Weapons Act 1990, s 10AA). The approved course is 11029NAT Course in Firearms and Weapons Safety, owned by the Queensland Police Service and run by approved training providers, with a core unit on weapons legislation and community safety and a unit for each weapon category. Licences are issued by the Queensland Police Service Weapons Licensing. An adult licence needs a genuine reason, such as sports or target shooting with club membership or recreational shooting with written landowner permission, access to secure storage, and a 28-day waiting period. Category A and B licences run for up to 10 years.",
      rows: [
        { label: "Course", value: "11029NAT Course in Firearms and Weapons Safety (approved for Queensland licensing)" },
        { label: "When", value: "Completed within 1 year before applying for the licence" },
        { label: "Licence age", value: "18 for an adult licence; minor's licence from 11" },
        { label: "Waiting period", value: "28 days after lodging, unless exceptional circumstances" },
        { label: "Licence term", value: "Up to 10 years for category A or B, 5 years for other categories" },
        { label: "Course owner", value: "Queensland Police Service Weapons Licensing Group" },
      ],
      basedOn: "The Weapons Act 1990 and Weapons Regulation 2016 on legislation.qld.gov.au and the 11029NAT record on training.gov.au, checked November 2026",
      source: { name: "Queensland Legislation: Weapons Act 1990", url: "https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-1990-071" },
    },
  timestables: {
    answer:
      "The Multiplication Tables Check (MTC) is a statutory on-screen check for Year 4 pupils in England, taken at school in June. Children answer 25 multiplication questions on the 2 to 12 times tables, with 6 seconds to type each answer and a 3-second pause between questions. It is multiplication only, the 6, 7, 8, 9 and 12 times tables come up most, and a fact and its reverse (such as 8 × 6 and 6 × 8) never appear in the same check. There is no pass mark; schools see each child's score out of 25.",
    rows: [
      { label: "Who takes it", value: "Year 4 pupils in England, in June" },
      { label: "Questions", value: "25, multiplication only, 2 to 12 times tables" },
      { label: "Time", value: "6 seconds a question, 3-second pause between" },
      { label: "Passing score", value: "No pass mark; a score out of 25" },
      { label: "Curriculum", value: "2, 5 and 10 in Year 2; 3, 4 and 8 in Year 3; all to 12 × 12 in Year 4" },
      { label: "Given by", value: "The child's school, on the Standards and Testing Agency service" },
    ],
    basedOn: "the national curriculum in England for mathematics and the Standards and Testing Agency's multiplication tables check assessment framework",
    source: { name: "Standards and Testing Agency: multiplication tables check assessment framework", url: "https://www.gov.uk/government/publications/multiplication-tables-check-assessment-framework" },
    tigertest:
      "Tigertest has four 25-question practice checks (the Year 2 tables, the Year 3 tables, then two full Year 4 checks) and six drills that each start with a short lesson: a trick for every table, dividing and word problems. All of it is free with no account required.",
  },
  ged: {
    answer:
      "The GED is four separate subject tests: Reasoning Through Language Arts (150 minutes, including a 45-minute essay), Mathematical Reasoning (115 minutes), Science (90 minutes) and Social Studies (70 minutes), taken on a computer at a Pearson VUE test center or online with a proctor. Each subject is scored 100 to 200, and 145 passes (165 is College Ready, 175 College Ready plus Credit). The fee is set per subject and varies by state.",
    rows: [
      { label: "Subjects", value: "RLA, Mathematical Reasoning, Science, Social Studies (taken separately)" },
      { label: "Time", value: "150, 115, 90 and 70 minutes; RLA includes a 45-minute essay" },
      { label: "Passing score", value: "145 on a 100 to 200 scale, per subject" },
      { label: "Calculator", value: "On-screen TI-30XS on Math (all but 5 questions), Science and Social Studies" },
      { label: "Fee", value: "Per subject; varies by state" },
      { label: "Given by", value: "GED Testing Service, at Pearson VUE test centers or online proctored" },
    ],
    basedOn: "the assessment targets in the GED Testing Service Assessment Guide for Educators (October 2020 edition)",
    source: { name: "GED Testing Service Assessment Guide for Educators", url: "https://www.ged.com/content/dam/websites/ged/resources/en/assessment-guide-for-educators-all-subjects.pdf" },
    tigertest:
      "Tigertest has two full-length GED practice tests covering all four subjects, with a percent score per subject and six skill drills that teach the basics first. All of it is free with no account required; the essay is not modeled.",
  },
  tabe: {
    answer:
      "TABE (Tests of Adult Basic Education) is a placement and progress test published by Data Recognition Corporation (DRC) and used by adult education, workforce and correctional programs. TABE 13&14, the current forms, has three subtests: Reading, Mathematics and Language, each at Levels E, M, D and A, with a short Locator test that decides which level to take. At Level D, Reading is 39 questions in two 50-minute parts, Mathematics 40 questions in parts of 45 and 15 minutes, and Language 33 questions in 50 minutes. There is no pass mark: DRC reports scale scores, and each program sets the score it needs.",
    rows: [
      { label: "Subtests", value: "Reading, Mathematics, Language (any can be given alone)" },
      { label: "Levels", value: "E, M, D and A, chosen per subject by the Locator test" },
      { label: "Level D questions", value: "Reading 39, Mathematics 40, Language 33" },
      { label: "Level D time", value: "Reading 50 + 50 min, Math 45 + 15 min, Language 50 min" },
      { label: "Question types", value: "Multiple choice; evidence-based items in Reading; gridded response in Math" },
      { label: "Passing", value: "No pass mark from DRC; programs set their own cut scores" },
      { label: "Delivery", value: "Online (DRC INSIGHT) or on paper, through an adult education program" },
      { label: "Published by", value: "Data Recognition Corporation (DRC)" },
    ],
    basedOn: "DRC's TABE 13&14 Level D blueprints and TABE 13&14 Maximum Allowable Testing Times",
    source: { name: "TABE 13&14 blueprints (DRC)", url: "https://tabetest.com/resources-2/testing-information/blue-prints-1314/" },
    tigertest:
      "Tigertest has two TABE practice tests at Level D covering Reading, Mathematics and Language at the real pace, each scored as a percent correct per subject, plus seven drills (three open with the basics). All of it is free with no account required. Levels E, M and A and DRC's scale scores are not modeled.",
  },
  hiset: {
    answer:
      "The HiSET is a high school equivalency test owned and run by PSI. It has five subtests, each taken and scored on its own: Language Arts - Reading (50 multiple-choice questions in 65 minutes), Language Arts - Writing (60 multiple-choice questions and one essay in 120 minutes), Mathematics (55 questions in 90 minutes), Science (60 questions in 80 minutes) and Social Studies (60 questions in 70 minutes). Each subtest is scored 1 to 20. To pass, you need at least 8 on every subtest, at least 2 out of 6 on the essay and a total of at least 45 across all five. It can be taken on a computer or on paper, at a test center or at home with a remote proctor, and the fee includes two free retests within 12 months.",
    rows: [
      { label: "Subtests", value: "Reading, Writing, Mathematics, Science, Social Studies (taken separately)" },
      { label: "Questions", value: "50, 60 plus an essay, 55, 60 and 60, all four-option multiple choice" },
      { label: "Time", value: "65, 120, 90, 80 and 70 minutes (7 hr 5 min in English)" },
      { label: "Scoring", value: "1 to 20 per subtest; the essay is scored 1 to 6" },
      { label: "Passing", value: "8 or more on each subtest, 2 or more on the essay, 45 or more in total" },
      { label: "Calculator", value: "Calculator neutral: the test center provides one on request" },
      { label: "Delivery", value: "Computer or paper, at a test center or at home with a remote proctor" },
      { label: "Given by", value: "PSI Services LLC" },
    ],
    basedOn: "PSI's HiSET Test at a Glance (TAAG) and the HiSET Test Taker Bulletin 2026",
    source: { name: "HiSET Test at a Glance (PSI)", url: "https://hiset.org/wp-content/uploads/2025/05/taag.pdf" },
    tigertest:
      "Tigertest has two HiSET practice tests covering all five subtests at the real pace, each scored with an estimated 1 to 20 per subtest and an estimated total, plus 15 drills (ten open with the basics). All of it is free with no account required; the essay is not modeled.",
  },
  sat: {
    answer:
      "The digital SAT has 98 questions in 2 hours 14 minutes: Reading and Writing (54 questions, two 32-minute modules) and Math (44 questions, two 35-minute modules). It is adaptive by module and scored 400 to 1600, with each section scored 200 to 800. There is no pass mark; colleges set their own expectations.",
    rows: [
      { label: "Questions", value: "98 (54 Reading and Writing, 44 Math)" },
      { label: "Time", value: "2 hours 14 minutes, plus a 10-minute break" },
      { label: "Score", value: "400 to 1600 (200 to 800 per section)" },
      { label: "Calculator", value: "Allowed on all of Math (built-in graphing calculator)" },
      { label: "Given by", value: "College Board, in the Bluebook app" },
    ],
    basedOn: "the published digital SAT specifications",
    source: { name: "College Board", url: "https://satsuite.collegeboard.org/sat" },
    tigertest:
      "Tigertest has two full-length adaptive SAT practice tests with score estimates and skill drills. All of it is free with no account required.",
  },
  act: {
    answer:
      "The enhanced ACT (2025 format) has English (50 questions, 35 minutes), Math (45 questions, 50 minutes) and Reading (36 questions, 40 minutes), with Science (40 questions, 40 minutes) and Writing optional. Each section is scored 1 to 36, and the composite is the average of English, Math and Reading. Every question has four answer choices.",
    rows: [
      { label: "Questions", value: "131 core (171 with Science)" },
      { label: "Time", value: "2 hours 5 minutes core (2 hours 45 minutes with Science)" },
      { label: "Score", value: "1 to 36 per section; composite of English, Math, Reading" },
      { label: "Calculator", value: "Allowed on the whole Math section" },
      { label: "Given by", value: "ACT, Inc." },
    ],
    basedOn: "the published enhanced ACT specifications",
    source: { name: "ACT", url: "https://www.act.org" },
    tigertest:
      "Tigertest has two full-length ACT practice tests in the enhanced format with score estimates and skill drills. All of it is free with no account required.",
  },
  cdl: {
    answer:
      "The CDL general knowledge test typically has 50 multiple-choice questions, and you need 40 correct (80%) to pass. It is taken at your state's licensing agency and is required for every class of commercial driver's license. Questions come from the CDL manual: inspection, safe driving, braking, cargo and emergencies.",
    rows: [
      { label: "Questions", value: "50 (typical)" },
      { label: "Passing score", value: "80% (40 correct)" },
      { label: "Where", value: "Your state's driver licensing office" },
      { label: "Required for", value: "Class A, B and C commercial licenses" },
    ],
    basedOn: "the FMCSA-based CDL manual every state uses",
    source: { name: "FMCSA", url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license" },
  },
  cdlx: {
    answer:
      "Each CDL endorsement has its own knowledge test, and each needs 80% to pass. The HazMat (H) test has 30 questions in most states and also requires a TSA security threat assessment; the air brakes test has 25 questions and removes the L restriction. Combination vehicles is required for a Class A license.",
    rows: [
      { label: "Tests", value: "HazMat, air brakes, combination, tank (N), passenger (P)" },
      { label: "HazMat questions", value: "30 in most states" },
      { label: "Air brakes questions", value: "25" },
      { label: "Passing score", value: "80% on each test" },
      { label: "Where", value: "Your state's driver licensing office" },
    ],
    basedOn: "FMCSA CDL manual sections 4, 5, 6, 8 and 9",
    source: { name: "FMCSA", url: "https://www.fmcsa.dot.gov/registration/commercial-drivers-license" },
  },
  moto: {
    answer:
      "Most states' motorcycle permit test has 20 to 30 multiple-choice questions and needs about 80% to pass, for example 20 of 25 in California. Nearly every state writes it from the Motorcycle Safety Foundation's Motorcycle Operator Manual. Some states waive it for riders who finish an approved course.",
    rows: [
      { label: "Questions", value: "20 to 30, depending on the state" },
      { label: "Passing score", value: "About 80%" },
      { label: "Where", value: "Your state's driver licensing office" },
      { label: "Based on", value: "MSF Motorcycle Operator Manual" },
    ],
    basedOn: "the MSF Motorcycle Operator Manual",
    source: { name: "Motorcycle Safety Foundation", url: "https://msf-usa.org" },
  },
  civics: {
    answer:
      "On the 2025 US citizenship civics test, a USCIS officer asks up to 20 questions from the official list of 128, and you must answer 12 correctly. The test is oral, not multiple choice, and stops at 12 correct or 9 incorrect. It applies to applications filed on or after October 20, 2025; earlier applicants take the 2008 test (10 asked, 6 to pass).",
    rows: [
      { label: "Questions asked", value: "Up to 20, from a list of 128" },
      { label: "Passing score", value: "12 correct" },
      { label: "Format", value: "Oral, at the naturalization interview" },
      { label: "Given by", value: "USCIS" },
    ],
    basedOn: "the 2025 USCIS civics question list",
    source: { name: "USCIS", url: "https://www.uscis.gov/citizenship" },
  },
  part107: {
    answer:
      "The FAA Part 107 knowledge test (Unmanned Aircraft General) has 60 multiple-choice questions in 2 hours, and 70% (42 correct) passes. It is taken at a PSI testing center after you get an FAA Tracking Number from IACRA. It covers regulations, airspace, weather, loading and performance, and operations.",
    rows: [
      { label: "Questions", value: "60" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "70% (42 correct)" },
      { label: "Where", value: "PSI testing center" },
      { label: "Given by", value: "FAA" },
    ],
    basedOn: "the FAA Remote Pilot Airman Certification Standards",
    source: { name: "FAA", url: "https://www.faa.gov/uas/commercial_operators" },
  },
  hamgeneral: {
    answer:
      "The ham radio General exam (FCC Element 3) has 35 multiple-choice questions, and 26 correct (about 74%) passes. Every question comes word for word from the public NCVEC pool; the 2023-2027 General pool runs from July 1, 2023 to June 30, 2027. You need a Technician license (Element 2) too, and a team of three volunteer examiners holding Advanced or Extra licenses gives it.",
    rows: [
      { label: "Questions", value: "35, one from each pool group" },
      { label: "Passing score", value: "26 correct (about 74%)" },
      { label: "Question pool", value: "NCVEC 2023-2027 General, 423 live questions" },
      { label: "Also needed", value: "Element 2 (Technician)" },
      { label: "Given by", value: "Teams of 3 volunteer examiners" },
    ],
    basedOn: "the official NCVEC 2023-2027 General pool (6th errata, February 2026)",
    source: { name: "FCC 47 CFR 97.503", url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/subpart-F/section-97.503" },
    tigertest:
      "Tigertest has 418 of the 423 live General pool questions with explanations (the 5 that need the G7-1 schematic are left out), free to start with no account required.",
  },
  ham: {
    answer:
      "The ham radio Technician exam (FCC Element 2) has 35 multiple-choice questions, and 26 correct (about 74%) passes. Every question comes word for word from the public NCVEC pool; the 2026-2030 pool runs from July 1, 2026 to June 30, 2030. Volunteer examiners give it, no Morse code is required, and the license lasts 10 years.",
    rows: [
      { label: "Questions", value: "35, one from each pool group" },
      { label: "Passing score", value: "26 correct (about 74%)" },
      { label: "Question pool", value: "NCVEC 2026-2030 (409 questions)" },
      { label: "Given by", value: "Volunteer examiner teams" },
    ],
    basedOn: "the official NCVEC 2026-2030 Technician pool",
    source: { name: "NCVEC", url: "https://www.ncvec.org" },
    tigertest:
      "Tigertest has 397 of the 409 official pool questions with explanations (the 12 that need a schematic figure are left out), free to start with no account required.",
  },
  hamextra: {
    answer:
      "The ham radio Amateur Extra exam (FCC Element 4) has 50 multiple-choice questions, and 37 correct (74%) passes. The exam takes one question from each of the 50 groups in the public NCVEC pool, word for word; the 2024-2028 pool runs from July 1, 2024 to June 30, 2028. Volunteer examiners give it, and you need a General license or exam credit to take the upgrade. The Extra class carries every amateur privilege on every band.",
    rows: [
      { label: "Questions", value: "50, one from each pool group" },
      { label: "Passing score", value: "37 correct (74%)" },
      { label: "Question pool", value: "NCVEC 2024-2028 Extra pool (599 questions after the errata)" },
      { label: "Given by", value: "Volunteer examiner teams" },
    ],
    basedOn: "the official NCVEC 2024-2028 Extra class pool, 4th errata (February 4, 2026)",
    source: { name: "NCVEC", url: "https://ncvec.org/index.php/2024-2028-extra-class-question-pool-release" },
    tigertest:
      "Tigertest has 572 of the 599 official pool questions with original explanations (the 27 that need a pool figure are left out) in five 50-question exams, free to start with no account required.",
  },
  epa609: {
    answer: "EPA Section 609 certification covers motor vehicle air-conditioning refrigerant handling, recovery equipment, environmental effects and applicable rules. EPA-approved programs administer their own tests. MACS online/home testing uses 25 multiple-choice questions, is untimed and open book, and requires 21 correct (84%); classroom testing differs. Tigertest provides 100 original practice questions, not approved training or certification.",
    rows: [
      { label: "MACS online/home test", value: "25 multiple-choice questions" },
      { label: "MACS online/home conditions", value: "Untimed, open book" },
      { label: "MACS online/home passing score", value: "21 of 25 (84%)" },
      { label: "Tigertest practice", value: "Four 25-question tests; editorial weights" },
      { label: "Certification", value: "Through an EPA-approved program" },
    ],
    basedOn: "EPA Section 609 requirements and the January 2025 MACS training manual, checked November 18, 2026",
    source: { name: "MACS Section 609 certification information", url: "https://macsmobileairclimate.org/about-609-certification/" },
  },
  epa608: {
    answer:
      "The EPA Section 608 exam has four sections (Core, Type I, Type II, Type III) of 25 multiple-choice questions each, and you need 18 correct (72%) on each section. Core plus one type earns that type; Core plus all three is Universal certification, 100 questions in total. Type II and III are always proctored and closed book.",
    rows: [
      { label: "Questions", value: "25 per section, 100 for Universal" },
      { label: "Passing score", value: "18 of 25 (72%) per section" },
      { label: "Sections", value: "Core, Type I, Type II, Type III" },
      { label: "Given by", value: "EPA-approved certifying organizations" },
    ],
    basedOn: "EPA Section 608 technician certification requirements",
    source: { name: "US EPA", url: "https://www.epa.gov/section608" },
  },
  cna: {
    answer:
      "The CNA written exam (NNAAP, used by most states) has 70 multiple-choice questions, 60 scored, in about 90 minutes, and most states pass at roughly 70%. You must also pass a separate hands-on skills evaluation. Physical care skills are 61% of the exam, psychosocial care 13% and the role of the nurse aide 26%.",
    rows: [
      { label: "Questions", value: "70 (60 scored)" },
      { label: "Time", value: "About 90 minutes" },
      { label: "Passing score", value: "About 70% in most states" },
      { label: "Also required", value: "Hands-on skills evaluation" },
    ],
    basedOn: "the NNAAP written exam outline",
    source: { name: "NCSBN (NNAAP)", url: "https://www.ncsbn.org" },
  },
  ptcb: {
    answer:
      "The PTCB exam (PTCE) has 90 multiple-choice questions, 80 scored, with 110 minutes of testing time. It is scored 1,000 to 1,600 and 1,400 passes, which is roughly 70% correct. Since January 2026 it covers Medications 35%, Patient Safety 23.75%, Order Entry 22.5% and Federal Requirements 18.75%.",
    rows: [
      { label: "Questions", value: "90 (80 scored)" },
      { label: "Time", value: "110 minutes" },
      { label: "Passing score", value: "1,400 on a 1,000 to 1,600 scale" },
      { label: "Given by", value: "PTCB, at Pearson VUE centers" },
    ],
    basedOn: "the PTCE content outline effective January 2026",
    source: { name: "PTCB", url: "https://www.ptcb.org" },
  },
  phleb: {
    answer:
      "The NHA phlebotomy exam (CPT) has 120 multiple-choice questions, 100 scored, with 2 hours to finish. It is scored 200 to 500 and 390 passes. Routine blood collections are 28%, safety and compliance 26%, patient preparation 20%, processing 14% and special collections 12%.",
    rows: [
      { label: "Questions", value: "120 (100 scored)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "the NHA CPT 2025 test plan",
    source: { name: "NHA", url: "https://www.nhanow.com" },
  },
  ccma: {
    answer:
      "The NHA CCMA exam has 180 multiple-choice questions, 150 scored, with 3 hours to finish. It is scored 200 to 500 and 390 passes. Clinical patient care is 56% of the exam; the rest covers foundational knowledge, care coordination, administration, communication, anatomy and law.",
    rows: [
      { label: "Questions", value: "180 (150 scored)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "the NHA CCMA 3.0 test plan",
    source: { name: "NHA", url: "https://www.nhanow.com" },
  },
  cet: {
    answer:
      "The NHA EKG technician exam (CET) has 120 multiple-choice questions, 100 scored, with 2 hours to finish. It is scored 200 to 500 and 390 passes. EKG acquisition is 44%, safety and patient care 32%, and EKG analysis and interpretation 24%.",
    rows: [
      { label: "Questions", value: "120 (100 scored)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "390 on a 200 to 500 scale" },
      { label: "Given by", value: "NHA" },
    ],
    basedOn: "the NHA CET test plan",
    source: { name: "NHA", url: "https://www.nhanow.com" },
  },
  danb: {
    answer:
      "The DANB Certified Dental Assistant (CDA) credential is three exams you can take together or separately: General Chairside (95 questions, 75 minutes), Radiation Health and Safety (75 questions, 75 minutes) and Infection Control (75 questions, 75 minutes). Each is scored 100 to 900 and 400 passes.",
    rows: [
      { label: "General Chairside", value: "95 questions, 75 minutes" },
      { label: "Radiation Health and Safety", value: "75 questions, 75 minutes" },
      { label: "Infection Control", value: "75 questions, 75 minutes" },
      { label: "Passing score", value: "400 on a 100 to 900 scale, per exam" },
      { label: "Given by", value: "DANB" },
    ],
    basedOn: "the current DANB GC, RHS and ICE outlines",
    source: { name: "DANB", url: "https://www.danb.org" },
  },
  emt: {
    answer:
      "The NREMT EMT cognitive exam is computer adaptive: 70 to 120 questions in 2 hours, including 10 unscored pilot items. It ends when the computer is 95% confident you are above or below the passing standard, so there is no percentage pass mark. Primary assessment is the largest domain at 39 to 43%.",
    rows: [
      { label: "Questions", value: "70 to 120 (adaptive)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "Above the entry-level standard (no percentage)" },
      { label: "Given by", value: "NREMT, at Pearson VUE centers" },
    ],
    basedOn: "the NREMT EMT test plan (April 2025)",
    source: { name: "NREMT", url: "https://www.nremt.org" },
  },
  paramedic: {
    answer:
      "The NREMT Paramedic certification exam is one computer adaptive exam: 110 to 150 questions in 3.5 hours, including 20 unscored pilot items, with no separate psychomotor exam since July 1, 2024. It ends when the computer is 95% confident you are above or below the passing standard, so there is no percentage pass mark. Clinical Judgment is the largest domain at 34 to 38%, and medical, obstetrics and gynecology is next at 24 to 28%.",
    rows: [
      { label: "Questions", value: "110 to 150 (adaptive), 20 unscored" },
      { label: "Time", value: "3.5 hours" },
      { label: "Passing score", value: "Above the entry-level standard (no percentage)" },
      { label: "Fee", value: "$175" },
      { label: "Eligibility", value: "Current EMT plus a CAAHEP-accredited (CoAEMSP) paramedic program or one with a Letter of Review" },
      { label: "Given by", value: "NREMT, at Pearson VUE centers" },
    ],
    basedOn: "the NREMT Paramedic certification examination test plan (July 2024)",
    source: { name: "NREMT", url: "https://www.nremt.org/Pages/Examinations/AEMT-and-Paramedic-Certification-Examinations" },
  },
  emr: {
    answer:
      "The NREMT Emergency Medical Responder (EMR) exam is a computer adaptive test of 90 to 110 questions, 30 of them unscored pilot items, in 1 hour 45 minutes at Pearson VUE or by online proctoring. The current version began on April 7, 2025. Scores run from 100 to 1500 and 950 passes. Primary Assessment is the largest domain at 37 to 41%, then Patient Treatment and Transport at 20 to 24%.",
    rows: [
      { label: "Questions", value: "90 to 110 (30 unscored pilot)" },
      { label: "Time", value: "1 hour 45 minutes" },
      { label: "Format", value: "Computer adaptive, no going back" },
      { label: "Passing score", value: "950 on a 100 to 1500 scale" },
      { label: "Fee", value: "$88 per attempt" },
      { label: "Attempts", value: "3, at least 15 days apart; then a new EMR course" },
      { label: "Given by", value: "NREMT, at Pearson VUE centers or online (OnVUE)" },
    ],
    basedOn: "the NREMT Emergency Medical Responder Examination Specifications (2023 BLS Practice Analysis, from April 7, 2025) and the EMR Candidate Handbook",
    source: { name: "NREMT", url: "https://nremt.org/Pages/Examinations/EMR-and-EMT-Certification-Examinations" },
  },
  aemt: {
    answer:
      "The NREMT Advanced EMT (AEMT) certification exam is one fixed-length linear test of 135 questions in 3 hours at Pearson VUE, 35 of them unscored pilot items, answered in order with no going back. Since July 1, 2024 there is no separate psychomotor exam. Scores run from 100 to 1500 and 950 passes. Clinical Judgment is the largest domain at 31 to 35%, then Medical, Obstetrics and Gynecology at 25 to 29%.",
    rows: [
      { label: "Questions", value: "135 (100 scored, 35 unscored pilot)" },
      { label: "Time", value: "3 hours" },
      { label: "Format", value: "Fixed-length linear, no going back" },
      { label: "Passing score", value: "950 on a 100 to 1500 scale" },
      { label: "Fee", value: "$159 per attempt" },
      { label: "Attempts", value: "6, at least 15 days apart; remedial education after 3" },
      { label: "Given by", value: "NREMT, at Pearson VUE centers" },
    ],
    basedOn: "the NREMT Advanced Emergency Medical Technician Examination Specifications (administered from July 1, 2024) and the AEMT Candidate Handbook",
    source: { name: "NREMT", url: "https://www.nremt.org/Pages/Examinations/AEMT-and-Paramedic-Certification-Examinations" },
  },
  foodmgr: {
    answer:
      "Certified Food Protection Manager exams (ServSafe Manager, NRFSP, Prometric and other ANAB-accredited exams) test the FDA Food Code. The ServSafe Manager exam has 90 questions, 80 scored, with 2 hours and a 75% pass line; the others are similar. The exam is proctored and accepted by health departments nationwide.",
    rows: [
      { label: "Questions", value: "About 90 (ServSafe: 80 scored)" },
      { label: "Time", value: "About 2 hours" },
      { label: "Passing score", value: "75% (ServSafe Manager)" },
      { label: "Format", value: "Proctored, in person or online" },
    ],
    basedOn: "the FDA Food Code",
    source: { name: "FDA Food Code", url: "https://www.fda.gov/food/retail-food-protection/fda-food-code" },
  },
  foodhandler: {
    answer:
      "Most accredited food handler course tests have 40 multiple-choice questions, need 75% to pass and have no time limit. They cover personal hygiene, contamination and allergens, time and temperature, and cleaning. Whether you need a card depends on your state and county; cards usually last two to three years.",
    rows: [
      { label: "Questions", value: "About 40 (typical)" },
      { label: "Passing score", value: "75% (typical)" },
      { label: "Time limit", value: "Usually none" },
      { label: "Card valid", value: "2 to 3 years in most places" },
    ],
    basedOn: "the FDA Food Code",
    source: { name: "FDA Food Code", url: "https://www.fda.gov/food/retail-food-protection/fda-food-code" },
  },
  realestate: {
    answer:
      "The real estate salesperson exam has a national portion of 80 scored questions on Pearson VUE (plus 5 unscored) and a similar count on PSI, plus a state portion of 30 to 50 questions. Most states allow 2 to 4 hours for both and pass the national portion at 70 to 75%. About 7 of the 80 national questions are pure math.",
    rows: [
      { label: "National portion", value: "80 scored questions" },
      { label: "State portion", value: "30 to 50 questions" },
      { label: "Time", value: "About 2 to 4 hours total" },
      { label: "Passing score", value: "70 to 75% (national portion)" },
      { label: "Given by", value: "Pearson VUE or PSI, by state" },
    ],
    basedOn: "the Pearson VUE and PSI national outlines",
  },
  insurance: {
    answer:
      "A combined life, accident and health insurance producer exam usually has about 150 scored questions with 2 to 3 hours, and most states pass at 70%. It has a general portion shared by every state and a shorter state law portion. Stand-alone life-only or health-only exams are shorter.",
    rows: [
      { label: "Questions", value: "About 150 (combined exam)" },
      { label: "Time", value: "2 to 3 hours" },
      { label: "Passing score", value: "70% in most states" },
      { label: "Given by", value: "Pearson VUE, PSI or Prometric, by state" },
    ],
    basedOn: "the general portion of state producer exams",
  },
  pnc: {
    answer:
      "A combined property and casualty producer exam typically has 100 to 150 scored questions with 2 to 3 hours, and most states pass at 70%. It has a general portion (policy basics, homeowners and dwelling forms, personal auto, commercial lines) and a state law portion. Each state sets the exact count and time.",
    rows: [
      { label: "Questions", value: "100 to 150 scored" },
      { label: "Time", value: "2 to 3 hours" },
      { label: "Passing score", value: "70% in most states" },
      { label: "Given by", value: "Pearson VUE, PSI or Prometric, by state" },
    ],
    basedOn: "the general portion of state producer exams",
  },
  notary: {
    answer:
      "About a dozen states require a notary exam, including California, New York, Louisiana, Ohio, Oregon, Utah, Colorado and Hawaii; others require a course. Every state's exam tests the same core: notarial acts, identifying signers, journals and seals, and ethics. Fees, terms and remote notarization rules vary by state.",
    rows: [
      { label: "States with an exam", value: "About a dozen" },
      { label: "Core topics", value: "Acts, ID, journal and seal, ethics, commission" },
      { label: "State rules", value: "Fees, terms and remote notarization vary" },
      { label: "Given by", value: "Your state's commissioning office" },
    ],
    basedOn: "general notary law shared across states",
  },
  teas: {
    answer:
      "The ATI TEAS 7 has 170 questions in about 209 minutes: Reading (45 questions, 55 minutes), Math (38, 57), Science (50, 60) and English and Language Usage (37, 37). Twenty questions are unscored. There is no national pass mark; nursing programs commonly set 60 to 70% overall.",
    rows: [
      { label: "Questions", value: "170 (150 scored)" },
      { label: "Time", value: "About 209 minutes" },
      { label: "Sections", value: "Reading, Math, Science, English" },
      { label: "Passing score", value: "Set by each program (often 60 to 70%)" },
      { label: "Given by", value: "ATI" },
    ],
    basedOn: "the ATI TEAS 7 blueprint",
    source: { name: "ATI", url: "https://www.atitesting.com/teas" },
  },
  nclex: {
    answer:
      "The NCLEX-RN is the licensure exam for registered nurses in the US and Canada. It is computerized adaptive: you answer 85 to 150 questions in up to five hours, the test stops once it is 95% certain you are above or below the passing standard, and you get a pass or fail, not a percent. Next Generation NCLEX formats include unfolding case studies and select all that apply items, and the 2026 test plan weights Management of Care (15 to 21%) and Pharmacological and Parenteral Therapies (13 to 19%) the most.",
    rows: [
      { label: "Questions", value: "85 to 150 (15 unscored)" },
      { label: "Time", value: "Up to 5 hours" },
      { label: "Format", value: "Computerized adaptive, no going back" },
      { label: "Result", value: "Pass or fail" },
      { label: "Developed by", value: "NCSBN (given at Pearson VUE centers)" },
    ],
    basedOn: "the NCSBN 2026 NCLEX-RN Test Plan",
    source: { name: "NCSBN", url: "https://www.nclex.com" },
  },
  nclexpn: {
    answer:
      "The NCLEX-PN is the licensure exam for licensed practical and vocational nurses (LPN/LVN) in the US. It is computerized adaptive: you answer 85 to 150 questions in up to five hours, the test stops once it is 95% certain you are above or below the passing standard, and you get a pass or fail, not a percent. Next Generation NCLEX formats include unfolding case studies and select all that apply items, and the 2026 test plan weights Coordinated Care (18 to 24%) the most, followed by Safety and Infection Prevention and Control and Pharmacological Therapies (10 to 16% each).",
    rows: [
      { label: "Questions", value: "85 to 150 (15 unscored)" },
      { label: "Time", value: "Up to 5 hours" },
      { label: "Format", value: "Computerized adaptive, no going back" },
      { label: "Result", value: "Pass or fail" },
      { label: "Fee", value: "$200 registration (NCSBN; rising to $350 from February 1, 2027)" },
      { label: "Developed by", value: "NCSBN (given at Pearson VUE centers)" },
    ],
    basedOn: "the NCSBN 2026 NCLEX-PN Test Plan (effective April 1, 2026)",
    source: { name: "NCSBN", url: "https://www.nclex.com/test-plans.page" },
  },
  rexpn: {
    answer:
      "The REx-PN (Regulatory Exam - Practical Nurse) is the entry-to-practice exam for Registered Practical Nurses in Ontario and Licensed Practical Nurses in British Columbia, built by NCSBN for those regulators. It is computerized adaptive: you answer 90 to 150 questions, 30 of them unscored pretest items, within four hours, with no going back, and the exam stops once it is 95% certain you are above or below the passing standard. The result is pass or fail, and since January 2026 select all that apply items earn partial credit. Management of Care (18 to 24%) and Pharmacological and Parenteral Therapies (14 to 20%) carry the most questions.",
    rows: [
      { label: "Questions", value: "90 to 150 (30 unscored)" },
      { label: "Time", value: "Up to 4 hours, including breaks" },
      { label: "Format", value: "Computerized adaptive, no going back" },
      { label: "Result", value: "Pass or fail" },
      { label: "Fee", value: "350 CAD plus tax per attempt (paid to Pearson VUE)" },
      { label: "Retakes", value: "Wait at least 60 days between attempts" },
      { label: "Who writes it", value: "RPN applicants (CNO, Ontario) and LPN applicants (BCCNM, British Columbia)" },
    ],
    basedOn: "the NCSBN REx-PN Test Plan (effective January 2022, revised 2025)",
    source: { name: "NCSBN REx-PN", url: "https://www.ncsbn.org/publications/2022-rexpn-test-plan" },
  },
  hesi: {
    answer:
      "The HESI A2 is a nursing school entrance exam with separately scored sections: math, reading, vocabulary, grammar, biology, chemistry, anatomy and physiology, and physics. Programs choose which sections you take; a full battery takes about four hours. Most programs want 75% or higher on each required section.",
    rows: [
      { label: "Sections", value: "Up to 8, chosen by your program" },
      { label: "Section length", value: "25 to 55 questions each" },
      { label: "Time", value: "About 4 hours for a full battery" },
      { label: "Passing score", value: "Set by program (often 75% per section)" },
      { label: "Given by", value: "Elsevier" },
    ],
    basedOn: "the HESI Admission Assessment sections",
  },
  asvab: {
    answer:
      "The computer ASVAB (CAT-ASVAB) has ten subtests, and the AFQT score that decides whether you can enlist is a 1 to 99 percentile built from four of them: Arithmetic Reasoning, Word Knowledge, Paragraph Comprehension and Mathematics Knowledge. As of 2026 the minimum AFQT is 31 for the Army, Navy, Marines and Air Force and 36 for the Coast Guard. Calculators are not allowed.",
    rows: [
      { label: "Subtests", value: "10 (CAT-ASVAB)" },
      { label: "Enlistment score", value: "AFQT percentile, 1 to 99" },
      { label: "Minimum AFQT", value: "31 (Army, Navy, Marines, Air Force); 36 (Coast Guard)" },
      { label: "Calculator", value: "Not allowed" },
      { label: "Given by", value: "US Department of Defense, at MEPS or MET sites" },
    ],
    basedOn: "the eight written ASVAB subtests",
    source: { name: "Official ASVAB", url: "https://www.officialasvab.com" },
  },
  accuplacer: {
    answer:
      "The Next-Generation ACCUPLACER is a college placement test, not a pass or fail exam. Its multiple-choice sections (Reading, Writing, Arithmetic, Quantitative Reasoning, Algebra and Statistics, and Advanced Algebra and Functions) are untimed and adaptive, usually 20 questions each, and scored 200 to 300. Each college sets its own cut scores.",
    rows: [
      { label: "Questions", value: "About 20 per section" },
      { label: "Time", value: "Untimed" },
      { label: "Score", value: "200 to 300 per section" },
      { label: "Pass mark", value: "None; colleges set placement cut scores" },
      { label: "Given by", value: "College Board, at your college" },
    ],
    basedOn: "the Next-Generation ACCUPLACER sections",
    source: { name: "College Board", url: "https://accuplacer.collegeboard.org" },
  },
  aws: {
    answer:
      "The AWS Certified Cloud Practitioner exam (CLF-C02) has 65 questions in 90 minutes, 50 scored. It is scored 100 to 1000 and 700 passes. It covers Cloud Concepts 24%, Security and Compliance 30%, Cloud Technology and Services 34%, and Billing, Pricing and Support 12%.",
    rows: [
      { label: "Questions", value: "65 (50 scored)" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "700 on a 100 to 1000 scale" },
      { label: "Given by", value: "AWS, at Pearson VUE or online" },
    ],
    basedOn: "the AWS CLF-C02 exam guide",
    source: { name: "AWS", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
  },
  aplus: {
    answer:
      "CompTIA A+ takes two exams: Core 1 (220-1201) and Core 2 (220-1202), each with up to 90 questions in 90 minutes. Core 1 passes at 675 and Core 2 at 700, both on a 100 to 900 scale. The 1200 series replaced 220-1101 and 220-1102 in September 2025.",
    rows: [
      { label: "Exams", value: "Core 1 (220-1201) and Core 2 (220-1202)" },
      { label: "Questions", value: "Up to 90 per exam" },
      { label: "Time", value: "90 minutes per exam" },
      { label: "Passing score", value: "675 (Core 1), 700 (Core 2), of 900" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA A+ V15 (220-1201/1202) objectives",
    source: { name: "CompTIA", url: "https://www.comptia.org/certifications/a" },
  },
  secplus: {
    answer:
      "CompTIA Security+ (SY0-701) has up to 90 questions in 90 minutes, mixing multiple choice and performance-based items. The passing score is 750 on a 100 to 900 scale. There is no prerequisite, though CompTIA recommends Network+ and two years of security-focused IT experience.",
    rows: [
      { label: "Questions", value: "Up to 90" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "750 on a 100 to 900 scale" },
      { label: "Exam code", value: "SY0-701" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA SY0-701 objectives",
    source: { name: "CompTIA", url: "https://www.comptia.org/certifications/security" },
  },
  boating: {
    answer:
      "State boater safety exams typically have 50 to 75 multiple-choice questions, taken online at the end of an approved course, with 80% to pass. Most states require a boater education card for operators born after a set date. Cards from NASBLA-approved courses are accepted in every state that requires one, and in most states they never expire.",
    rows: [
      { label: "Questions", value: "50 to 75 (typical)" },
      { label: "Passing score", value: "80% (typical)" },
      { label: "Format", value: "Online, at the end of an approved course" },
      { label: "Reciprocity", value: "NASBLA-approved cards accepted nationwide" },
    ],
    basedOn: "the NASBLA boating education standards",
    source: { name: "NASBLA", url: "https://www.nasbla.org" },
  },
  hunter: {
    answer:
      "Most state hunter education exams have about 50 multiple-choice questions with 80% to pass, taken online or at the end of a field day. Nearly every state requires hunter education for first-time hunters born after a cutoff date. The certificate is recognized in every US state and Canadian province and does not expire.",
    rows: [
      { label: "Questions", value: "About 50 (typical)" },
      { label: "Passing score", value: "80% (typical)" },
      { label: "Format", value: "Online or at a field day" },
      { label: "Recognized", value: "Every US state and Canadian province" },
    ],
    basedOn: "the IHEA-USA hunter education standards",
    source: { name: "IHEA-USA", url: "https://www.ihea-usa.org" },
  },
  lifeguard: {
    answer:
      "Lifeguard certification has a written exam and in-water skills scenarios, and most courses require 80% or higher on the written exam. Courses also have swim prerequisites, such as a 300-yard continuous swim and a timed brick retrieval, and most require you to be at least 15. Certification, including CPR and AED, usually lasts two years.",
    rows: [
      { label: "Passing score", value: "80% on the written exam (typical)" },
      { label: "Also required", value: "In-water skills and swim prerequisites" },
      { label: "Minimum age", value: "15 for most courses" },
      { label: "Valid for", value: "2 years" },
    ],
    basedOn: "the material every major lifeguard program teaches",
  },
  cosmetology: {
    answer:
      "These practice sets follow the NIC National Cosmetology Theory Examination only. That exam is 110 multiple-choice questions, 100 of them scored, in 90 minutes. The 110-question, 90-minute length is NIC only. The content outline effective July 1, 2022 (candidate bulletin revised January 1, 2026, weights unchanged) gives Scientific Concepts 35 percent, Hair Care and Services 45 percent, Skin Care 10 percent and Nail Care 10 percent. PSI gives a different national theory exam: 110 questions (100 scored) in 120 minutes, with infection control 30 percent, client consultation 19 percent, haircoloring 10 percent, chemical texture 12 percent, hair removal 8 percent, nail care 8 percent, skin care 4 percent, eyelash and eyebrow 4 percent, haircutting 3 percent and hairstyling 2 percent. The California Board of Barbering and Cosmetology set April 1, 2026 for that PSI outline. PSI lists national testing in Alabama, Colorado, Georgia, Kentucky, Maryland, Michigan and Tennessee, and theory testing in California, Massachusetts and Hawaii. This bank is not weighted to the PSI outline. A separate practical exam, training hours and fees vary by state.",
    rows: [
      { label: "NIC questions", value: "110 (100 scored). NIC only" },
      { label: "NIC time", value: "90 minutes. NIC only" },
      { label: "PSI questions and time", value: "110 (100 scored) in 120 minutes. Not this bank" },
      { label: "Passing score", value: "NIC scaled score, 75 in most NIC states (varies by state)" },
      { label: "Who uses which", value: "NIC in many states. PSI national: AL, CO, GA, KY, MD, MI, TN. PSI theory: CA, MA, HI" },
    ],
    basedOn: "the NIC National Cosmetology Theory Examination content outline, effective July 1, 2022 (110 items, 90 minutes; NIC only)",
    source: { name: "NIC Cosmetology Theory CIB", url: "https://prov-testing.github.io/nic_cib/cosmetology_national_theory_english.html" },
  },
  realestatebroker: {
    answer: "This practice bank follows Pearson VUE's National/General Broker outline, effective March 1, 2025. Its national portion has 80 scored questions plus 5 pretest questions across eight topics. State-specific law, eligibility, timing and passing requirements must be checked with your licensing jurisdiction. Tigertest provides four shorter 50-question tests; 70% is a study target.",
    rows: [
      { label: "Scope", value: "US national broker portion; Pearson VUE outline" },
      { label: "Official national questions", value: "80 scored + 5 pretest" },
      { label: "Topics", value: "8, from property through real estate math" },
      { label: "Practice format", value: "4 tests of 50 original questions" },
      { label: "Timing and passing", value: "Check your licensing jurisdiction" },
      { label: "State-law portion", value: "Separate preparation required" },
    ],
    basedOn: "Pearson VUE National/General Broker outline, effective March 2025; checked November 17, 2026",
    source: { name: "Pearson VUE real estate content outlines, national broker pages 5–8", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/094401.pdf" },
  },
  vtne: {
    answer:
      "The Veterinary Technician National Examination (VTNE), given by the AAVSB, has 170 multiple-choice questions, 150 scored and 20 unscored pilot items, in 3 hours at Prometric centers. It is scored on a 200 to 800 scale and 425 passes. The outline approved in March 2023 has ten domains: animal care and nursing is 20%, pharmacology, surgical nursing and anesthesia about 13% each, laboratory procedures 9%, imaging 6%, and dentistry, emergency and critical care, pain management and communication 5 to 7% each.",
    rows: [
      { label: "Questions", value: "170 (150 scored)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "Scaled 425 of 800" },
      { label: "Fee", value: "$375 per attempt" },
      { label: "Windows", value: "3 a year: Mar 15 to Apr 15, Jul 15 to Aug 15, Nov 15 to Dec 15" },
      { label: "Given by", value: "AAVSB, at Prometric test centers" },
    ],
    basedOn: "the AAVSB VTNE content outline approved March 2023",
    source: { name: "AAVSB VTNE Candidate Information Handbook", url: "https://www.aavsb.org/vtne-overview/" },
  },
  auwa: {
    answer:
      "The Western Australia car learner's theory test (the Computerised Theory Test) is 30 multiple-choice questions on the road rules and safe driving from the Drive Safe handbook, and you need at least 24 correct (80%) to pass. You can sit it at a Driver and Vehicle Services centre or regional agent from age 16, the same day you apply for your learner's permit, and a pass is valid for 5 years. Learners then need 6 months and the Hazard Perception Test, and 50 supervised hours including 5 at night, before the driving assessment at 17.",
    rows: [
      { label: "Questions", value: "30 multiple choice" },
      { label: "Passing score", value: "24 of 30 (80%)" },
      { label: "Minimum age", value: "16 for a car learner's permit" },
      { label: "Pass valid for", value: "5 years" },
      { label: "Handbook", value: "Drive Safe (edition of 5 August 2026)" },
      { label: "Next steps", value: "Hazard Perception Test, 50 logged hours, driving assessment at 17" },
      { label: "Given by", value: "WA Department of Transport and Major Infrastructure, at DVS centres and agents" },
    ],
    basedOn: "Drive Safe, a handbook for Western Australian road users (revised 5 August 2026)",
    source: { name: "Transport WA: Take the theory test", url: "https://www.transport.wa.gov.au/licensing/drivers-licence/get-a-licence/car/take-theory-test" },
  },
  camb: {
    answer:
      "The Manitoba Class 5 knowledge test is the written test for a Class 5L learner licence. Manitoba Public Insurance (MPI) gives it on a computer, booked with an Autopac agent or online, with a 30-minute time limit and a $12 fee; it is not open book and covers traffic laws, safe driving practices and road signs from the MPI Driver's Handbook, and is usually reported as 30 multiple-choice questions. You must be 16 (15 and a half in a high school driver education course), and GDL applicants who fail wait seven days to retake it.",
    rows: [
      { label: "Questions", value: "30 multiple choice (reported; MPI does not publish a count)" },
      { label: "Time", value: "30 minutes" },
      { label: "Passing score", value: "Not published by MPI (prep sites say 24 or 25 of 30)" },
      { label: "Fee", value: "$12 per test" },
      { label: "Minimum age", value: "16, or 15 and a half in high school driver education" },
      { label: "Retake wait", value: "7 days (GDL applicants)" },
      { label: "Languages", value: "English, French and 28 other languages, with audio" },
      { label: "Next stage", value: "Class 5L Learner Stage, at least 9 months" },
    ],
    basedOn: "the MPI Driver's Handbook, October 2026 edition",
    source: { name: "Manitoba Public Insurance: Testing for your Class 5 licence", url: "https://www.mpi.mb.ca/testing-for-your-class-5-licence/" },
  },
  caon: {
    answer:
      "The G1 knowledge test is the written test you pass at a DriveTest Centre to get your learner's licence in Ontario. It is multiple choice, with a road signs section and a rules of the road section drawn from the Official MTO Driver's Handbook, and you need an 80% total score; it is not timed. You must be at least 16 and pass a vision test too, then hold the G1 for 12 months (8 with an approved driver education course) before the G2 road test.",
    rows: [
      { label: "Format", value: "Multiple choice: road signs and rules of the road" },
      { label: "Passing score", value: "80% total" },
      { label: "Time", value: "Not timed (typically 20 to 30 minutes)" },
      { label: "Minimum age", value: "16" },
      { label: "Also required", value: "Vision test and two pieces of ID" },
      { label: "Languages", value: "32 for the G1 test" },
      { label: "Next step", value: "G2 road test after 12 months (8 with approved driver ed)" },
      { label: "Given by", value: "DriveTest, for the Ontario Ministry of Transportation" },
    ],
    basedOn: "the Official MTO Driver's Handbook (chapters updated through September 2026)",
    source: { name: "Official MTO Driver's Handbook", url: "https://www.ontario.ca/document/official-mto-drivers-handbook" },
  },
  caab: {
    answer:
      "The Alberta Class 7 knowledge test is 30 multiple-choice questions taken on a computer at a registry agent office, and you need 25 correct (83%) to pass. It covers safe driving practices, driving laws and road signs from the Driver's Guide. You must be at least 14, pass a vision test, and have a parent's or guardian's consent if you are under 18; you can take it once a day.",
    rows: [
      { label: "Questions", value: "30 multiple choice" },
      { label: "Passing score", value: "25 of 30 (83%)" },
      { label: "Minimum age", value: "14 (parental consent under 18)" },
      { label: "Also required", value: "Vision test" },
      { label: "Attempts", value: "Once per day, fee each time" },
      { label: "Languages", value: "English and 24 others" },
      { label: "Where", value: "Alberta registry agent offices" },
    ],
    basedOn: "the Alberta Driver's Guide (cars and light trucks, Spring 2026)",
    source: { name: "Government of Alberta, Driver's knowledge test", url: "https://www.alberta.ca/drivers-knowledge-test" },
  },
  ukmoto: {
    answer:
      "The DVSA motorcycle theory test has two parts taken on the same day: 50 multiple-choice questions in 57 minutes, where you need 43 to pass, and a hazard perception test of 14 video clips, where you need 44 of 75. You must pass both, it costs 23 pounds and the pass certificate lasts 2 years. From 5 November 2026, three of the multiple-choice questions are based on a short silent riding video.",
    rows: [
      { label: "Multiple-choice", value: "50 questions in 57 minutes" },
      { label: "Pass mark", value: "43 of 50 (86%)" },
      { label: "Hazard perception", value: "14 clips, 44 of 75 to pass" },
      { label: "Fee", value: "£23" },
      { label: "Minimum age", value: "16 for a moped, 17 for a motorcycle" },
      { label: "Certificate valid", value: "2 years" },
    ],
    basedOn: "the DVSA motorcycle theory test guidance and The Highway Code",
    source: { name: "GOV.UK: Motorcycle theory test", url: "https://www.gov.uk/motorcycle-theory-test" },
  },
  aunsw: {
    answer:
      "The NSW Driver Knowledge Test (DKT) is the road rules test you pass before getting a learner licence. It is 45 multiple-choice questions in two parts: 15 general knowledge questions, of which you must get 12 right, and 30 road safety questions, of which you must get 29 right. You can take it online as part of a 4 to 6 hour course from 15 years and 11 months, or in person at a service centre from 16.",
    rows: [
      { label: "Questions", value: "45 (15 general knowledge, 30 road safety)" },
      { label: "Passing score", value: "12 of 15 and 29 of 30 (41 of 45)" },
      { label: "Minimum age", value: "15 years 11 months online, 16 in person" },
      { label: "Online retakes", value: "Unlimited for one fee, after 12 hours" },
      { label: "Languages online", value: "English and 8 community languages" },
      { label: "Given by", value: "Transport for NSW, through Service NSW" },
    ],
    basedOn: "the Transport for NSW Road User Handbook (2026 edition)",
    source: { name: "NSW Government: Driver Knowledge Test", url: "https://www.nsw.gov.au/driving-boating-and-transport/driver-and-rider-licences/driver-licences/driver-licence-tests/driver-knowledge-test" },
  },
  cabc: {
    answer:
      "The ICBC Class 7L knowledge test for a British Columbia learner's licence has 50 multiple-choice questions taken from ICBC's Learn to Drive Smart guide, and you need 40 correct (80%) to pass. You have up to 45 minutes, can take it online or at an ICBC driver licensing office from age 16, and must also pass a vision screening. It is offered in 12 languages.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Passing score", value: "40 of 50 (80%)" },
      { label: "Time", value: "Up to 45 minutes" },
      { label: "Minimum age", value: "16" },
      { label: "Fee", value: "$15 test, $10 Class 7L licence" },
      { label: "Where", value: "Online or at an ICBC driver licensing office" },
      { label: "Languages", value: "12, including French, Punjabi, Mandarin and Cantonese" },
    ],
    basedOn: "ICBC's Learn to Drive Smart guide and knowledge test tip sheet (June 2026)",
    source: { name: "ICBC: Get your L", url: "https://icbc.com/driver-licensing/new-drivers/Get-your-L" },
  },
  ukpcv: {
    answer:
      "The bus and coach (PCV) theory test is Part 1 of the Driver CPC, run by DVSA in Great Britain. The multiple-choice part has 100 questions in 1 hour 55 minutes and you need 85 correct to pass; a separate hazard perception part has 19 video clips with a pass mark of 67 out of 100. You must pass both within 2 years of each other, and the certificate lasts 2 years from the first pass.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "1 hour 55 minutes" },
      { label: "Pass mark", value: "85 out of 100" },
      { label: "Hazard perception", value: "Separate test: 19 clips, pass 67 of 100 (not in this practice test)" },
      { label: "Fee", value: "£26 multiple choice, £11 hazard perception" },
      { label: "Valid for", value: "2 years from passing the first part" },
      { label: "Run by", value: "DVSA, at theory test centres in Great Britain" },
    ],
    basedOn: "the GOV.UK Driver CPC part 1 theory test guidance and the DVSA bus and coach theory topics, checked October 2026",
    source: { name: "GOV.UK: Driver CPC part 1 theory test", url: "https://www.gov.uk/become-lorry-bus-driver/driver-cpc-part-1-theory-test" },
  },
  ukcar: {
    answer:
      "The DVSA car theory test has two parts taken in one sitting: 50 multiple-choice questions in 57 minutes, where you need 43 to pass, then a hazard perception test of 14 video clips scored out of 75, where you need 44. You must pass both, need a provisional licence and must be at least 17 (16 with the higher mobility rate of PIP), and the pass certificate lasts 2 years.",
    rows: [
      { label: "Questions", value: "50 multiple choice (3 on a video clip)" },
      { label: "Time", value: "57 minutes" },
      { label: "Pass mark", value: "43 of 50 (86%)" },
      { label: "Hazard perception", value: "14 clips, 44 of 75 to pass" },
      { label: "Fee", value: "£23" },
      { label: "Minimum age", value: "17 (16 with higher-rate PIP mobility)" },
      { label: "Certificate valid", value: "2 years" },
      { label: "Given by", value: "DVSA, in England, Scotland and Wales" },
    ],
    basedOn: "The Highway Code and the DVSA theory test rules on GOV.UK",
    source: { name: "GOV.UK: Theory test", url: "https://www.gov.uk/theory-test" },
  },
  ukadi: {
    answer:
      "The ADI part 1 test is the first of three DVSA tests to become an approved driving instructor in Great Britain. It has 100 multiple-choice questions in 1 hour 30 minutes, 25 in each of four bands, and you need 85 overall and at least 20 in every band, plus 57 out of 75 on a hazard perception part taken in the same sitting. It costs 81 pounds, and after passing you have 2 years to pass parts 2 and 3.",
    rows: [
      { label: "Questions", value: "100 multiple choice, 25 per band" },
      { label: "Time", value: "1 hour 30 minutes" },
      { label: "Pass mark", value: "85 of 100, and 20 of 25 in each band" },
      { label: "Hazard perception", value: "14 clips, 57 of 75 to pass" },
      { label: "Fee", value: "81 GBP" },
      { label: "Retake", value: "After at least 3 working days" },
      { label: "Given by", value: "DVSA, at theory test centres" },
    ],
    basedOn: "the DVSA ADI part 1 test guidance on GOV.UK, checked October 2026",
    source: { name: "GOV.UK: Approved driving instructor (ADI) part 1 test", url: "https://www.gov.uk/adi-part-1-test" },
  },
  auvic: {
    answer:
      "The VicRoads learner permit test is a computer-based, multiple-choice test of 32 questions on road law and road safety, and you need 25 correct (78%) to pass. It is taken with an eyesight test, you must be at least 16 to get the permit, and the questions come from the Road to Solo Driving handbook. Once you pass, the learner permit is valid for 10 years.",
    rows: [
      { label: "Questions", value: "32, multiple choice" },
      { label: "Passing score", value: "25 correct (78%)" },
      { label: "Also required", value: "Eyesight test, proof of identity" },
      { label: "Minimum age", value: "16 (online course enrolment from 15 years 11 months)" },
      { label: "Based on", value: "Road to Solo Driving handbook" },
      { label: "Permit valid for", value: "10 years" },
      { label: "Given by", value: "VicRoads, in person or online" },
    ],
    basedOn: "Road to Solo Driving (VicRoads, September 2026 edition)",
    source: { name: "VicRoads Road to Solo Driving handbook", url: "https://transport.vic.gov.au/road-and-active-transport/registration-and-licensing/licences/driver-history-handbooks-and-logbooks/driver-handbooks-and-logbooks" },
  },
  ausa: {
    answer:
      "The South Australia learner's theory test at Service SA has 50 questions: 8 give-way diagram questions, which you must all get right, then 42 multiple-choice questions on the road rules and safe driving, of which you need 32. You can sit it from age 16, or instead complete the online myLs course and its 30-question test (27 correct to pass). All questions come from The Driver's Handbook. Learners then hold the permit for at least 12 months if under 25, log 75 supervised hours including 15 at night, and pass the Hazard Perception Test and a practical test before P1.",
    rows: [
      { label: "Questions", value: "50 at Service SA (8 give way + 42 multiple choice)" },
      { label: "Passing score", value: "All 8 give-way questions and 32 of 42" },
      { label: "Online option", value: "myLs course and test: 27 of 30 to pass" },
      { label: "Minimum age", value: "16 for a learner's permit" },
      { label: "Handbook", value: "The Driver's Handbook (February 2026 edition)" },
      { label: "Next steps", value: "12 months on L (under 25), 75 logged hours, Hazard Perception Test, VORT or CBT&A" },
      { label: "Given by", value: "SA Department for Infrastructure and Transport, at Service SA" },
    ],
    basedOn: "The Driver's Handbook, South Australia (February 2026 edition)",
    source: { name: "My Licence SA: The Driver's Handbook", url: "https://mylicence.sa.gov.au/road-rules/the-drivers-handbook/obtaining-permit" },
  },
  auqld: {
    answer:
      "To get a car learner licence in Queensland you must be at least 16 and pass PrepL online or the written road rules test at a TMR customer service centre. Both have 30 multiple-choice questions. The written test is in two sections: you need at least 9 of 10 giving way questions and 18 of 20 road rules and licence questions right, while PrepL needs 27 of 30 (90%).",
    rows: [
      { label: "Questions", value: "30 multiple choice" },
      { label: "Passing score", value: "9 of 10 giving way and 18 of 20 road rules (PrepL: 27 of 30)" },
      { label: "Minimum age", value: "16 (PrepL enrolment from 15 years 11 months)" },
      { label: "Fee", value: "$29.70 per attempt (PrepL: one fee, 12 months access)" },
      { label: "Retakes", value: "Once a day; a pass is valid for 5 years" },
      { label: "Given by", value: "Queensland Department of Transport and Main Roads" },
    ],
    basedOn: "Queensland TMR licensing, road rules and road safety pages and the Queensland Road Rules, October 2026",
    source: { name: "Queensland Government: driver tests", url: "https://www.qld.gov.au/transport/licensing/getting/tests" },
  },
  uklgv: {
    answer:
      "The lorry theory test is part 1 of the Driver CPC, set by the DVSA. The multiple-choice part has 100 questions in 1 hour 55 minutes and you need 85 right to pass; hazard perception is a separate part of 19 video clips with a pass mark of 67 out of 100. The certificate lasts 2 years from passing the first part, and you must pass both parts within 2 years of each other.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "1 hour 55 minutes" },
      { label: "Passing score", value: "85 out of 100" },
      { label: "Hazard perception", value: "Separate part: 19 clips, pass mark 67 of 100" },
      { label: "Fee", value: "£26 (multiple choice), £11 (hazard perception)" },
      { label: "Certificate valid", value: "2 years from passing the first part" },
      { label: "Given by", value: "DVSA, at theory test centres" },
    ],
    basedOn: "the DVSA lorry theory test topics, The Highway Code and the GB drivers' hours rules",
    source: { name: "GOV.UK: Driver CPC part 1 theory test", url: "https://www.gov.uk/become-lorry-bus-driver/driver-cpc-part-1-theory-test" },
  },
  caqc: {
    answer:
      "The SAAQ knowledge test is the written test for a Quebec Class 5 (passenger vehicle) licence. You take it at an SAAQ service centre after holding your learner's licence for at least 10 months. It is multiple choice in three parts, the Highway Safety Code, road signs and traffic signals, and driving behaviours and techniques, and you need 75% on each part. If you fail, you wait at least 28 days to retake it.",
    rows: [
      { label: "Format", value: "Multiple choice, three parts" },
      { label: "Passing score", value: "75% on each part" },
      { label: "When", value: "After 10 months with a learner's licence" },
      { label: "Retake", value: "Wait at least 28 days" },
      { label: "Languages", value: "French or English; Spanish, Mandarin or Arabic on request" },
      { label: "Next step", value: "Road test after 12 months, then a 2-year probationary licence" },
      { label: "Given by", value: "SAAQ, at its service centres" },
    ],
    basedOn: "the SAAQ Road Safety Education Program and Quebec's Highway Safety Code, 2026",
    source: { name: "SAAQ, Obtaining a Passenger Vehicle (Class 5) Driver's Licence", url: "https://saaq.gouv.qc.ca/en/drivers-licences/obtaining-licence/passenger-vehicle-class-5" },
  },
  cpr: {
    answer:
      "Most CPR, AED and first aid written exams require 84% to pass, which is 21 of 25 on a typical 25-question exam. They cover scene safety, adult, child and infant CPR, AED use, choking and basic first aid. Certification also needs a hands-on skills check and usually lasts two years.",
    rows: [
      { label: "Questions", value: "About 25 (typical)" },
      { label: "Passing score", value: "84% (21 of 25)" },
      { label: "Also required", value: "Hands-on skills session" },
      { label: "Valid for", value: "2 years (typical)" },
    ],
    basedOn: "current resuscitation guidelines",
    source: { name: "ILCOR", url: "https://www.ilcor.org" },
  },
  osha: {
    answer:
      "OSHA 10 is a 10-hour safety awareness course in the OSHA Outreach Training Program, in construction and general industry versions. Most providers end it with a 20 to 40 question multiple-choice final, require 70% to pass and allow up to three attempts. The Department of Labor card comes through your OSHA-authorized trainer.",
    rows: [
      { label: "Final exam", value: "20 to 40 questions (typical)" },
      { label: "Passing score", value: "70% (typical)" },
      { label: "Attempts", value: "Up to 3 at most providers" },
      { label: "Versions", value: "Construction and general industry" },
      { label: "Card from", value: "OSHA-authorized trainer" },
    ],
    basedOn: "the OSHA Outreach Training Program topics",
    source: { name: "OSHA", url: "https://www.osha.gov/training/outreach" },
  },
  osha30: {
    answer:
      "OSHA 30 is the 30-hour class in OSHA's voluntary Outreach Training Program, meant for workers with some safety responsibility, such as foremen and supervisors. The Construction version covers at least 14 required hours (introduction to OSHA, managing safety and health, the Focus Four hazards, PPE, health hazards, stairways and ladders) plus electives such as scaffolds, excavations, cranes and concrete. OSHA does not require a test; any final exam and pass mark are set by your authorized trainer or online provider. The card comes from that trainer and is not a license.",
    rows: [
      { label: "Length", value: "At least 30 hours, 7.5 a day at most" },
      { label: "Required topics", value: "14 hours (Construction)" },
      { label: "Final exam", value: "Optional; set by the trainer or provider" },
      { label: "Versions", value: "Construction and General Industry" },
      { label: "Card from", value: "OSHA-authorized trainer" },
    ],
    basedOn: "OSHA's Outreach Training Program Construction Industry Procedures (revised July 1, 2024)",
    source: { name: "OSHA", url: "https://www.osha.gov/training/outreach" },
  },
  forklift: {
    answer:
      "There is no government forklift license in the US. Under OSHA 1910.178 your employer certifies you after formal instruction, hands-on training and a performance evaluation on the truck you will drive, and must re-evaluate you at least every three years. Operators must be at least 18 in non-agricultural jobs.",
    rows: [
      { label: "Who certifies", value: "Your employer (no government license)" },
      { label: "Required", value: "Instruction, hands-on training, evaluation" },
      { label: "Re-evaluation", value: "At least every 3 years" },
      { label: "Minimum age", value: "18 (non-agricultural)" },
      { label: "Standard", value: "OSHA 29 CFR 1910.178" },
    ],
    basedOn: "OSHA 1910.178 and ANSI B56.1",
    source: { name: "OSHA", url: "https://www.osha.gov/powered-industrial-trucks" },
  },
  alcohol: {
    answer:
      "Alcohol server and seller exams cover how alcohol affects the body, signs of intoxication, checking IDs, refusing service and liability law. Most state and provider exams require 70 to 80% to pass, and certificates usually last two to three years. Whether training is required depends on your state.",
    rows: [
      { label: "Passing score", value: "70 to 80% (typical)" },
      { label: "Valid for", value: "2 to 3 years (typical)" },
      { label: "Required?", value: "Varies by state and employer" },
      { label: "Given by", value: "State-approved course providers" },
    ],
    basedOn: "responsible beverage service topics common to every state",
  },
  security: {
    answer:
      "Most states license unarmed security guards through a state agency, after a background check, a pre-assignment course of roughly 8 to 40 hours and a written exam. Exams are multiple choice with a pass mark around 70%, covering legal powers and use of force, patrol, access control, reports and emergencies. The minimum age is typically 18.",
    rows: [
      { label: "Passing score", value: "About 70% (varies by state)" },
      { label: "Training", value: "About 8 to 40 hours, by state" },
      { label: "Minimum age", value: "18 (unarmed, typical)" },
      { label: "Given by", value: "Your state licensing agency" },
    ],
    basedOn: "the universal portion of guard training",
  },
  htl: {
    answer:
      "The ASCP HTL and HT exams have 100 multiple-choice questions in 2 hours 30 minutes, delivered by computer adaptive testing. Scores are scaled from 100 to 999 and 400 passes. Staining is the largest area at 30 to 40%.",
    rows: [
      { label: "Questions", value: "100 (adaptive)" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Passing score", value: "400 on a 100 to 999 scale" },
      { label: "Given by", value: "ASCP Board of Certification" },
    ],
    basedOn: "the ASCP BOC content guideline (rev. September 2025)",
    source: { name: "ASCP BOC", url: "https://www.ascp.org/content/board-of-certification" },
  },
  cst: {
    answer:
      "The NBSTSA CST exam has 175 multiple-choice questions, 150 scored, in 4 hours. You need 102 of the 150 scored items correct to pass, about 68%. Perioperative care is 105 of the 150 scored items, with intraoperative care the largest part.",
    rows: [
      { label: "Questions", value: "175 (150 scored)" },
      { label: "Time", value: "4 hours" },
      { label: "Passing score", value: "102 of 150 scored (about 68%)" },
      { label: "Given by", value: "NBSTSA" },
    ],
    basedOn: "the NBSTSA CST content outline",
    source: { name: "NBSTSA", url: "https://www.nbstsa.org" },
  },
  crcst: {
    answer:
      "The HSPA Certified Registered Central Service Technician (CRCST) exam has 150 multiple-choice questions in three hours. HSPA scores 125 questions and uses the other 25 as unscored pretest items. Cleaning and decontamination, preparation and packaging, and sterilization each account for 21% of the exam.",
    rows: [
      { label: "Questions", value: "150 multiple choice (125 scored, 25 unscored)" },
      { label: "Time", value: "3 hours" },
      { label: "Result", value: "Pass or fail, based on the 125 scored questions" },
      { label: "Hands-on experience", value: "400 hours for full certification" },
      { label: "Given by", value: "Healthcare Sterile Processing Association (HSPA)" },
    ],
    basedOn: "the HSPA CRCST exam content outline (November 2023)",
    source: { name: "HSPA", url: "https://myhspa.org/certification/certification-overview/certified-registered-central-service-technician-crcst/" },
  },
  uksia: {
    answer:
      "To get an SIA door supervisor licence you must pass the Level 2 Award for Door Supervisors in the Private Security Industry, a face-to-face course with four multiple-choice exams: 72 questions on working in the private security industry, 50 on door supervision, 20 on conflict management and 30 on physical intervention. You need 70 percent on the first three and 80 percent on physical intervention, plus practical assessments. You must be 18 or over and hold an emergency first aid qualification before the course starts.",
    rows: [
      { label: "Exams", value: "4 multiple-choice unit exams, 172 questions" },
      { label: "Core unit", value: "72 questions in 110 minutes, pass 50 (70%)" },
      { label: "Door supervision unit", value: "50 questions in 75 minutes, pass 35 (70%)" },
      { label: "Conflict management", value: "20 questions in 30 minutes, pass 14 (70%)" },
      { label: "Physical intervention", value: "30 questions in 45 minutes, pass 24 (80%)" },
      { label: "Before the course", value: "Emergency First Aid at Work or First Aid at Work" },
      { label: "Licence", value: "Age 18+, £204, lasts 3 years" },
      { label: "Regulator", value: "Security Industry Authority (SIA)" },
    ],
    basedOn: "the SIA door supervision specifications (April 2021) and an awarding body's published exam structure, checked October 2026",
    source: { name: "GOV.UK: SIA licence-linked training specifications", url: "https://www.gov.uk/guidance/read-the-specifications-for-sia-licence-linked-training" },
  },
  ukdsc1: {
    answer:
      "The Deer Stalking Certificate Level 1 (DSC1) is the entry qualification for stalking wild deer in Britain, run by Deer Management Qualifications (DMQ). The written assessment is 50 multiple-choice questions and you need 40 correct (80%). There is a separate 40-question large game hygiene paper, 32 correct to pass, and a practical rifle shooting test on a range and in the field.",
    rows: [
      { label: "Who runs it", value: "Deer Management Qualifications (DMQ), with the British Deer Society and Deer Initiative" },
      { label: "Written paper", value: "50 multiple-choice questions, 40 correct to pass (80%)" },
      { label: "Hygiene paper", value: "40 questions, 32 correct to pass" },
      { label: "Law covered", value: "Deer Act 1991 (England and Wales), Deer (Scotland) Act 1996" },
      { label: "Also assessed", value: "Rifle shooting test and a field assessment" },
      { label: "Scotland", value: "No close season for male deer since October 2023" },
    ],
    basedOn: "DMQ's Deer Stalking Certificate Level 1 page, the Deer Act 1991, the Deer (Scotland) Act 1996 and the FSA wild game guidance, checked November 2026",
    source: { name: "Deer Management Qualifications: Deer Stalking Certificate Level 1", url: "https://dmq.org.uk/qualifications/deer-stalking-qualification-1/" },
  },
  ukwater: {
    answer:
      "The Water Regulations certificate shows a plumber knows the Water Supply (Water Fittings) Regulations 1999 in England and Wales, and the matching Scottish Byelaws 2014 and Northern Ireland 2009 Regulations: what must be notified to the water company, the five fluid categories, which backflow device or air gap suits each, and the Schedule 2 rules for pipework, cisterns, hot water, WCs and taps. Awarding bodies such as City & Guilds and BPEC run it as an open-book multiple-choice test after a short course, and it is the usual evidence for joining an approved contractors' scheme.",
    rows: [
      { label: "Who runs it", value: "Awarding bodies: City & Guilds (3345), BPEC, LCL Awards" },
      { label: "Law", value: "Water Supply (Water Fittings) Regulations 1999 (England and Wales)" },
      { label: "City & Guilds 3345", value: "50 multiple-choice questions in 105 minutes, open book" },
      { label: "BPEC", value: "52 multiple-choice questions in 104 minutes, open book" },
      { label: "Pass mark", value: "BPEC 42 of 52 (80%); City & Guilds does not publish one" },
      { label: "Leads to", value: "Approved contractors' schemes such as WIAPS, APHC, CIPHE and SNIPEF" },
    ],
    basedOn: "the City & Guilds 3345 handbook (v1.8), BPEC's Water Regulations qualification page and SI 1999/1148, checked November 2026",
    source: { name: "legislation.gov.uk: The Water Supply (Water Fittings) Regulations 1999", url: "https://www.legislation.gov.uk/uksi/1999/1148/contents/made" },
  },
  ukg3: {
    answer:
      "The unvented hot water (G3) certificate shows a plumber or heating engineer is competent to install unvented hot water cylinders under Part G3 of the Building Regulations. Awarding bodies such as BPEC and LCL Awards run it as a short course with a multiple-choice theory paper and a practical assessment, covering system types, inlet controls, the two independent safety devices, tundish and discharge pipe rules, temperature control, commissioning and maintenance. BPEC certificates last five years.",
    rows: [
      { label: "Who runs it", value: "Awarding bodies: BPEC, LCL Awards, City & Guilds and others" },
      { label: "Law", value: "Building Regulations 2010 Part G3 and Approved Document G" },
      { label: "Format", value: "Multiple-choice theory paper plus a practical assessment" },
      { label: "Pass mark", value: "Not published; Tigertest uses 70% as a readiness line" },
      { label: "Validity", value: "BPEC certificates last 5 years" },
      { label: "Biggest areas", value: "Safety devices and discharge pipework" },
    ],
    basedOn: "BPEC's unvented hot water qualification page and Approved Document G (2015 edition with 2016 and 2024 amendments), checked November 2026",
    source: { name: "GOV.UK: Approved Document G", url: "https://www.gov.uk/government/publications/sanitation-hot-water-safety-and-water-efficiency-approved-document-g" },
  },
  ukplumb: {
    answer:
      "Plumbing theory in England is assessed by multiple-choice knowledge tests. On the City & Guilds 6035-02 Level 2 Diploma in Plumbing Studies, each unit (health and safety, scientific principles, common processes, cold water, hot water, central heating, drainage, electrical principles) is an online multiple-choice test, mostly 40 questions in 75 minutes, with a pass mark of about 60%. On the Level 3 Plumbing and domestic heating technician apprenticeship (ST0303), the end-point knowledge test paper 1 is 60 multiple-choice questions in 120 minutes: 36 to pass and 50 for a distinction, followed by an option paper.",
    rows: [
      { label: "Who sets it", value: "City & Guilds (6035) and end-point assessment organisations (ST0303)" },
      { label: "C&G 6035-02", value: "Online multiple choice per unit, mostly 40 questions in 75 minutes" },
      { label: "ST0303 paper 1", value: "60 questions in 120 minutes, 36 to pass, 50 for a distinction" },
      { label: "Pass mark", value: "About 60% (City & Guilds); 36 of 60 (ST0303)" },
      { label: "Rules used", value: "Approved Documents G, H and L, HSE guidance (England)" },
    ],
    basedOn: "the City & Guilds 6035-02 handbook (v5.12, September 2026) and the ST0303 v1.2 end-point assessment plan, checked November 2026",
    source: { name: "Skills England: Plumbing and domestic heating technician (ST0303)", url: "https://skillsengland.education.gov.uk/apprenticeship-standards/st0303-v1-2" },
  },
  ukrbi: {
    answer:
      "To work as a building inspector in England (assessing plans, inspecting building work or advising a building control body) you must be on the Building Safety Regulator's register. Class 1 is a supervised trainee; classes 2 and 3 must pass an independent competence assessment from a BSR-approved scheme, based on the Building Inspector Competence Framework, and be reassessed at least every 4 years. Class 2 covers buildings under 18 m (categories A to F); class 3 adds non-standard and higher-risk buildings (G and H); class 4 is a technical manager. Every RBI must follow the BSR code of conduct. Each scheme sets its own assessment method, so Tigertest's 70% is a readiness line, not an official pass mark.",
    rows: [
      { label: "Regulator", value: "Building Safety Regulator (standalone since January 2026)" },
      { label: "Who assesses", value: "BSR-approved independent competence schemes" },
      { label: "Classes", value: "1 trainee, 2 (A to F), 3 (G and H), 4 technical manager" },
      { label: "Reassessment", value: "At least every 4 years" },
      { label: "Rules", value: "Building Act 1984 Part 2A, BICoF, RBI code of conduct" },
      { label: "Pass mark", value: "Set by each scheme; Tigertest uses 70%" },
    ],
    basedOn: "the GOV.UK registered building inspector guidance and the BSR codes and standards (updated 22 May 2026), checked November 2026",
    source: { name: "GOV.UK: Registered building inspectors", url: "https://www.gov.uk/guidance/registered-building-inspectors" },
  },
  ukbregs: {
    answer:
      "There is no single official Building Regulations exam. Builders, site managers, construction students and building control trainees are expected to know the requirements of Schedule 1 to the Building Regulations 2010 and the Approved Documents that show how to meet them in England. This practice test covers Parts A to T and regulation 7 with 200 original questions in four 50-question tests, and uses 70% as a readiness line.",
    rows: [
      { label: "Who sets the rules", value: "MHCLG (Approved Documents approved by the Secretary of State)" },
      { label: "Law", value: "Building Regulations 2010 (SI 2010/2214), Schedule 1" },
      { label: "Covers", value: "England only; Wales and Scotland have their own" },
      { label: "Pass mark", value: "No official exam; Tigertest uses 70%" },
      { label: "Recent change", value: "Second stair for flats with a top storey of 18 m or more, from 30 September 2026" },
      { label: "Coming", value: "Future Homes Standard (Parts L and F) from 24 March 2027" },
    ],
    basedOn: "the Approved Documents on GOV.UK and SI 2010/2214, checked November 2026",
    source: { name: "GOV.UK: Approved Documents", url: "https://www.gov.uk/government/collections/approved-documents" },
  },
  ukgas: {
    answer:
      "The ACS CCN1 assessment is the core domestic gas safety assessment of the Nationally Accredited Certification Scheme. Gas engineers in Great Britain who want to join Gas Safe Register show their competence by a recognised qualification or by passing CCN1 plus the appliance assessments they need at a UKAS-accredited certification body's assessment centre. Assessments combine practical tasks and theory, and certificates are renewed every five years. Tigertest covers the knowledge side: the Gas Safety (Installation and Use) Regulations 1998, HSE L56, the unsafe situations procedure, combustion and carbon monoxide, ventilation, flues, tightness testing, meters and safety devices.",
    rows: [
      { label: "Scheme", value: "Nationally Accredited Certification Scheme (ACS), standards by IGEM" },
      { label: "Assessed by", value: "UKAS-accredited certification bodies at ACS centres" },
      { label: "Leads to", value: "A certificate Gas Safe Register accepts for registration" },
      { label: "Format", value: "Practical and theory assessments against the CCN1 criteria" },
      { label: "Pass mark", value: "Not published; Tigertest uses 70%" },
      { label: "Renewal", value: "Every 5 years" },
    ],
    basedOn: "the IGEM ACS assessment pages, the CCN1 criteria (Issue 20.1) and HSE L56, checked November 2026",
    source: { name: "IGEM: ACS assessment", url: "https://www.igem.org.uk/technical/standard-setting-body/assessment.html" },
  },
  uk18ed: {
    answer:
      "The 18th Edition exam is the City & Guilds Level 3 Award in the Requirements for Electrical Installations (2382-26), on BS 7671:2018 with Amendment 4:2026, the IET Wiring Regulations. It is one online, open-book test of 60 multiple-choice questions in 2 hours, taken with a clean copy of BS 7671, and the pass mark is approximately 60%. 2382-26 replaced 2382-22 from 16 April 2026.",
    rows: [
      { label: "Questions", value: "60 multiple choice" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "About 60% (pass or fail)" },
      { label: "Open book", value: "BS 7671:2018+A4:2026 only, no notes or added material" },
      { label: "Biggest areas", value: "Protection for safety 15, selection and erection 14" },
      { label: "Qualification", value: "C&G Level 3 Award, 2382-26 (35 guided learning hours)" },
      { label: "Taken at", value: "Approved colleges and training centres, on screen" },
    ],
    basedOn: "the City & Guilds 2382-26 qualification handbook (v1.0, March 2026) and the IET and NICEIC Amendment 4 guidance, checked October 2026",
    source: { name: "City & Guilds: Requirements for Electrical Installations (2382)", url: "https://www.cityandguilds.com/qualifications-and-apprenticeships/building-services-industry/electrical-installation/2382-requirements-for-electrical-installations" },
  },
  capal: {
    answer:
      "The Canadian Firearms Safety Course (CFSC) is the RCMP course you must pass before applying for a Possession and Acquisition Licence (PAL) for non-restricted firearms. After classroom instruction from a provincially designated instructor you take a written test, usually 50 questions and mostly multiple choice, and a practical handling test, and you need 80% on each. Anyone 12 or older can take it; the PAL itself is for adults 18 and over and lasts 5 years.",
    rows: [
      { label: "Written test", value: "Usually 50 questions, mostly multiple choice" },
      { label: "Practical test", value: "Handling and PROVE on common actions" },
      { label: "Pass mark", value: "80% on each test" },
      { label: "Course delivered by", value: "Instructors designated by each province's Chief Firearms Officer" },
      { label: "Minimum age", value: "12 for the course, 18 for a PAL" },
      { label: "Licence", value: "PAL, valid 5 years; 28-day minimum wait for new applicants" },
      { label: "Restricted firearms", value: "Separate CRFSC course" },
    ],
    basedOn: "the RCMP Canadian Firearms Program course requirements and federal firearms law, checked October 2026",
    source: { name: "RCMP: Firearms safety courses", url: "https://rcmp.ca/en/firearms/firearms-safety-training-transport-and-storage/safety-courses" },
  },
  caelec: {
    answer:
      "The Red Seal Construction Electrician exam is the interprovincial journeyperson exam for electricians in Canada (309A in Ontario). It has 100 four-option multiple-choice questions in four hours, and you need 70% to pass. The questions are drawn from the Red Seal Occupational Standard's five major work activities, with code questions answered from the 2024 Canadian Electrical Code, Part I, supplied at the exam.",
    rows: [
      { label: "Questions", value: "100 multiple choice, four options each" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Biggest areas", value: "Wiring systems 30, distribution and service 28" },
      { label: "Code edition", value: "2024 CEC Part I (since June 2025)" },
      { label: "Calculator", value: "Supplied at the exam; no personal devices" },
      { label: "Given by", value: "Provincial and territorial apprenticeship authorities" },
    ],
    basedOn: "the Red Seal Construction Electrician exam breakdown and Exam Preparation Guide on red-seal.ca, checked October 2026",
    source: { name: "Red Seal: Construction Electrician exam information", url: "https://red-seal.ca/eng/trades/constelectric/exam-information.shtml" },
  },
  capsw: {
    answer:
      "Ontario has no single government PSW licensing exam. Every Personal Support Worker program, at public colleges, private career colleges and district school boards, must meet the 14 vocational learning outcomes of the Ministry of Colleges and Universities PSW program standard released in January 2022, and students sit their program's final exams; career college students usually write the NACC final exam, an online theory test taken after both placements. PSWs are not a regulated health profession, but since 1 December 2024 the Health and Supportive Care Providers Oversight Authority (HSCPOA) has kept a public register of PSWs.",
    rows: [
      { label: "Program standard", value: "Ontario PSW standard, January 2022 (14 learning outcomes)" },
      { label: "Final exam", value: "Set by each program; NACC final for career colleges (online, theory)" },
      { label: "Pass mark", value: "Set by the program (70% here is a readiness line)" },
      { label: "NACC program length", value: "700 hours, including placements" },
      { label: "Key laws", value: "Fixing Long-Term Care Act 2021, Health Care Consent Act, PHIPA, RHPA" },
      { label: "Oversight", value: "HSCPOA public register since December 2024" },
      { label: "Where PSWs work", value: "Long-term care, retirement homes, home and community care, hospitals" },
    ],
    basedOn: "the Ontario Personal Support Worker program standard (Ministry of Colleges and Universities, January 2022)",
    source: { name: "Ontario.ca: College program standard, Personal Support Worker", url: "https://www.ontario.ca/page/college-program-standard-personal-support-worker" },
  },
  casfa: {
    answer:
      "Standard First Aid with CPR Level C is the intermediate level of workplace first aid in Canada under the CSA Z1210 standard, usually a two-day course. You pass a hands-on skills check and a written multiple-choice test set by the training agency, most often at 75%, and the certificate usually lasts three years. Which workers need it, and how many first aiders a workplace needs, vary by province and territory.",
    rows: [
      { label: "Course length", value: "About 2 days (13 to 16 hours)" },
      { label: "Written test", value: "Multiple choice, set by the training agency" },
      { label: "Pass mark", value: "Usually 75% (70 to 80% by agency)" },
      { label: "Also required", value: "Hands-on skills check" },
      { label: "CPR level", value: "C: adult, child and infant, with AED" },
      { label: "Valid for", value: "Usually 3 years" },
      { label: "Standard", value: "CSA Z1210 intermediate level" },
      { label: "Workplace rules", value: "Vary by province and territory" },
    ],
    basedOn: "the CSA Z1210 first aid training standard and current Canadian first aid guidelines",
    source: { name: "Standards Council of Canada: CSA Z1210:24", url: "https://scc-ccn.ca/standardsdb/standards/4032281" },
  },
  cawhmis: {
    answer:
      "WHMIS is Canada's hazard communication system for hazardous products at work, aligned with the GHS. There is no single national WHMIS exam: every worker who may be exposed must get general WHMIS education and workplace-specific training, which usually ends with the employer's or trainer's own quiz. Suppliers must provide bilingual labels and 16-section safety data sheets under the Hazardous Products Regulations, amended in December 2022 with a transition that ended on December 14, 2025.",
    rows: [
      { label: "Exam", value: "No national exam; a course quiz set by the employer or trainer" },
      { label: "Pass mark", value: "Set by the trainer (practice line here: 80%)" },
      { label: "Who needs it", value: "Workers who use or may be exposed to hazardous products" },
      { label: "Training review", value: "At least yearly in most jurisdictions; varies" },
      { label: "Safety data sheet", value: "16 sections, English and French" },
      { label: "Pictograms", value: "GHS set in a red diamond, plus the WHMIS biohazard in a circle" },
      { label: "Latest change", value: "HPR amended Dec 15, 2022; transition ended Dec 14, 2025" },
      { label: "Rules set by", value: "Health Canada (suppliers) and provincial, territorial or federal OHS law (workplaces)" },
    ],
    basedOn: "Health Canada's amended Hazardous Products Regulations page and CCOHS WHMIS fact sheets, checked October 2026",
    source: { name: "Health Canada: Amended Hazardous Products Regulations", url: "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/occupational-health-safety/workplace-hazardous-materials-information-system/amendments-hazardous-products-regulations.html" },
  },
  oacp: {
    answer:
      "The OACP Certificate is the pre-screening that most Ontario police services, including the OPP, ask for before you apply as a police constable. It is sold and run by the Ontario Association of Chiefs of Police. The written part is an online, proctored assessment: Part B has 74 multiple-choice questions in 35 minutes, 44 on spelling, vocabulary, punctuation and grammar and 30 on police problem-solving, with only basic word-problem math and no calculator. Part C is a personality questionnaire. There is no pass or fail and you do not see your results: the services you apply to compare you with other applicants, and wrong answers carry a penalty. The certificate also needs a 14-day fitness log and vision and hearing tests, and it is valid for one year.",
    rows: [
      { label: "Part B questions", value: "74 multiple choice: 44 language, 30 problem-solving" },
      { label: "Time", value: "35 minutes for Part B" },
      { label: "Part C", value: "Personality questionnaire, untimed" },
      { label: "Scoring", value: "No pass mark; wrong answers carry a penalty" },
      { label: "Results", value: "Sent to the services you apply to, not to you" },
      { label: "Calculator", value: "Not allowed; blank paper is" },
      { label: "Valid", value: "1 year; retest from 10 months" },
      { label: "Run by", value: "Ontario Association of Chiefs of Police" },
    ],
    basedOn: "the OACP's Constable Selection System and OACP Certificate pages, checked November 2026",
    source: { name: "OACP: Constable Selection System", url: "https://oacp.ca/en/careers-in-policing/constable-selection-system.aspx" },
  },
  caabguard: {
    answer:
      "To be licensed as a security worker in Alberta (security guard, loss prevention worker, patrol dog handler, alarm responder or executive security), you complete an approved course, the Alberta Basic Security Training course or an accredited equivalent, with an approved training provider, then pass the provincial final exam with a score of 80% or higher. The exam is overseen by the Government of Alberta and marked by a Ministry or certified proctor. Applicants must be over 18, eligible to work in Canada, at Canadian Language Benchmark 5 in English, and have no criminal record, outstanding charges or ongoing criminal investigation. The licence is issued under the Security Services and Investigators Act and runs for 2 years. Alberta does not publish the number of questions or a time limit.",
    rows: [
      { label: "Pass mark", value: "80% on the provincial final exam" },
      { label: "Training first", value: "Alberta Basic Security Training or an accredited course" },
      { label: "Rewrites", value: "Allowed for up to 2 years from the start of the course" },
      { label: "Minimum age", value: "Over 18" },
      { label: "English", value: "Canadian Language Benchmark 5" },
      { label: "Licence term", value: "2 years, portable between employers" },
      { label: "Law", value: "Security Services and Investigators Act (Alberta)" },
      { label: "Run by", value: "Government of Alberta, Security Programs" },
    ],
    basedOn: "alberta.ca's security service worker licence page, the Ministry's SSIA provincial examination process and the ABST Participant Manual, checked November 2026",
    source: { name: "Alberta.ca: Security service worker licence", url: "https://www.alberta.ca/security-service-worker-licence" },
  },
  caguard: {
    answer:
      "The Ontario security guard test is the ministry's basic test you must pass before applying for a security guard licence. It has 60 multiple-choice questions in 75 minutes on the topics of the mandatory 40-hour basic training course, and the cut score is 62%. You book it with the training completion number from your course and take it online or at select DriveTest centres; you must be 18, entitled to work in Canada and have a clean criminal record to be licensed.",
    rows: [
      { label: "Questions", value: "60 multiple choice" },
      { label: "Time", value: "75 minutes (2-hour appointment)" },
      { label: "Passing score", value: "62%" },
      { label: "Training first", value: "40 hours incl. emergency first aid (33.5 without)" },
      { label: "Minimum age", value: "18" },
      { label: "Licence", value: "Digital, $80, renewed every two years" },
      { label: "Where", value: "Online or at select DriveTest centres" },
      { label: "Given by", value: "Ontario Ministry of the Solicitor General" },
    ],
    basedOn: "the Ontario Training Syllabus for Security Guards (updated July 2026) and the ministry security guard study guide, checked October 2026",
    source: { name: "Ontario.ca: Security guard and private investigator testing", url: "https://www.ontario.ca/page/security-guard-and-private-investigator-testing" },
  },
  caauto: {
    answer:
      "The Red Seal Automotive Service Technician exam is the interprovincial certification exam for auto service technicians in Canada (trade code 310S in Ontario). It has 125 four-option multiple-choice questions, you have up to 4 hours, and you need 70% to pass. Questions follow the 2023 Red Seal Occupational Standard's eight Major Work Activities, with electrical and comfort control, steering, suspension and brakes, and engine systems the largest.",
    rows: [
      { label: "Questions", value: "125 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Electrical and HVAC 23, chassis and brakes 23, engine 22" },
      { label: "Hybrid and EV", value: "9 questions (new in the 2023 standard)" },
      { label: "Fees and eligibility", value: "Set by each province or territory" },
      { label: "Given by", value: "Provincial and territorial apprenticeship authorities, for the Red Seal Program" },
    ],
    basedOn: "the Red Seal Automotive Service Technician exam breakdown and weightings (2023 RSOS) and the Red Seal Exam Preparation Guide, checked October 2026",
    source: { name: "Red Seal: Automotive Service Technician exam information", url: "https://red-seal.ca/eng/trades/autoservtech/exam-information.shtml" },
  },
  caplumb: {
    answer:
      "The Red Seal Plumber exam is the interprovincial certification exam for plumbers in Canada (trade code 306A in Ontario). It has 125 four-option multiple-choice questions, you have up to 4 hours, and you need 70% to pass. Questions follow the 2023 Red Seal Occupational Standard's seven Major Work Activities, with sewers, sewage treatment and DWV systems (26%) and water service and distribution (19%) the largest, and code questions are based on the National Plumbing Code of Canada 2020.",
    rows: [
      { label: "Questions", value: "125 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Sewers, septic and DWV 26%, water service and distribution 19%" },
      { label: "Code", value: "National Plumbing Code of Canada 2020" },
      { label: "Fees and eligibility", value: "Set by each province or territory" },
      { label: "Given by", value: "Provincial and territorial apprenticeship authorities, for the Red Seal Program" },
    ],
    basedOn: "the Red Seal Plumber exam information and weightings (2023 RSOS) and the Red Seal Exam Preparation Guide, checked October 2026",
    source: { name: "Red Seal: Plumber exam information", url: "https://red-seal.ca/eng/trades/plumbers/exam-information.shtml" },
  },
  cacarp: {
    answer:
      "The Red Seal Carpenter exam is the interprovincial journeyperson exam for carpenters in Canada. It has 100 multiple-choice questions with four options each, you have up to four hours, and you need 70% to pass. Questions follow the 2022 Red Seal Occupational Standard across seven major work activities, and candidates are given the 2020 National Building Code (Volume 2) and a reference booklet. Passing adds the Red Seal endorsement to your provincial or territorial certificate.",
    rows: [
      { label: "Questions", value: "100 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Largest areas", value: "Framing 20%, concrete work 16%" },
      { label: "Reference supplied", value: "2020 National Building Code, Volume 2" },
      { label: "Who can write it", value: "Apprentices and experienced tradespeople (hours vary by province)" },
      { label: "Run by", value: "Provincial and territorial apprenticeship authorities, Red Seal Program" },
    ],
    basedOn: "the Red Seal carpenter exam weightings (2022 standard) and the Red Seal Exam Preparation Guide, checked October 2026",
    source: { name: "Red Seal: Carpenter exam weightings", url: "https://red-seal.ca/eng/trades/carpenters/exam-weightings.shtml" },
  },
  caweld: {
    answer:
      "The Red Seal Welder exam is the interprovincial certificate of qualification exam for welders in Canada (trade code 456A in Ontario). It has 125 multiple-choice questions with four options each, a four-hour time limit and a pass mark of 70%. Since 2026 it follows the 2023 Red Seal Occupational Standard: common occupational skills 20 questions, layout and fabrication 28, cutting and gouging 23, and welding processes 54.",
    rows: [
      { label: "Questions", value: "125 multiple choice, 4 options each" },
      { label: "Time", value: "Up to 4 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Welding processes", value: "54 questions: SMAW 18, GMAW/FCAW/MCAW 18, GTAW 13, SAW 5" },
      { label: "Other areas", value: "Common skills 20, layout and fabrication 28, cutting and gouging 23" },
      { label: "Standard", value: "2023 Red Seal Occupational Standard for Welder" },
      { label: "Booked through", value: "Your provincial or territorial apprenticeship authority" },
    ],
    basedOn: "the Red Seal Welder exam breakdown and the Red Seal Exam Preparation Guide, checked October 2026",
    source: { name: "Red Seal: Welder exam information", url: "https://red-seal.ca/eng/trades/weld/exam-information.shtml" },
  },
  auwhite: {
    answer:
      "The White Card is the general construction induction card everyone needs before doing construction work in Australia. You get it by completing the nationally recognised unit CPCWHS1001 Prepare to work safely in the construction industry with a registered training organisation (RTO), usually face to face in one day. There is no exam with a set pass mark: the trainer assesses you as competent through written and oral questions and practical tasks such as fitting PPE and reporting hazards. The card is recognised in every state and territory, but in most states it lapses if you do no construction work for 2 years.",
    rows: [
      { label: "Unit", value: "CPCWHS1001 Prepare to work safely in the construction industry" },
      { label: "Delivered by", value: "Registered training organisations (RTOs)" },
      { label: "Assessment", value: "Trainer observes you; written, oral and practical tasks" },
      { label: "Pass mark", value: "None; competency-based (80% here is a readiness line)" },
      { label: "Practical tasks", value: "Fit hard hat, eye and hearing protection, hi-vis; report two hazards" },
      { label: "Card", value: "Recognised in every state and territory" },
      { label: "Lapses", value: "In most states after 2 years without construction work" },
      { label: "Issued by", value: "The state or territory regulator, or the RTO on its behalf" },
    ],
    basedOn: "the CPCWHS1001 unit of competency (Release 2) and the model WHS Regulations, checked October 2026",
    source: { name: "training.gov.au: CPCWHS1001", url: "https://training.gov.au/training/details/CPCWHS1001/unitdetails" },
  },
  ks2: {
    answer:
      "The KS2 SATs are the national curriculum tests every Year 6 pupil in England takes at school in May. English reading is one paper of three texts, 50 marks in 60 minutes. Grammar, punctuation and spelling is a 50-mark question paper in 45 minutes plus a 20-word spelling test. Mathematics is an arithmetic paper (40 marks, 30 minutes) and two reasoning papers (35 marks, 40 minutes each), with no calculator. Each subject is reported as a scaled score from 80 to 120, and 100 is the expected standard. Writing is assessed by the teacher, not by a test.",
    rows: [
      { label: "Who takes it", value: "Year 6 pupils in England, in May" },
      { label: "Reading", value: "1 paper, 3 texts, 50 marks, 60 minutes" },
      { label: "Grammar, punctuation and spelling", value: "Paper 1: 50 marks, 45 minutes; Paper 2: 20-word spelling test" },
      { label: "Maths", value: "Arithmetic 40 marks, 30 min; two reasoning papers, 35 marks, 40 min each; no calculator" },
      { label: "Scores", value: "Scaled 80 to 120 per subject; 100 is the expected standard, 110+ a high score" },
      { label: "Marks needed for 100 (2026)", value: "Reading 25/50, GPS 34/70, maths 56/110" },
      { label: "Given by", value: "The child's school, set by the Standards and Testing Agency" },
    ],
    basedOn: "the Standards and Testing Agency's key stage 2 test frameworks for English reading, English grammar, punctuation and spelling, and mathematics, and the 2026 scaled score conversion tables",
    source: { name: "Standards and Testing Agency: 2026 key stage 2 scaled score conversion tables", url: "https://www.gov.uk/government/publications/key-stage-2-tests-2026-scaled-scores" },
    tigertest:
      "Tigertest has two KS2 SATs practice tests (reading, grammar and punctuation Paper 1, and maths Papers 1, 2 and 3, each about 60% of the real length) with an estimated scaled score per subject, and five drills that each start with short lessons. All of it is free with no account required; the spelling test is not modelled.",
  },
  gcsemaths: {
    answer:
      "GCSE Mathematics in England is three written papers of 1 hour 30 minutes and 80 marks each: Paper 1 is non-calculator, and Papers 2 and 3 allow a calculator. The Foundation tier is graded 1 to 5 (4 is a standard pass, 5 a strong pass); about 25% of the marks are number, 20% algebra, 25% ratio, proportion and rates of change, 15% geometry and measures and 15% probability and statistics. AQA, Pearson Edexcel and OCR all follow the same Department for Education subject content, and grade boundaries are set after each exam.",
    rows: [
      { label: "Papers", value: "3 papers, 1 hour 30 minutes and 80 marks each" },
      { label: "Calculator", value: "Not on Paper 1; allowed on Papers 2 and 3" },
      { label: "Grades", value: "Foundation tier 1 to 5; 4 is a standard pass, 5 a strong pass" },
      { label: "Topics", value: "Number 25%, algebra 20%, ratio 25%, geometry 15%, probability and statistics 15%" },
      { label: "Pass mark", value: "Boundaries change by board and year; recently about 60% to 67% for a grade 4" },
      { label: "Exam boards", value: "AQA, Pearson Edexcel and OCR, same DfE subject content" },
    ],
    basedOn: "the Department for Education GCSE mathematics subject content (2013) and Ofqual's Foundation tier weightings, checked October 2026",
    source: { name: "GOV.UK: GCSE mathematics subject content and assessment objectives", url: "https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives" },
    tigertest:
      "Tigertest has two practice tests, each three timed papers of 20 questions (non-calculator, calculator, calculator) weighted like the Foundation tier, and five topic drills that open with short lessons on the basics. Every question has one final answer; the real papers also give marks for working. All of it is free with no account required.",
  },
  osslt: {
    answer:
      "The Ontario Secondary School Literacy Test (OSSLT) is EQAO's reading and writing test for students working toward the Ontario Secondary School Diploma, normally written for the first time in Grade 10. It is taken online in two sessions, Session A of about 65 minutes and Session B of about 75. It has 37 scored questions: 35 selected-response (23 reading questions on an information paragraph, a news report, a dialogue and a real-life narrative, and 12 writing questions) and two written answers, a short reading response and an opinion essay. Results are a scale score from 200 to 400, and 300 is needed for a successful outcome. Students who have been unsuccessful can rewrite it, and after two opportunities with at least one unsuccessful they can take the Ontario Secondary School Literacy Course (OSSLC) instead.",
    rows: [
      { label: "Who takes it", value: "Ontario secondary students, normally first in Grade 10" },
      { label: "Questions", value: "37 scored: 35 selected-response, 2 written answers" },
      { label: "Reading", value: "Information paragraph, news report, dialogue, real-life narrative" },
      { label: "Time", value: "Session A about 65 min, Session B about 75 min" },
      { label: "Passing score", value: "300 on a 200 to 400 scale (successful)" },
      { label: "If unsuccessful", value: "Rewrite, or the OSSLC after two opportunities" },
      { label: "Given by", value: "EQAO, online at the student's school" },
    ],
    basedOn: "the EQAO Ontario Secondary School Literacy Test Framework and the EQAO OSSLT assessment page",
    source: { name: "EQAO: Ontario Secondary School Literacy Test", url: "https://www.eqao.com/the-assessments/osslt/" },
    tigertest:
      "Tigertest has two 35-question OSSLT practice tests that follow the EQAO blueprint (all four reading forms and the 12 writing questions) and four drills that teach the basics first. All of it is free with no account required; the opinion essay and the written reading answer are not modelled.",
  },
  eqao9: {
    answer:
      "The EQAO Grade 9 Assessment of Mathematics is an online, computer-adaptive test that Ontario students write at school at the end of the de-streamed Grade 9 math course (MTH1W). It has two sessions of about 60 minutes, with 54 questions: 50 that count and 4 field-test questions. Each session starts with a medium set and then gives an easier or harder set. The 50 scored questions are 18 algebra (including coding), 10 number, 8 data, 8 geometry and measurement and 6 financial literacy. Results are reported as levels 1 to 4, with Level 3 the provincial standard, and from 2026-2027 the result is 20% of the MTH1W final mark.",
    rows: [
      { label: "Who takes it", value: "Ontario students finishing Grade 9 math (MTH1W), in a winter or spring window" },
      { label: "Format", value: "Online, two sessions of about 60 minutes, multi-stage adaptive" },
      { label: "Questions", value: "54 (50 scored, 4 field test)" },
      { label: "Strands", value: "Algebra 18, number 10, data 8, geometry and measurement 8, financial literacy 6" },
      { label: "Question types", value: "Single and multiple selection, drag and drop, drop-down, key entry" },
      { label: "Tools", value: "Built-in calculator (own calculator allowed) and the EQAO formula sheet" },
      { label: "Results", value: "Levels 1 to 4 (Level 3 is the provincial standard); 20% of the course mark from 2026-2027" },
    ],
    basedOn: "EQAO's Grade 9 Assessment of Mathematics framework and blueprint and the Ontario Grade 9 mathematics curriculum (MTH1W, 2021)",
    source: { name: "EQAO: Grade 9 Assessment of Mathematics", url: "https://eqao.com/the-assessments/grade-9-math" },
    tigertest:
      "Tigertest has two EQAO Grade 9 Math practice tests of two adaptive sessions each (25 scored questions per session, in EQAO's strand counts) and five strand drills that open with short Basics lessons. All of it is free with no account required; scores are percent correct, not EQAO levels.",
  },
  naplan: {
    answer:
      "NAPLAN (the National Assessment Program, Literacy and Numeracy) is sat online by Australian students in Years 3, 5, 7 and 9 each March. Year 9 sits four tests in a set order: Writing (42 minutes), Reading (65 minutes), Conventions of Language (45 minutes, spelling then grammar and punctuation) and Numeracy (65 minutes, a short non-calculator section, then an online calculator). The tests are tailored: how a student does on the first set of questions decides whether the next set is harder or easier. Since 2023 each domain is reported as one of four proficiency levels: Exceeding, Strong, Developing or Needs additional support. There is no pass mark.",
    rows: [
      { label: "Who takes it", value: "Students in Years 3, 5, 7 and 9 across Australia, in March" },
      { label: "Year 9 tests", value: "Writing 42 min, Reading 65 min, Conventions of Language 45 min, Numeracy 65 min" },
      { label: "Calculator", value: "Numeracy only, after a short non-calculator section that is locked once left" },
      { label: "Format", value: "Online, tailored: later testlets are harder or easier depending on earlier answers" },
      { label: "Results", value: "Exceeding, Strong, Developing or Needs additional support per domain; no pass mark" },
      { label: "Year 9 Strong from", value: "Reading 539, Spelling 532, Grammar and punctuation 545, Numeracy 536" },
      { label: "Given by", value: "The student's school, on ACARA's national assessment platform" },
    ],
    basedOn: "ACARA's published NAPLAN test design, tailored test structure and 2023 proficiency standards, and the Year 9 Australian Curriculum (Version 9.0)",
    source: { name: "ACARA: NAPLAN, what's in the tests", url: "https://www.nap.edu.au/naplan/whats-in-the-tests" },
    tigertest:
      "Tigertest has two NAPLAN Year 9 practice tests covering Reading, Conventions of Language and Numeracy in tailored parts, an estimated scale score per domain against the proficiency levels, and six drills that teach the basics first. All of it is free with no account required; Writing and the spelling dictation are not modelled.",
  },
  nswsel: {
    answer:
      "The Selective High School Placement Test is the NSW Department of Education's entry test for Year 7 places in selective high schools, sat on a computer in Year 6. It has four tests, each weighted 25 percent: Reading (17 questions with 38 answers in 45 minutes), Mathematical Reasoning (35 questions in 40 minutes, five options each, no calculator), Thinking Skills (40 questions in 40 minutes, four options each) and Writing (one task in 30 minutes). There is no pass mark: results are scaled and combined into a placement score, places are offered in order of merit, and each school's minimum entry score changes every year.",
    rows: [
      { label: "Who takes it", value: "Year 6 students in NSW applying for Year 7 at a selective high school" },
      { label: "Reading", value: "17 questions, 38 answers, 45 minutes, multiple choice" },
      { label: "Mathematical Reasoning", value: "35 questions, 40 minutes, five options, no calculator" },
      { label: "Thinking Skills", value: "40 questions, 40 minutes, four options" },
      { label: "Writing", value: "1 open response, 30 minutes" },
      { label: "Weighting", value: "Each test 25 percent" },
      { label: "Passing score", value: "No pass mark; places offered in order of merit" },
      { label: "Given by", value: "NSW Department of Education, on computers at test centres" },
    ],
    basedOn: "the NSW Department of Education's published test format for the Selective High School Placement Test",
    source: { name: "NSW Department of Education: get ready for the Selective High School Placement Test", url: "https://education.nsw.gov.au/schooling/students/oc-and-shs/going-to-a-selective-high-school/get-ready-for-the-selective-high-school-placement-test" },
    tigertest:
      "Tigertest has two full practice tests covering Reading, Mathematical Reasoning and Thinking Skills at the real lengths and times, a percent score per section, and five drills that teach the basics first. All of it is free with no account required; Writing is not modelled.",
  },
  naplan7: {
    answer:
      "NAPLAN (the National Assessment Program, Literacy and Numeracy) is sat online by Australian students in Years 3, 5, 7 and 9 each March. Year 7 sits four tests in a set order: Writing (42 minutes), Reading (65 minutes), Conventions of Language (45 minutes, spelling then grammar and punctuation) and Numeracy (65 minutes, a short non-calculator section, then an online calculator). The tests are tailored: how a student does on the first set of questions decides whether the next set is harder or easier. Since 2023 each domain is reported as one of four proficiency levels: Exceeding, Strong, Developing or Needs additional support. There is no pass mark.",
    rows: [
      { label: "Who takes it", value: "Students in Years 3, 5, 7 and 9 across Australia, in March" },
      { label: "Year 7 tests", value: "Writing 42 min, Reading 65 min, Conventions of Language 45 min, Numeracy 65 min" },
      { label: "Calculator", value: "Numeracy only, after a short non-calculator section that is locked once left" },
      { label: "Format", value: "Online, tailored: later testlets are harder or easier depending on earlier answers" },
      { label: "Results", value: "Exceeding, Strong, Developing or Needs additional support per domain; no pass mark" },
      { label: "Year 7 Strong from", value: "Reading 500, Spelling 497, Grammar and punctuation 513, Numeracy 500" },
      { label: "Given by", value: "The student's school, on ACARA's national assessment platform" },
    ],
    basedOn: "ACARA's published NAPLAN test design, tailored test structure and 2023 proficiency standards, and the Year 7 Australian Curriculum (Version 9.0)",
    source: { name: "ACARA: NAPLAN results and reports", url: "https://www.nap.edu.au/naplan/results-and-reports" },
    tigertest:
      "Tigertest has two NAPLAN Year 7 practice tests covering Reading, Conventions of Language and Numeracy in tailored parts, an estimated scale score per domain against the Year 7 proficiency levels, and six drills that teach the basics first. All of it is free with no account required; Writing and the spelling dictation are not modelled.",
  },
  ocnsw: {
    answer:
      "The Opportunity Class Placement Test is the NSW Department of Education's test for Year 5 places in opportunity classes, sat on a computer in mid-May of Year 4. It has three multiple-choice tests, each weighted one third: Reading (14 questions with 33 answers in 40 minutes), Mathematical Reasoning (35 questions in 40 minutes, five options each, no calculator) and Thinking Skills (30 questions in 30 minutes, four options each). There is no writing test and no pass mark: results are scaled, places are offered in order of merit, and each school's minimum entry score changes every year.",
    rows: [
      { label: "Who takes it", value: "Year 4 students applying for a Year 5 opportunity class in NSW" },
      { label: "Reading", value: "14 questions, 33 answers, 40 minutes, multiple choice" },
      { label: "Mathematical Reasoning", value: "35 questions, 40 minutes, five options, no calculator" },
      { label: "Thinking Skills", value: "30 questions, 30 minutes, four options" },
      { label: "Writing", value: "None" },
      { label: "Weighting", value: "Each test one third" },
      { label: "Passing score", value: "No pass mark; places offered in order of merit" },
      { label: "Given by", value: "NSW Department of Education, on computers at test centres, in mid-May" },
    ],
    basedOn: "the NSW Department of Education's published test format for the Opportunity Class Placement Test",
    source: { name: "NSW Department of Education: get ready for the Opportunity Class Placement Test", url: "https://education.nsw.gov.au/schooling/students/oc-and-shs/going-to-an-opportunity-class/get-ready-for-the-opportunity-class-placement-test" },
    tigertest:
      "Tigertest has two full practice tests covering Reading, Mathematical Reasoning and Thinking Skills at the real lengths and times, a percent score per section, and five drills that teach the basics first. All of it is free with no account required.",
  },
  vicsel: {
    answer:
      "The Victorian Selective Entry High Schools exam is the entry test for Year 9 places at Nossal High School, Suzanne Cory High School, The Mac.Robertson Girls' High School and Melbourne High School, sat on paper in June of Year 8. ACER runs applications, the exam and offers for the Victorian Department of Education. The exam has Mathematics and Quantitative Reasoning (60 minutes, multiple choice), a 20-minute break, Reading and Verbal Reasoning (55 minutes, multiple choice) and Writing (two tasks in 40 minutes). Calculators are not allowed and no section goes beyond the Year 8 curriculum. There is no pass mark: about 85 percent of the roughly 1,000 places are offered in rank order of exam performance.",
    rows: [
      { label: "Who takes it", value: "Year 8 students in Victoria applying for Year 9 at a selective entry high school" },
      { label: "Mathematics and Quantitative Reasoning", value: "60 minutes, multiple choice, no calculator" },
      { label: "Reading and Verbal Reasoning", value: "55 minutes, multiple choice" },
      { label: "Writing", value: "2 tasks, 40 minutes" },
      { label: "Content level", value: "Nothing beyond the Year 8 curriculum" },
      { label: "Places", value: "About 1,000 across four schools; 85% standard merit, up to 10% equity, up to 5% principal discretion" },
      { label: "Passing score", value: "No pass mark; places offered in rank order" },
      { label: "Given by", value: "ACER for the Victorian Department of Education, on paper at exam centres in June" },
    ],
    basedOn: "the Victorian Government's selective entry high schools page and ACER's published exam format",
    source: { name: "Victorian Government: selective entry high schools", url: "https://www.vic.gov.au/selective-entry-high-schools" },
    tigertest:
      "Tigertest has two full practice tests covering Mathematics and Quantitative Reasoning and Reading and Verbal Reasoning at the real times, 40 questions per section, a percent score per section, and four drills that teach the basics first. All of it is free with no account required; Writing is not modelled.",
  },
  hscmaths: {
    answer:
      "HSC Mathematics Standard 2 is one written paper sat by Year 12 students in NSW in the HSC exam period: 100 marks in 2 hours 30 minutes plus 10 minutes reading time, with NESA-approved calculators and a reference sheet. Section I is objective-response (multiple-choice) questions worth 15 marks; Section II is 35 to 40 items worth 85 marks, some with parts and at least two worth 4 or 5 marks. From the 2027 HSC it examines the Mathematics Standard 11-12 Syllabus (2024), focusing on Year 12 with Year 11 as assumed knowledge.",
    rows: [
      { label: "Who takes it", value: "Year 12 students in NSW, in the October to November HSC exam period" },
      { label: "Paper", value: "100 marks, 2 hr 30 min plus 10 min reading time" },
      { label: "Sections", value: "Section I: 15 marks objective response; Section II: 85 marks, 35 to 40 items" },
      { label: "Calculator and formulas", value: "NESA-approved calculator; reference sheet provided" },
      { label: "Syllabus", value: "Mathematics Standard 11-12 (2024), first examined in 2027" },
      { label: "Results", value: "HSC mark (exam and school assessment) reported in Bands 1 to 6" },
      { label: "Given by", value: "NSW Education Standards Authority (NESA)" },
    ],
    basedOn: "the NESA Mathematics Standard 11-12 Syllabus (2024) and its HSC examination specifications for Mathematics Standard 2",
    source: { name: "NESA: Mathematics Standard 11-12 Syllabus (2024), HSC examinations", url: "https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-standard-11-12-2024/assessment/hsc-examinations" },
    tigertest:
      "Tigertest has two HSC Maths Standard 2 practice papers (15 multiple-choice and 25 short-answer questions each, with a reference sheet) and six topic drills, three of which open with short Basics lessons. All of it is free with no account required; scores are percent correct, not bands.",
  },
  aursa: {
    answer:
      "SITHFAB021 Provide responsible service of alcohol is the national RSA unit for anyone who sells, serves or supplies alcohol in Australia. It is a short course, often a few hours online or in a classroom, assessed by a registered training organisation with knowledge questions and practical tasks rather than a single national exam; most providers require every knowledge question to be correct. Each state and territory sets its own certification rules, such as approved courses, photo cards and refreshers.",
    rows: [
      { label: "Unit", value: "SITHFAB021 (replaced SITHFAB002)" },
      { label: "Format", value: "RTO knowledge questions plus practical tasks" },
      { label: "Pass mark", value: "Set by the RTO, usually all knowledge questions correct (80% here is a readiness line)" },
      { label: "Course length", value: "Usually a few hours, by provider" },
      { label: "Legal drinking age", value: "18 in every state and territory" },
      { label: "Standard drink", value: "10 g of alcohol" },
      { label: "Certificate validity", value: "Varies by state (some require refreshers)" },
    ],
    basedOn: "the SITHFAB021 unit and assessment requirements on training.gov.au and the national alcohol guidelines, checked October 2026",
    source: { name: "training.gov.au: SITHFAB021 Provide responsible service of alcohol", url: "https://training.gov.au/Training/Details/SITHFAB021" },
  },
  aurcg: {
    answer:
      "RCG (Responsible Conduct of Gambling) or RSG (Responsible Service of Gambling) is the training staff need before working with gaming machines, Keno, wagering or table games in Australian hotels, clubs and casinos. Most courses deliver the national unit SITHGAM022 Provide responsible gambling services, assessed by a registered training organisation as competent or not yet competent, with no national pass mark. Each state or territory adds its own rules, approved courses and refresher periods.",
    rows: [
      { label: "National unit", value: "SITHGAM022 Provide responsible gambling services" },
      { label: "Replaced", value: "SITHGAM001 (equivalent, 2022)" },
      { label: "Assessment", value: "Competency based: questions, scenarios, observation" },
      { label: "Pass mark", value: "None nationally; competent or not yet competent" },
      { label: "Course length", value: "Usually under a day; varies by provider" },
      { label: "Names", value: "RCG in NSW, RSG in Victoria and Queensland" },
      { label: "State rules", value: "Set by each state or territory regulator" },
    ],
    basedOn: "the SITHGAM022 unit and assessment requirements on training.gov.au, checked October 2026",
    source: { name: "training.gov.au: SITHGAM022 unit file", url: "https://training.gov.au/TrainingComponentFiles/SIT/SITHGAM022_R1.xml" },
  },
  aufss: {
    answer:
      "A food safety supervisor (FSS) is the certified person that Australian caterers, food service and related retail businesses must appoint under Standard 3.2.2A of the Food Standards Code, which has applied since December 2023. The certificate comes from a registered training organisation, usually for units SITXFSA005 and SITXFSA006 in hospitality, and must have been obtained within the past five years. Assessment is competency based, with knowledge questions and practical tasks and no fixed pass mark. NSW adds its own key focus areas.",
    rows: [
      { label: "Who needs one", value: "Category one and two food businesses" },
      { label: "Units (hospitality)", value: "SITXFSA005 and SITXFSA006" },
      { label: "Assessment", value: "Competency based, no pass mark" },
      { label: "Certificate valid", value: "Obtained within the past 5 years" },
      { label: "Key temperatures", value: "5°C or below, 60°C or above" },
      { label: "Cooling", value: "60°C to 21°C in 2 h, to 5°C in 4 more" },
      { label: "Records (category one)", value: "Kept at least 3 months" },
      { label: "NSW extras", value: "Allergens, eggs, cleaning, Food Act offences" },
    ],
    basedOn: "FSANZ Standards 3.2.2 and 3.2.2A and the SITXFSA005 and SITXFSA006 units, checked October 2026",
    source: { name: "FSANZ: Food safety supervisor", url: "https://www.foodstandards.gov.au/business/food-safety/food-safety-supervisor" },
  },
  aufirstaid: {
    answer:
      "HLTAID011 Provide First Aid is the national unit of competency that most Australian workplaces require of their first aiders. It is taught by registered training organisations and assessed by practical demonstration, including at least 2 minutes of uninterrupted CPR on adult and infant manikins and use of an AED, plus a knowledge assessment set by the training organisation. Answers follow Australian Resuscitation Council guidelines, and the certificate is usually renewed every 3 years with CPR refreshed every 12 months.",
    rows: [
      { label: "Unit", value: "HLTAID011 Provide First Aid (includes CPR)" },
      { label: "Assessment", value: "Practical skills plus a knowledge quiz" },
      { label: "CPR requirement", value: "2 minutes uninterrupted on a floor manikin" },
      { label: "Pass mark", value: "Set by each training organisation" },
      { label: "Renewal", value: "Usually every 3 years" },
      { label: "CPR refresher", value: "Every 12 months" },
      { label: "Guidelines", value: "Australian Resuscitation Council (ANZCOR)" },
      { label: "Emergency number", value: "000 (112 from mobiles)" },
    ],
    basedOn: "The HLTAID011 unit and assessment requirements on training.gov.au, the Australian Resuscitation Council guidelines and Safe Work Australia's model Code of Practice on first aid, checked October 2026",
    source: { name: "training.gov.au: HLTAID011 Provide First Aid", url: "https://training.gov.au/Training/Details/HLTAID011" },
  },
  auforklift: {
    answer:
      "In Australia, operating a forklift truck at work needs a high risk work licence of class LF. You are assessed by an accredited assessor against the national unit TLILIC0003 Licence to operate a forklift truck: a knowledge assessment, including load weight calculations, and a practical on a real forklift (simulators are not allowed). You then apply to your state or territory WHS regulator, generally within 60 days. Applicants must be 18 or older, and the licence lasts 5 years and is recognised in every state and territory.",
    rows: [
      { label: "Licence", value: "High risk work licence, class LF (order-pickers are class LO)" },
      { label: "Unit of competency", value: "TLILIC0003 Licence to operate a forklift truck" },
      { label: "Assessment", value: "Knowledge (incl. calculations) and practical, by an accredited assessor" },
      { label: "Pass mark", value: "Set by the national assessment materials (practice line here: 80%)" },
      { label: "Minimum age", value: "18" },
      { label: "Apply within", value: "60 days of the assessment (check your regulator)" },
      { label: "Licence valid", value: "5 years, recognised nationally" },
      { label: "Issued by", value: "State or territory WHS regulator; fees vary by state" },
    ],
    basedOn: "The TLILIC0003 Assessment Requirements on training.gov.au and state regulator high risk work licence pages, checked October 2026",
    source: { name: "training.gov.au: TLILIC0003 Licence to operate a forklift truck", url: "https://training.gov.au/Training/Details/tlilic0003" },
  },
  auwah: {
    answer:
      "Working at heights training in Australia is the nationally recognised unit RIIWHS204 Work safely at heights, which replaced RIIWHS204E in September 2026 as an equivalent unit. It is usually a one-day course with a registered training organisation, assessed by practical tasks plus a written knowledge assessment that each RTO sets, with no national pass mark. The unit has no expiry date, though some employers set their own refresher requirements, and site rules vary by state and territory.",
    rows: [
      { label: "Unit", value: "RIIWHS204 (formerly RIIWHS204E)" },
      { label: "Course length", value: "Usually 1 day" },
      { label: "Assessment", value: "Practical tasks plus a knowledge test" },
      { label: "Pass mark", value: "Set by each RTO (competency based)" },
      { label: "Delivered by", value: "Registered training organisations" },
      { label: "Expiry", value: "None set; some employers require refreshers" },
      { label: "Rules", value: "Model WHS Regulations and falls codes" },
      { label: "State differences", value: "Vary by state and territory" },
    ],
    basedOn: "the RIIWHS204 unit, the model WHS Regulations and the Safe Work Australia falls codes of practice",
    source: { name: "training.gov.au: RIIWHS204 Work safely at heights", url: "https://training.gov.au/Training/Details/RIIWHS204" },
  },
  gcsehigher: {
    answer:
      "GCSE Mathematics Higher tier is three written papers sat at the end of Year 11 in England: 1 hour 30 minutes and 80 marks each, with Paper 1 non-calculator and Papers 2 and 3 calculator. Any topic can appear on any paper, weighted 30% algebra, 20% ratio, proportion and rates of change, 20% geometry and measures, 15% number and 15% probability and statistics. Higher tier awards grades 9 to 4, with an allowed grade 3, and grade boundaries are set after each exam series.",
    rows: [
      { label: "Who takes it", value: "Year 11 students in England (and resit students), usually in May and June" },
      { label: "Papers", value: "3 papers, 1 hr 30 min and 80 marks each (240 marks)" },
      { label: "Calculator", value: "Paper 1 non-calculator; Papers 2 and 3 calculator" },
      { label: "Grades", value: "9 to 4, with an allowed grade 3; boundaries change each year" },
      { label: "Content weighting", value: "Algebra 30%, ratio 20%, geometry 20%, number 15%, probability and statistics 15%" },
      { label: "Given by", value: "AQA, Pearson Edexcel or OCR, to the DfE subject content" },
    ],
    basedOn: "the Department for Education's GCSE mathematics subject content and assessment objectives (2013) and its Higher tier weightings",
    source: { name: "DfE: GCSE mathematics subject content and assessment objectives", url: "https://www.gov.uk/government/publications/gcse-mathematics-subject-content-and-assessment-objectives" },
    tigertest:
      "Tigertest has two GCSE Maths Higher practice tests of three timed papers each (20 questions per paper, Paper 1 without a calculator) and five topic drills, four of which open with short Basics lessons. All of it is free with no account required; scores are percent correct, not grades.",
  },
  gcsescience: {
    answer:
      "GCSE Combined Science is a double award worth two GCSEs, taken by most students in England at the end of Year 11 and graded 9-9 down to 1-1. Students sit six written papers, two each for biology, chemistry and physics; on the most widely taken specification each paper lasts 1 hour 15 minutes, is worth 70 marks and counts for a sixth of the grade. There are Foundation (grades 1-1 to 5-5) and Higher (up to 9-9) tiers, calculators are allowed, and for the 2025 to 2027 exams every candidate is given a physics equation sheet.",
    rows: [
      { label: "Who takes it", value: "Most Year 11 students in England, in May and June" },
      { label: "Papers", value: "Six: two biology, two chemistry, two physics" },
      { label: "Time", value: "1 hour 15 minutes a paper on the largest specification" },
      { label: "Grades", value: "9-9 to 1-1 (double award); Foundation tier up to 5-5" },
      { label: "Given on the day", value: "Calculator; physics equation sheet (2025 to 2027)" },
      { label: "Set by", value: "Exam boards (AQA, Pearson Edexcel, OCR, Eduqas) on DfE subject content" },
    ],
    basedOn: "the Department for Education GCSE combined science subject content and the 2024 decision on equation sheets for 2025 to 2027",
    source: { name: "Department for Education: GCSE combined science subject content", url: "https://www.gov.uk/government/publications/gcse-combined-science" },
    tigertest:
      "Tigertest has two timed practice tests (20 biology, 20 chemistry and 20 physics questions each) and six drills split by paper 1 and paper 2 topics, four of which start with short lessons on the maths skills. All of it is free with no account required.",
  },
  gcsecs: {
    answer:
      "GCSE Computer Science is two written exams of equal weight, sat at the end of Year 11 in England: one on computational thinking, algorithms and programming, and one on computer systems (data representation, hardware, networks, security and the impact of technology). AQA's papers are 2 hours and 1 hour 45 minutes for 90 marks each; OCR's are 1 hour 30 minutes for 80 marks each; Pearson Edexcel's programming paper is a 2-hour on-screen exam. Grades run 9 to 1, with boundaries set after each exam series.",
    rows: [
      { label: "Who takes it", value: "Year 11 students in England, in May and June" },
      { label: "Papers", value: "2 papers, 50% each: programming and computer systems" },
      { label: "Time and marks", value: "AQA 2 h and 1 h 45 min, 90 marks each; OCR 1 h 30 min, 80 marks each" },
      { label: "Calculator", value: "Not allowed on the written papers" },
      { label: "Grades", value: "9 to 1; boundaries change each year" },
      { label: "Given by", value: "AQA, OCR or Pearson Edexcel, to the DfE subject content" },
    ],
    basedOn: "the Department for Education's GCSE subject content for computer science (updated March 2025) and the AQA 8525, OCR J277 and Pearson Edexcel 1CP2 schemes of assessment",
    source: { name: "DfE: GCSE subject content for computer science", url: "https://www.gov.uk/government/publications/gcse-computer-science/gcse-subject-content-for-computer-science" },
    tigertest:
      "Tigertest has two GCSE Computer Science practice tests of two timed 30-question papers each and seven topic drills, three of which open with step-by-step basics (binary, hex, binary addition, file sizes, trace tables and truth tables). All of it is free with no account required; scores are percent correct, not grades.",
  },
  elevenplus: {
    answer:
      "The 11+ is the entrance test for grammar schools in parts of England and in Northern Ireland, usually sat in September of Year 6. There is no single national test: each area or school sets its own. Most multiple-choice 11+ tests are drawn from English (comprehension, spelling, punctuation and grammar), maths (Key Stage 2), verbal reasoning (word and code puzzles) and non-verbal reasoning (shape puzzles), with papers of about 45 to 60 minutes marked by computer. Raw marks are turned into an age-standardised score, and each area or school sets its own qualifying score.",
    rows: [
      { label: "Who takes it", value: "Year 6 pupils applying to grammar schools, usually in September" },
      { label: "Papers", value: "English, maths, verbal reasoning and non-verbal reasoning; areas choose and combine them" },
      { label: "Format", value: "Multiple choice on a separate answer sheet, computer marked" },
      { label: "Typical length", value: "About 45 to 60 minutes a paper" },
      { label: "Passing score", value: "No single pass mark; an age-standardised score against a local qualifying score" },
      { label: "Set by", value: "Each local authority, consortium or grammar school" },
    ],
    basedOn: "the national curriculum in England for Key Stage 2 English and mathematics and the published formats of multiple-choice 11+ tests such as the Kent Test",
    source: { name: "Kent County Council: prepare for the Kent Test", url: "https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/prepare-for-the-kent-test" },
    tigertest:
      "Tigertest has two timed practice tests (English, Maths and Verbal Reasoning, 90 questions each) and six drills, four of which start with short click-through lessons on skills like hidden words, letter codes and fractions of amounts. Non-verbal reasoning is not covered. All of it is free with no account required.",
  },
  fsmaths: {
    answer:
      "Functional Skills Maths Level 2 is an Ofqual-regulated qualification in England that tests using maths to solve real-life problems. It is one exam set by the awarding body you register with, with a non-calculator part worth 25% of the marks and a calculator part for the rest; about three-quarters of the marks are for multi-step problems. It covers using numbers (including fractions, percentages, ratio and formulas), measures, shape and space, and handling data and probability. Each awarding body sets its own paper length and pass mark.",
    rows: [
      { label: "Who takes it", value: "Adults, apprentices and college learners in England" },
      { label: "Format", value: "One exam: a non-calculator section (25% of marks) and a calculator section" },
      { label: "Time", value: "Set by the awarding body, often around 2 hours (Pearson Edexcel: 25 min + 1 hr 30 min)" },
      { label: "Passing score", value: "Set for each paper by the awarding body" },
      { label: "Content", value: "Number; measures, shape and space; handling information and data" },
      { label: "Given by", value: "Ofqual-regulated awarding bodies, on paper or on screen" },
    ],
    basedOn: "the Department for Education's Functional Skills mathematics subject content (Level 2) and Ofqual's assessment weightings",
    source: { name: "DfE: Functional Skills subject content, mathematics", url: "https://www.gov.uk/government/publications/functional-skills-subject-content-mathematics" },
    tigertest:
      "Tigertest has two Functional Skills Maths Level 2 practice papers (10 non-calculator and 30 calculator questions each) and four topic drills, each opening with short click-through lessons. All of it is free with no account required; scores are percent correct.",
  },
  cscs: {
    answer:
      "Most CSCS cards need a pass in the CITB Health, Safety and Environment test taken in the last 2 years. The operatives version, for site workers, has 50 multiple-choice questions in 45 minutes and you need 45 right (90%). It costs 23.50 pounds and is taken at a Pearson Professional Centre. Supervisors and managers take a separate managers and professionals test, and some trades a specialist test.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "45 of 50 (90%)" },
      { label: "Fee", value: "£23.50" },
      { label: "Where", value: "Pearson Professional Centres" },
      { label: "Pass valid for a card", value: "2 years" },
      { label: "Versions", value: "Operatives, Specialists, Managers and Professionals" },
      { label: "Given by", value: "CITB, for CSCS cards in Great Britain" },
    ],
    basedOn: "the CITB HS&E test pages and the CSCS test FAQ",
    source: { name: "CITB: Operatives test", url: "https://www.citb.co.uk/courses-tests/health-safety-and-environment-hse-test/operatives-test" },
  },
  ukfood: {
    answer:
      "The Level 2 Award in Food Safety (or Food Safety and Hygiene) for Catering is a short regulated qualification for anyone who prepares or serves food in the UK, usually a one-day course ending in a multiple-choice exam of 20 to 30 questions. Pass marks are set by each awarding body, usually 60 to 70 percent. The law does not require the certificate itself, but food handlers must be supervised and trained in food hygiene to suit their work, and most employers use the Level 2 to show it.",
    rows: [
      { label: "Exam", value: "Multiple choice, usually 20 to 30 questions" },
      { label: "Time", value: "Up to about 1 hour" },
      { label: "Pass mark", value: "Set by awarding body, about 60 to 70%" },
      { label: "Course length", value: "About 6 to 9 guided hours" },
      { label: "Legally required?", value: "Training yes; a certificate no" },
      { label: "Key temperatures", value: "8°C chill, 63°C hot hold, 75°C cook" },
      { label: "Allergens to know", value: "14, plus Natasha's Law labels" },
      { label: "Regulated by", value: "Ofqual, Qualifications Wales and CCEA" },
    ],
    basedOn: "the Level 2 Food Safety in Catering unit and Food Standards Agency guidance, checked October 2026",
    source: { name: "Food Standards Agency: Safer food, better business", url: "https://www.food.gov.uk/business-guidance/safer-food-better-business" },
  },
  ukfood3: {
    answer:
      "The Level 3 Award in Food Safety (Supervising) for Catering is a regulated UK qualification for supervisors, head chefs and kitchen managers, covering food safety law and enforcement, HACCP-based food safety management, contamination, temperature control, hygiene, training, cleaning and pests. Each awarding body sets its own exam; Highfield's, for example, is 45 multiple-choice questions in 90 minutes, with a pass at 30 (66 percent) and a distinction at 36. The law requires supervision and suitable training, not this certificate itself.",
    rows: [
      { label: "Exam (Highfield)", value: "45 multiple-choice questions" },
      { label: "Time (Highfield)", value: "90 minutes" },
      { label: "Pass mark (Highfield)", value: "30 of 45 (66%); distinction 36" },
      { label: "Course length", value: "About 20 guided learning hours" },
      { label: "Legally required?", value: "Training and supervision yes; this certificate no" },
      { label: "Core topics", value: "HACCP, enforcement, due diligence, supervising staff" },
      { label: "Regulated by", value: "Ofqual and Qualifications Wales" },
    ],
    basedOn: "the Highfield Level 3 Award in Food Safety for Catering specification, UK food hygiene law and Food Standards Agency guidance, checked November 2026",
    source: { name: "Highfield: Level 3 Award in Food Safety for Catering specification", url: "https://centres.highfieldqualifications.com/Assets/DownloadArea/QualificationDownloads/[25082021_1546]_L3_FSC_(RQF)_Qualification_specification_v1.2_Aug21.pdf" },
  },
  ukhs2: {
    answer:
      "The Level 2 Award in Health and Safety in the Workplace is a short regulated UK qualification for anyone at work, covering employer and employee duties, risk assessment, common workplace hazards and their controls, and what to do after accidents and emergencies. It is offered by several awarding bodies, each with its own multiple-choice exam; RSPH's, for example, is 25 questions in 40 minutes, passed by scoring at least 16 (64 percent). The law requires suitable training, not this certificate itself.",
    rows: [
      { label: "Exam (RSPH)", value: "25 multiple-choice questions" },
      { label: "Time (RSPH)", value: "40 minutes" },
      { label: "Pass mark (RSPH)", value: "16 of 25 (64%)" },
      { label: "Course length", value: "About 6 to 10 guided learning hours" },
      { label: "Legally required?", value: "Suitable training yes; this certificate no" },
      { label: "Core topics", value: "Duties, risk assessment, hazards and controls, accidents" },
      { label: "Regulated by", value: "Ofqual (also Qualifications Wales and CCEA for some)" },
    ],
    basedOn: "the RSPH Level 2 Award in Health and Safety in the Workplace specification, Great Britain health and safety law and HSE guidance, checked November 2026",
    source: { name: "RSPH: Level 2 Award in Health and Safety in the Workplace", url: "https://www.rsph.org.uk/qualification/level-2-award-in-health-and-safety-in-the-workplace.html" },
  },
  ukaplh: {
    answer:
      "The Level 2 Award for Personal Licence Holders (APLH) is the accredited qualification you need before applying for a personal licence to sell alcohol in England and Wales. It is a one-unit course on the Licensing Act 2003, usually taught in a day, ending in a 40-question multiple-choice exam where you need 28 correct (70%). You then apply to the licensing authority where you live; the licence lasts indefinitely.",
    rows: [
      { label: "Questions", value: "40 multiple choice" },
      { label: "Time", value: "40 to 60 minutes, by awarding body" },
      { label: "Pass mark", value: "28 of 40 (70%)" },
      { label: "Level", value: "Level 2 (RQF), one unit" },
      { label: "Minimum age for the licence", value: "18" },
      { label: "Licence lasts", value: "Indefinitely (no renewal since 2015)" },
      { label: "Applies in", value: "England and Wales (Licensing Act 2003)" },
    ],
    basedOn: "the Licensing Act 2003, the GOV.UK personal licence guidance and awarding body specifications for the Level 2 APLH, checked October 2026",
    source: { name: "GOV.UK: Personal licence to sell alcohol", url: "https://www.gov.uk/personal-licence-to-sell-alcohol" },
  },
  ukfaw: {
    answer:
      "First Aid at Work (FAW) is the three-day workplace first aid course set out in HSE's guidance on the Health and Safety (First-Aid) Regulations 1981, usually certificated as a Level 3 Award in First Aid at Work. You are assessed on practical skills such as CPR, AED use and bandaging, and on theory through a written or multiple-choice paper set by the awarding body, with pass marks around 70%. The certificate lasts 3 years, and requalifying takes a 2-day course.",
    rows: [
      { label: "Course length", value: "3 days (EFAW is 1 day)" },
      { label: "Assessment", value: "Practical observation plus a theory paper" },
      { label: "Pass mark", value: "Set by each awarding body, about 70%" },
      { label: "Certificate valid", value: "3 years" },
      { label: "Requalification", value: "2-day course before expiry" },
      { label: "Refresher", value: "Annual, strongly recommended by HSE" },
      { label: "Guidelines", value: "Resuscitation Council UK, 2025" },
      { label: "Content set by", value: "HSE (L74, Appendices 5 and 6)" },
    ],
    basedOn: "HSE guidance L74 on the Health and Safety (First-Aid) Regulations 1981 and the Resuscitation Council UK 2025 guidelines, checked October 2026",
    source: { name: "HSE: First aid at work (L74)", url: "https://www.hse.gov.uk/pubns/books/l74.htm" },
  },
  ukcare: {
    answer:
      "The Care Certificate is the set of 16 standards that new health and social care support workers in England are expected to meet during induction, updated in March 2025 with a new standard on learning disability and autism. It is not a qualification and has no national exam or pass mark: your employer's assessor checks your knowledge and watches your practice, and guidance says it should be completed within 12 weeks of starting.",
    rows: [
      { label: "Standards", value: "16 (updated March 2025)" },
      { label: "Exam", value: "None; workplace assessment of knowledge and practice" },
      { label: "Pass mark", value: "None official (80% here is a readiness line)" },
      { label: "Time to complete", value: "Within 12 weeks of starting" },
      { label: "Who takes it", value: "New care workers, healthcare assistants and support workers" },
      { label: "Fee", value: "None; part of employer induction" },
      { label: "Next step", value: "Level 2 Adult Social Care Certificate (qualification)" },
      { label: "Developed by", value: "Skills for Care, Skills for Health and NHS England" },
    ],
    basedOn: "The Care Certificate standards and guidance published by Skills for Care",
    source: { name: "Skills for Care: Care Certificate", url: "https://www.skillsforcare.org.uk/Developing-your-workforce/Care-Certificate/Care-Certificate.aspx" },
  },
  uklitu: {
    answer:
      "The Life in the UK test is a 45-minute computer test of 24 multiple-choice questions about British values, history, culture, government and law. Most people applying for settlement (indefinite leave to remain) or British citizenship must pass it, and the pass mark is 18 correct answers, 75 percent. Every question comes from the official Home Office handbook, Life in the United Kingdom: A Guide for New Residents, and the test is taken only at approved test centres in the UK.",
    rows: [
      { label: "Questions", value: "24 multiple choice" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "18 of 24 (75%)" },
      { label: "Where", value: "Approved UK test centres, booked online" },
      { label: "Book ahead", value: "At least 3 days" },
      { label: "Needed for", value: "Settlement and British citizenship" },
      { label: "Study material", value: "A Guide for New Residents, 3rd edition" },
      { label: "Run by", value: "Home Office" },
    ],
    basedOn: "GOV.UK's Life in the UK test guidance and the official handbook, checked October 2026",
    source: { name: "GOV.UK: Life in the UK Test", url: "https://www.gov.uk/life-in-the-uk-test" },
  },
  cacit: {
    answer:
      "The Canadian citizenship test has 20 multiple-choice or true-or-false questions, and you have 45 minutes to answer them. You need 15 correct (75 percent) to pass. Every question comes from IRCC's study guide, Discover Canada: The Rights and Responsibilities of Citizenship. Applicants aged 18 to 54 take it, usually online, and get up to three chances to pass before a hearing with a citizenship official.",
    rows: [
      { label: "Questions", value: "20, multiple choice or true/false" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "15 of 20 (75%)" },
      { label: "Who takes it", value: "Applicants aged 18 to 54" },
      { label: "Attempts", value: "Up to 3, then a hearing" },
      { label: "Study guide", value: "Discover Canada (IRCC)" },
      { label: "Given by", value: "Immigration, Refugees and Citizenship Canada" },
    ],
    basedOn: "IRCC's citizenship test pages and the Discover Canada study guide, checked October 2026",
    source: { name: "IRCC: Study for the citizenship test", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test/study" },
  },
  aucit: {
    answer:
      "The Australian citizenship test is a computer-based test in English of 20 multiple-choice questions, taken in 45 minutes. All questions come from the testable section of the Home Affairs book Australian Citizenship: Our Common Bond, and five of them are about Australian values. To pass you need at least 75 percent (15 of 20) and you must answer all five values questions correctly.",
    rows: [
      { label: "Questions", value: "20 multiple choice" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "75% (15 of 20)" },
      { label: "Values questions", value: "5, and all 5 must be right" },
      { label: "Language", value: "English (text-to-speech available)" },
      { label: "Study book", value: "Our Common Bond, Parts 1 to 4" },
      { label: "Given by", value: "Department of Home Affairs" },
    ],
    basedOn: "Australian Citizenship: Our Common Bond and the Home Affairs citizenship test page, checked October 2026",
    source: { name: "Department of Home Affairs: Learn about the citizenship test", url: "https://immi.homeaffairs.gov.au/citizenship/test-and-interview/learn-about-citizenship-interview-and-test/learn-about-citizenship-test" },
  },
  aedhapharm: {
    answer:
      "The Gulf pharmacist licensing exam, often called the DHA or Prometric exam for pharmacists, is a computer-based multiple-choice test that each Gulf health authority sets before it licenses a pharmacist: DHA in Dubai, DOH in Abu Dhabi, MOHAP elsewhere in the UAE, SCFHS in Saudi Arabia (the SPLE), the DHP in Qatar, and the authorities in Oman, Kuwait and Bahrain. Each sets its own number of questions, time and pass mark. Saudi Arabia's SPLE has 200 questions in two 120-minute parts with a scaled pass score of 536, and Qatar's National Pharmacist Qualifying Examination has 150 questions with a 60 percent pass mark. DHA reports only pass or fail and allows three attempts.",
    rows: [
      { label: "Format", value: "Computer-based, multiple choice, one best answer" },
      { label: "Saudi Arabia (SPLE)", value: "200 questions, 2 x 120 min, 536 on 200-800" },
      { label: "Qatar (DHP)", value: "150 questions, 60% to pass" },
      { label: "Dubai (DHA)", value: "Pass or fail only, three attempts" },
      { label: "Other authorities", value: "Check your authority's current guide" },
      { label: "Content", value: "Biomedical, pharmaceutical, administrative and clinical sciences" },
      { label: "Set by", value: "Each Gulf health authority" },
    ],
    basedOn: "the SCFHS SPLE Examination Content Guideline (2025), Qatar DHP's pharmacist blueprint and qualifying examination page, and the DHA Manual for Professional Assessment (2025), checked November 2026",
    source: { name: "SCFHS: SPLE Examination Content Guideline", url: "https://scfhs.org.sa/sites/default/files/2025-09/SPLE%20Applicant%20Guide.docx_.pdf" },
  },
  gulfmd: {
    answer:
      "The SMLE (Saudi Medical Licensure Examination) is the computer-based licensing exam the Saudi Commission for Health Specialties sets for doctors: 200 one-best-answer questions in two 120-minute parts of 100, scored on a 200 to 800 scale with 560 to pass. Its 2026 blueprint gives 30 percent to medicine, 25 to obstetrics and gynecology, 25 to pediatrics and 20 to surgery, and lists patient safety, preventive medicine and ethics. The other Gulf health authorities (DHA in Dubai, DOH in Abu Dhabi, MOHAP, Qatar's DHP, and Oman, Kuwait and Bahrain) each set their own assessment for general practitioners, often through Prometric; DHA reports only pass or fail and allows three attempts.",
    rows: [
      { label: "Format", value: "Computer-based, multiple choice, one best answer" },
      { label: "Saudi Arabia (SMLE)", value: "200 questions, 2 x 120 min, 560 on 200-800" },
      { label: "Blueprint", value: "Medicine 30%, OB/GYN 25%, pediatrics 25%, surgery 20%" },
      { label: "SMLE attempts", value: "Up to four a year" },
      { label: "Dubai (DHA)", value: "Pass or fail only, three attempts" },
      { label: "Other authorities", value: "Check your authority's current guide" },
      { label: "Set by", value: "Each Gulf health authority" },
    ],
    basedOn: "the SCFHS Saudi Medical Licensure Examination (SMLE) Examination Content Guideline with the 2026 blueprint and the DHA Manual for Professional Assessment (2025), checked November 2026",
    source: { name: "SCFHS: SMLE Examination Content Guideline (2026 blueprint)", url: "https://scfhs.org.sa/sites/default/files/2026-05/Saudi%20Medical%20Licensure%20Examination%20%28SMLE%29%20Blueprint_2026_0.pdf" },
  },
  gulfrn: {
    answer:
      "The Gulf registered nurse licensing exam, often called the Prometric exam for nurses, is a computer-based multiple-choice test that each Gulf health authority sets for nurses who want to practise there: DHA in Dubai, DOH in Abu Dhabi, MOHAP elsewhere in the UAE, SCFHS in Saudi Arabia, the DHP in Qatar, and the authorities in Oman, Kuwait and Bahrain. Each sets its own number of questions, time and pass mark. Qatar's DHP lists 150 questions with a 50 percent pass mark, and Saudi Arabia's SNLE has 200 questions in two 120-minute parts with a scaled pass score of 500. The published blueprints weight adult nursing most, about 40 percent.",
    rows: [
      { label: "Format", value: "Computer-based, multiple choice, one best answer" },
      { label: "Qatar (DHP)", value: "150 questions, 50% to pass" },
      { label: "Saudi Arabia (SNLE)", value: "200 questions, 2 x 120 min, 500 on 200-800" },
      { label: "Other authorities", value: "Check your authority's current guide" },
      { label: "Content", value: "Fundamentals, adult, maternal-child, leadership" },
      { label: "Biggest area", value: "Adult nursing, about 40%" },
      { label: "Set by", value: "Each Gulf health authority" },
    ],
    basedOn: "Qatar DHP's qualifying examination page and blueprint and the SCFHS SNLE Applicant Guide (2024), checked October 2026",
    source: { name: "Qatar DHP: Qualifying Examination", url: "https://dhp.moph.gov.qa/en/Pages/QualifyingExamination.aspx" },
  },
  inrto: {
    answer:
      "The learner's licence (LL) test is a short computer-based multiple-choice test on road signs and traffic rules that you must pass to get a learner's licence in India. You apply through Sarathi Parivahan and, depending on the state, take it at the RTO or online from home after an Aadhaar check and a road safety tutorial. Each state sets the number of questions (Kerala, for example, asks 30), and the central rules set the pass mark at 60 percent. The learner's licence is valid for six months, and you can take the driving test after holding it for 30 days.",
    rows: [
      { label: "Format", value: "Computer-based multiple choice" },
      { label: "Questions", value: "Varies by state (Kerala 30)" },
      { label: "Pass mark", value: "60% (e.g. 18 of 30 in Kerala)" },
      { label: "Where", value: "At the RTO or online via Sarathi, by state" },
      { label: "Minimum age", value: "18 for a car; 16 for up to 50cc with consent" },
      { label: "LL validity", value: "6 months" },
      { label: "Driving test", value: "After holding the LL for 30 days" },
      { label: "Topics", value: "Road signs, rules of the road, safety, documents" },
    ],
    basedOn: "the Motor Vehicles Act 1988 as amended in 2019, the Central Motor Vehicles Rules and the Motor Vehicles (Driving) Regulations 2017, checked October 2026",
    source: { name: "Sarathi Parivahan (Ministry of Road Transport and Highways)", url: "https://sarathi.parivahan.gov.in/" },
  },
  snowpro: {
    answer:
      "The SnowPro Core Certification (exam COF-C03) is Snowflake's foundational certification for people with about six months of hands-on Snowflake experience. The exam has 100 multiple choice and multiple select questions in 115 minutes, scored from 0 to 1,000 with 750 to pass, and covers Snowflake architecture, account management and governance, loading and unloading, performance and transformation, and data collaboration.",
    rows: [
      { label: "Questions", value: "100, multiple choice and multiple select (unscored items may be included)" },
      { label: "Time", value: "115 minutes" },
      { label: "Passing score", value: "750 on a scale of 0 to 1,000" },
      { label: "Domains", value: "Features and architecture 31%, account management and governance 20%, loading, unloading and connectivity 18%, performance, querying and transformation 21%, data collaboration 10%" },
      { label: "Fee", value: "175 USD (140 USD in India)" },
      { label: "Languages", value: "English, Japanese, Korean, French, Spanish" },
      { label: "Delivery", value: "Online proctoring or onsite testing center" },
      { label: "Valid for", value: "2 years" },
      { label: "Given by", value: "Snowflake Inc." },
    ],
    basedOn: "Snowflake's SnowPro Core Certification (COF-C03) exam page and its Continuing Education page, checked November 2026",
    source: { name: "Snowflake: SnowPro Core Certification", url: "https://learn.snowflake.com/en/certifications/snowpro-core-c03/" },
  },
  awsaif: {
    answer:
      "AWS Certified AI Practitioner (AIF-C01) is Amazon Web Services' foundational exam for people who use AI and machine learning on AWS without building models themselves. It has 65 questions in 90 minutes: 50 count toward the score and 15 are unscored, unmarked questions AWS is testing. Questions are multiple choice (one correct answer of four) or multiple response (two or more correct of five or more), and there is no penalty for guessing. Results are a scaled score from 100 to 1,000 with 700 needed to pass, and the scoring is compensatory, so only the overall score must pass. The exam guide (version 1.2, published October 29, 2026) weights Fundamentals of AI and ML at 20 percent, Fundamentals of Generative AI at 24 percent, Applications of Foundation Models at 28 percent, Guidelines for Responsible AI at 14 percent and Security, Compliance, and Governance for AI Solutions at 14 percent. It costs 100 USD, is taken at a Pearson VUE test center or online, and the certification is valid for three years.",
    rows: [
      { label: "Questions", value: "65 (50 scored, 15 unscored)" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "700 on a scale of 100 to 1,000" },
      { label: "Question types", value: "Multiple choice and multiple response" },
      { label: "Domains", value: "AI and ML 20%, generative AI 24%, foundation model applications 28%, responsible AI 14%, security and governance 14%" },
      { label: "Fee", value: "100 USD" },
      { label: "Delivery", value: "Pearson VUE test center or online proctored" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "Amazon Web Services" },
    ],
    basedOn: "the AWS Certified AI Practitioner (AIF-C01) exam guide, version 1.2 (October 29, 2026), and the AWS certification page, checked November 2026",
    source: { name: "AWS: AIF-C01 exam guide", url: "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html" },
  },
  awsdva: {
    answer:
      "AWS Certified Developer - Associate is Amazon Web Services' exam for developers who build, test, deploy and debug applications on AWS. DVA-C03 replaces DVA-C02: registration opened on October 27, 2026, the last day for DVA-C02 is November 30, 2026, and DVA-C03 is the exam from December 1, 2026. It has 65 questions in 130 minutes: 50 count toward the score and 15 are unscored, unmarked questions AWS is testing. Questions are multiple choice (one correct answer of four) or multiple response (two or more correct of five or more), and there is no penalty for guessing. Results are a scaled score from 100 to 1,000 with 720 needed to pass, and the scoring is compensatory. The DVA-C03 exam guide weights Development with AWS Services at 30 percent, Security at 26 percent, Testing and Deployment at 22 percent and Troubleshooting and Optimization at 22 percent, and adds AI-assisted development and securing AI services. It costs 150 USD, is taken at a Pearson VUE test center or online, and the certification is valid for three years.",
    rows: [
      { label: "Questions", value: "65 (50 scored, 15 unscored)" },
      { label: "Time", value: "130 minutes" },
      { label: "Passing score", value: "720 on a scale of 100 to 1,000" },
      { label: "Question types", value: "Multiple choice and multiple response" },
      { label: "Domains", value: "Development 30%, security 26%, testing and deployment 22%, troubleshooting and optimization 22%" },
      { label: "Exam version", value: "DVA-C03 from December 1, 2026 (DVA-C02 until November 30, 2026)" },
      { label: "Fee", value: "150 USD" },
      { label: "Delivery", value: "Pearson VUE test center or online proctored" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "Amazon Web Services" },
    ],
    basedOn: "the AWS Certified Developer - Associate (DVA-C03) exam guide and the AWS certification page, checked November 2026",
    source: { name: "AWS: DVA-C03 exam guide", url: "https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html" },
  },
  awssaa: {
    answer:
      "The AWS Certified Solutions Architect - Associate exam (SAA-C03) has 65 questions in 130 minutes, 50 of them scored. It is scored 100 to 1000 and 720 passes. It covers Design Secure Architectures 30%, Design Resilient Architectures 26%, Design High-Performing Architectures 24%, and Design Cost-Optimized Architectures 20%, mostly as scenario questions.",
    rows: [
      { label: "Questions", value: "65 (50 scored)" },
      { label: "Time", value: "130 minutes" },
      { label: "Passing score", value: "720 on a 100 to 1000 scale" },
      { label: "Fee", value: "150 USD" },
      { label: "Given by", value: "AWS, at Pearson VUE or online" },
    ],
    basedOn: "the AWS SAA-C03 exam guide",
    source: { name: "AWS", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
  },
  az900: {
    answer:
      "The Microsoft Azure Fundamentals exam (AZ-900) gives you 45 minutes; Microsoft does not publish a fixed question count, but candidates usually see 40 to 60 questions. It is scored from 1 to 1000 with 700 to pass. Questions include multiple choice, multiple response, yes/no statement sets and matching. It covers Describe cloud concepts (25 to 30%), Describe Azure architecture and services (35 to 40%) and Describe Azure management and governance (30 to 35%), per the skills measured as of July 20, 2026.",
    rows: [
      { label: "Questions", value: "About 40 to 60 (Microsoft does not publish a fixed count)" },
      { label: "Time", value: "45 minutes" },
      { label: "Passing score", value: "700 on a 1 to 1000 scale" },
      { label: "Price", value: "Varies by country" },
      { label: "Given by", value: "Microsoft, through Pearson VUE (test center or online) or Certiport for students" },
      { label: "Retakes", value: "First retake after 24 hours; longer waits after that" },
    ],
    basedOn: "the Microsoft Learn AZ-900 study guide (skills measured as of July 20, 2026)",
    source: { name: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
  },
  ccnpencor: {
    answer:
      "Cisco 350-401 ENCOR (Implementing Cisco Enterprise Network Core Technologies) is the exam associated with both the CCNP Enterprise and CCIE Enterprise certifications. It is a 120-minute exam in English or Japanese; Cisco does not publish the question count or a passing score. Version 1.2 of the exam topics, in force since March 19, 2026, has six domains: Architecture 15%, Virtualization 10%, Infrastructure 30%, Network Assurance 10%, Security 20%, and Automation and Artificial Intelligence 15%. Version 1.2 dropped the wireless topics of v1.1.",
    rows: [
      { label: "Exam code", value: "350-401 ENCOR (topics v1.2)" },
      { label: "Questions", value: "Not published by Cisco" },
      { label: "Time", value: "120 minutes" },
      { label: "Passing score", value: "Not published by Cisco" },
      { label: "Languages", value: "English and Japanese" },
      { label: "Certifications", value: "CCNP Enterprise and CCIE Enterprise" },
      { label: "Given by", value: "Cisco" },
    ],
    basedOn: "the Cisco ENCOR 350-401 v1.2 exam topics and the Cisco 350-401 exam page, checked November 2026",
    source: { name: "Cisco: 350-401 ENCOR exam topics v1.2", url: "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-401-ENCORE-v1.2.pdf" },
  },
  ccna: {
    answer:
      "The Cisco CCNA (200-301) is a single 120-minute exam with no prerequisites. Cisco does not publish the question count or a passing score; candidates usually see about 100 to 120 questions, including multiple choice, drag-and-drop and simulations, answered in order with no going back. The v1.1 topics run through February 2, 2027: Network Fundamentals 20%, Network Access 20%, IP Connectivity 25%, IP Services 10%, Security Fundamentals 15%, Automation and Programmability 10%. Version 2.0 replaces it on February 3, 2027.",
    rows: [
      { label: "Questions", value: "About 100 to 120 (not published)" },
      { label: "Time", value: "120 minutes" },
      { label: "Passing score", value: "Not published by Cisco" },
      { label: "Exam code", value: "200-301 (topics v1.1; v2.0 from Feb 3, 2027)" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "Cisco, at Pearson VUE or online" },
    ],
    basedOn: "the Cisco CCNA 200-301 exam topics v1.1",
    source: { name: "Cisco", url: "https://learningnetwork.cisco.com/s/ccna-exam-topics" },
  },
  ukcabseru: {
    answer: "Transport for London's taxi driver SERU assessment covers safety, equality and regulatory understanding for black-cab drivers. Drivers answer 36 questions in approximately an hour and can refer to the Taxi Driver Handbook. The pass mark is 60%. London private hire drivers have a separate SERU assessment.",
    rows: [
      { label: "Questions", value: "36" },
      { label: "Time", value: "Approximately 1 hour" },
      { label: "Pass mark", value: "60%" },
      { label: "Reference", value: "Taxi Driver Handbook available during the assessment" },
      { label: "Practice", value: "Two full timed mocks and six topic drills" },
    ],
    basedOn: "Transport for London's Taxi Driver Handbook and TPH Notice 06/25",
    source: { name: "Transport for London", url: "https://content.tfl.gov.uk/tph-notice-06-25-taxi-driver-seru.pdf" },
  },
  uknmc: {
    answer:
      "The NMC computer-based test (CBT) is Part 1 of the Test of Competence that nurses educated outside the UK take to join the Nursing and Midwifery Council register; the practical OSCE is Part 2. It is one sitting of 115 questions in 3 hours at a Pearson VUE test centre: Part A, 15 numeracy questions with typed answers in 30 minutes, and Part B, 100 four-option clinical questions in 2 hours 30 minutes mapped to the seven platforms of the NMC Future Nurse standards. Each part is passed or failed on its own: Part A needs 13 of 15 (87%), and Part B pass marks are generally 60% to 70% depending on the field of nursing.",
    rows: [
      { label: "Questions", value: "115: 15 numeracy (Part A) and 100 clinical (Part B)" },
      { label: "Time", value: "3 hours: 30 minutes for Part A, 2 hours 30 minutes for Part B" },
      { label: "Pass mark", value: "Part A 13 of 15 (87%); Part B generally 60% to 70%" },
      { label: "Calculator", value: "On-screen calculator for numeracy" },
      { label: "Fee", value: "83 GBP (resit Part A 50 GBP, Part B 70 GBP)" },
      { label: "Attempts", value: "3 per application, at least 10 days apart" },
      { label: "Where", value: "Pearson VUE test centres in most countries" },
    ],
    basedOn: "the NMC Test of Competence 2021 nursing test specification and adult nursing blueprint, and the CBT candidate information booklet (April 2025)",
    source: { name: "Nursing and Midwifery Council", url: "https://www.nmc.org.uk/registration/joining-the-register/toc/toc-2021/cbt/" },
  },
  pmp: {
    answer:
      "The PMP exam has 180 questions in 240 minutes, of which 170 are scored and 10 are unscored pretest items. Since the July 2026 Examination Content Outline it opens with a case-study section and has two 10-minute breaks, and it covers People 33%, Process 41% and Business Environment 26%, with about 40% of items on predictive approaches and 60% on agile or hybrid ones. PMI does not publish a pass mark: results are pass or fail with a rating for each domain from Above Target to Needs Improvement.",
    rows: [
      { label: "Questions", value: "180 (170 scored)" },
      { label: "Time", value: "240 minutes, two 10-minute breaks" },
      { label: "Domains", value: "People 33%, Process 41%, Business Environment 26%" },
      { label: "Approaches", value: "About 40% predictive, 60% agile or hybrid" },
      { label: "Result", value: "Pass or fail, plus a rating per domain" },
      { label: "Retakes", value: "Up to 3 attempts in the 1-year eligibility period" },
      { label: "Given by", value: "PMI, at Pearson VUE test centers or online" },
    ],
    basedOn: "the PMI PMP Examination Content Outline (July 2026)",
    source: { name: "PMI", url: "https://www.pmi.org/certifications/project-management-pmp/new-exam" },
  },
  nscacpt: {
    answer:
      "The NSCA-Certified Personal Trainer (NSCA-CPT) exam is the NCCA-accredited personal trainer certification exam of the National Strength and Conditioning Association. It is a 3-hour computer test at Pearson VUE test centers with 155 multiple-choice questions, 140 scored and 15 non-scored, of which 25 to 35 use video or images, and you need a scaled score of 70 or higher to pass. Since July 1, 2025 it follows a new detailed content outline: program execution 36%, program planning 29%, client consultation and assessment 23%, and safety, emergency procedures and legal issues 12%. You must be 18 or older with a high school diploma or equivalent and hold current CPR/AED certification.",
    rows: [
      { label: "Questions", value: "155 multiple choice (140 scored, 15 non-scored)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "Scaled score of 70 or higher" },
      { label: "Largest domain", value: "Program execution, 36% (50 items)" },
      { label: "Before you sit", value: "Age 18+, high school diploma, current CPR/AED" },
      { label: "Delivery", value: "Pearson VUE test centers, year-round" },
      { label: "Run by", value: "National Strength and Conditioning Association (NSCA)" },
    ],
    basedOn: "NSCA's NSCA-CPT detailed content outline (effective July 1, 2025) and the NSCA Certification Handbook effective July 1, 2026, checked November 2026",
    source: { name: "NSCA: NSCA-CPT exam description", url: "https://www.nsca.com/certification/nsca-cpt/nsca-cpt-exam-description/" },
    tigertest: "200 original questions in four 50-question mock tests weighted like the July 2025 outline. Free to start. Real NSCA-CPT items have three options and some use video; these have four options and describe techniques in words.",
  },
  acecpt: {
    answer:
      "The ACE Certified Personal Trainer exam is the NCCA-accredited certification exam of the American Council on Exercise. It has 150 multiple-choice questions with 3 hours to finish, taken in person or online with a live proctor, and you need a scaled score of 500 or greater to pass. ACE's exam content outline has four domains: program design and implementation 31%, program modification and progression 27%, client onboarding and assessments 23%, and risk management, professional conduct and ethical business practices 19%.",
    rows: [
      { label: "Questions", value: "150 multiple choice" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "500 or greater (scaled)" },
      { label: "Largest domain", value: "Program design and implementation, 31%" },
      { label: "Before you schedule", value: "Age 18+, high school diploma, CPR/AED with live skills check" },
      { label: "Delivery", value: "In person or online, live proctored" },
      { label: "Run by", value: "American Council on Exercise (ACE)" },
    ],
    basedOn: "ACE's Personal Trainer exam content outline (2022 role delineation study) and ACE's certification and exam scheduling pages, checked November 2026",
    source: { name: "ACE: Personal Trainer Exam Content Outline", url: "https://www.acefitness.org/fitness-certifications/pdfs/CPT-Exam-Content-Outline.pdf" },
  },
  nasm: {
    answer:
      "The NASM Certified Personal Trainer (NASM-CPT) exam is a proctored, NCCA-accredited computer test of 120 multiple-choice questions in 2 hours. 100 questions are scored and 20 are unscored research items, and you need a scaled score of 70 to pass. To sit it you need a high school diploma or equivalent and current CPR and AED certification. The CPT7 blueprint weights six domains: basic and applied sciences and nutrition 15%, client relations and behavioral coaching 15%, assessment 16%, program design 20%, exercise technique and training instruction 24%, and professional development and responsibility 10%.",
    rows: [
      { label: "Questions", value: "120 (100 scored, 20 research)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "Scaled score of 70" },
      { label: "Prerequisites", value: "High school diploma or GED, current CPR and AED" },
      { label: "Largest domain", value: "Exercise technique and training instruction, 24%" },
      { label: "Recertification", value: "Every 2 years, 2.0 CEUs" },
      { label: "Run by", value: "National Academy of Sports Medicine (NASM)" },
    ],
    basedOn: "NASM's exam information and support pages and the CPT7 exam blueprint, checked October 2026",
    source: { name: "NASM: CPT exam information", url: "https://www.nasm.org/certified-personal-trainer/exam-information" },
  },
  rbt: {
    answer:
      "The RBT exam is the Behavior Analyst Certification Board's certification exam for Registered Behavior Technicians, the entry-level practitioners who deliver ABA services under supervision. It has 85 multiple-choice questions in 90 minutes, 75 scored and 10 unscored pilot items, taken at a Pearson VUE test center. Since January 1, 2026 it follows the RBT Test Content Outline (3rd edition): data collection and graphing, behavior assessment, behavior acquisition, behavior reduction, documentation and reporting, and ethics. The result is pass or fail against a passing score set by the modified Angoff method, not published as a percentage.",
    rows: [
      { label: "Questions", value: "85 multiple choice (75 scored, 10 pilot)" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "Pass/fail; passing score set by modified Angoff, no published percentage" },
      { label: "Content", value: "6 domains, 43 tasks (3rd ed. outline)" },
      { label: "Biggest domain", value: "Behavior Acquisition, 19 of 75" },
      { label: "Before the exam", value: "40-hour training and competency assessment" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Run by", value: "Behavior Analyst Certification Board (BACB)" },
    ],
    basedOn: "The BACB RBT Test Content Outline (3rd ed.), effective January 2026, checked October 2026",
    source: { name: "BACB: RBT Certification", url: "https://www.bacb.com/rbt/" },
  },
  cpc: {
    answer:
      "The CPC exam is AAPC's certification test for professional medical coders. It has 100 multiple-choice questions in one 4-hour sitting, and you need 70 percent overall, at least 70 correct, to pass. It is open code book: you bring the AMA CPT Professional Edition and ICD-10-CM and HCPCS Level II manuals, and the questions cover 17 areas, from terminology, anatomy and compliance to every CPT section, plus 10 medical record cases. You can take it at a testing center or at home with a live remote proctor.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "4 hours, one sitting" },
      { label: "Pass mark", value: "70% overall (70 of 100)" },
      { label: "Code books", value: "CPT, ICD-10-CM, HCPCS Level II (open book)" },
      { label: "Cases", value: "10 medical records, 1 question each" },
      { label: "Where", value: "Testing center or live remote proctor" },
      { label: "Run by", value: "AAPC" },
    ],
    basedOn: "AAPC's Taking the CPC Exam page, checked October 2026",
    source: { name: "AAPC: Taking the CPC Exam", url: "https://www.aapc.com/certifications/cpc/taking-the-cpc-exam" },
  },
  rhit: {
    answer:
      "The RHIT is AHIMA's Registered Health Information Technician exam, the credential for health information technicians who keep medical records complete and secure, release them lawfully, code and abstract data and support the revenue cycle. It has 150 multiple-choice questions, 130 scored and 20 unscored pretest items, in 3 hours 30 minutes at a Pearson VUE test center, and you can flag questions and go back. The passing score is a scaled 300. It covers six domains: data content and information governance (19 to 25 percent), access, disclosure, privacy and security, data analytics, revenue cycle management (19 to 25 percent), compliance and leadership. You qualify by completing an associate-level CAHIIM-accredited HIM program.",
    rows: [
      { label: "Questions", value: "150 multiple choice (130 scored, 20 pretest)" },
      { label: "Time", value: "3 hours 30 minutes" },
      { label: "Pass mark", value: "Scaled score of 300" },
      { label: "Navigation", value: "Move between questions and flag for review" },
      { label: "Biggest domains", value: "Data Content and Revenue Cycle, 19-25% each" },
      { label: "Eligibility", value: "Associate-level CAHIIM-accredited HIM program" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Run by", value: "AHIMA" },
    ],
    basedOn: "AHIMA's RHIT certification page and the RHIT Content Outline (effective 10/01/2022), checked November 2026",
    source: { name: "AHIMA: Registered Health Information Technician (RHIT)", url: "https://www.ahima.org/certification/rhit/" },
  },
  cca: {
    answer:
      "The CCA is AHIMA's Certified Coding Associate exam, the entry-level credential for medical coders in hospitals and physician practices. It has 105 multiple-choice questions, 90 scored and 15 unscored pretest items, in 2 hours at a Pearson VUE test center, and you cannot go back to an earlier question. The passing score is a scaled 300. It covers six domains: clinical classification systems (30 to 34 percent), reimbursement methodologies, health records and data content, compliance, information technologies, and confidentiality and privacy. You must bring the current ICD-10-CM, ICD-10-PCS and AMA CPT Professional code books.",
    rows: [
      { label: "Questions", value: "105 multiple choice (90 scored, 15 pretest)" },
      { label: "Time", value: "2 hours, no going back" },
      { label: "Pass mark", value: "Scaled score of 300" },
      { label: "Code books", value: "ICD-10-CM, ICD-10-PCS and CPT Professional (2026, required)" },
      { label: "Biggest domain", value: "Clinical Classification Systems, 30-34%" },
      { label: "Eligibility", value: "High school diploma; coding training recommended" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Run by", value: "AHIMA" },
    ],
    basedOn: "AHIMA's CCA certification page, the CCA Exam Content Outline (2024 rev) and the 2026 required code book list, checked November 2026",
    source: { name: "AHIMA: Certified Coding Associate (CCA)", url: "https://ahima.org/certification/cca/" },
  },
  masterelec: {
    answer:
      "The master electrician exam is a state or city licensing exam taken after several years as a licensed journeyman, and it leans harder on design than the journeyman exam: service and feeder load calculations, transformers, motors and special occupancies, all on the National Electrical Code. Many jurisdictions use the ICC National Master Electrician exam: 100 multiple-choice questions, open book, 5 hours, 75 percent to pass, based on the 2023 NEC. State exams given by PSI or Prometric set their own length, code edition and pass mark, often 70 percent.",
    rows: [
      { label: "Questions (ICC national exam)", value: "100 multiple choice" },
      { label: "Time (ICC)", value: "5 hours" },
      { label: "Passing score (ICC)", value: "75%" },
      { label: "Format", value: "Open book with the NEC" },
      { label: "Code edition (ICC)", value: "2023 NEC" },
      { label: "Largest area (ICC outline)", value: "Wiring methods and materials, 19%" },
      { label: "State exams", value: "Length, edition and pass mark vary by state" },
    ],
    basedOn: "ICC 2024 National Contractor/Trades Examination Information Bulletin (published October 12, 2026) and state PSI candidate bulletins, checked November 2026",
    source: { name: "ICC National Contractor/Trades Examination Information Bulletin", url: "https://www.iccsafe.org/wp-content/uploads/2024-National_Contractor_Bulletin.pdf" },
  },
  jelec: {
    answer:
      "The journeyman electrician exam is a state or city licensing exam on the National Electrical Code, electrical theory and calculations, taken after a set amount of supervised work, often about 8,000 hours or a completed apprenticeship. There is no single national version: many places use the ICC national journeyman exam of about 80 multiple-choice questions in 4 hours, open book with the NEC, and 70 percent is the most common passing score. Most exams now test the 2023 NEC, but each state sets its own edition, eligibility and pass mark.",
    rows: [
      { label: "Questions", value: "About 80 multiple choice (varies by state)" },
      { label: "Time", value: "About 4 hours" },
      { label: "Passing score", value: "Usually 70% (some states 75%)" },
      { label: "Format", value: "Open book with the NEC in most states" },
      { label: "Code edition", value: "The edition your state adopted, often 2023 NEC" },
      { label: "Given by", value: "State boards via ICC, PSI or Prometric" },
    ],
    basedOn: "NFPA 70, National Electrical Code 2023, and state journeyman exam bulletins, checked October 2026",
    source: { name: "NFPA 70: National Electrical Code", url: "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70" },
  },
  barber: {
    answer:
      "In states that use it, the NIC National Barber Theory Examination is 60 multiple-choice questions, 50 of them scored, in 90 minutes. Its content outline (candidate bulletin effective June 1, 2025) gives Scientific Concepts 35 percent (infection control, anatomy and physiology, product chemistry), Implements and Equipment 10 percent, Hair Care Services 40 percent and Facial Hair and Skin Care Services 15 percent. NIC reports a scaled score and each state board sets the pass mark, 75 in most NIC states. Some states write their own barber exam or use another testing company, and most also require a practical exam.",
    rows: [
      { label: "Questions", value: "60 (50 scored)" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "Scaled, set by each state (75 in most NIC states)" },
      { label: "Largest domain", value: "Hair Care Services, 40%" },
      { label: "Also required", value: "Practical exam in most states" },
      { label: "Run by", value: "NIC, through each state board" },
    ],
    basedOn: "the NIC National Barber Theory Examination candidate bulletin, effective June 1, 2025 (revised September 1, 2025), checked October 2026",
    source: { name: "NIC Barber Theory CIB", url: "https://prov-testing.github.io/nic_cib/barber_national_theory_english.html" },
  },
  ffi: {
    answer:
      "Firefighter I is the entry-level firefighter certification, defined by the job performance requirements in NFPA 1010 (2024), which replaced NFPA 1001. Candidates usually finish a fire academy course, then pass a written exam and a practical skills exam given by their state fire training agency or another accredited certifying body. The written test is multiple choice; many agencies use about 100 questions and a 70 percent pass mark, but each sets its own count, time limit and passing score.",
    rows: [
      { label: "Standard", value: "NFPA 1010 (2024), Firefighter I" },
      { label: "Format", value: "Written multiple choice plus a skills exam" },
      { label: "Questions", value: "Set by the agency, often about 100" },
      { label: "Pass mark", value: "Set by the agency, often 70%" },
      { label: "Given by", value: "State fire training agency or accredited body" },
      { label: "Usually taken", value: "At the end of a fire academy course" },
      { label: "Often paired with", value: "Hazmat awareness and operations" },
    ],
    basedOn: "NFPA 1010 (2024 edition) and state fire certification guidance, checked October 2026",
    source: { name: "NFPA 1010: Standard on Professional Qualifications for Firefighters", url: "https://www.nfpa.org/codes-and-standards/nfpa-1010-standard-development/1010" },
  },
  servingitright: {
    answer:
      "Serving It Right is British Columbia's mandatory responsible beverage service program, run online by Responsible Service BC for the Province, with the Liquor and Cannabis Regulation Branch as regulator. The Liquor Control and Licensing Act and Regulation bar anyone from selling, serving or supervising liquor service without it, and Responsible Service BC says licensees, managers, servers and retail liquor store workers need it. The course is free and self-paced, about 4 hours, in English only. The exam is 35 randomly generated multiple-choice questions, untimed, with 80% (28 correct) to pass and three attempts per purchase. The certificate expires five years after completion.",
    rows: [
      { label: "Run by", value: "Responsible Service BC (Province of BC)" },
      { label: "Who needs it", value: "Licensees, managers, servers, liquor store staff" },
      { label: "Questions", value: "35, multiple choice" },
      { label: "Pass mark", value: "80% (28 of 35)" },
      { label: "Time limit", value: "None" },
      { label: "Attempts", value: "Three per exam purchase" },
      { label: "Language", value: "English" },
      { label: "Certificate", value: "Expires five years after completion" },
    ],
    basedOn: "Responsible Service BC's Serving It Right FAQs and course page, and the Liquor Control and Licensing Regulation s. 184, checked November 2026",
    source: { name: "Responsible Service BC: Serving It Right FAQs", url: "https://www.responsibleservicebc.gov.bc.ca/serving-it-right-faqs" },
  },
  ausecurity: {
    answer:
      "In Australia each state and territory licenses its own security officers, and the national qualification that aligns with the unarmed guard and crowd controller licences is CPP20218 Certificate II in Security Operations (Release 3, current on training.gov.au). It has 14 core units: communication, legal and procedural requirements, WHS and emergencies, risk assessment, client service, defensive techniques, patrols, screening, access control, crowd control, intoxicated persons, removing persons from premises, escorts, and HLTAID011 first aid. A registered training organisation assesses each unit as competent or not yet competent; there is no single national exam and no published question count or pass mark. Licence classes, extra training, checks and fees vary by state.",
    rows: [
      { label: "Qualification", value: "CPP20218 Certificate II in Security Operations" },
      { label: "Units", value: "14 core units, no electives" },
      { label: "Leads to", value: "Unarmed guard and crowd controller licences" },
      { label: "Assessed by", value: "The registered training organisation (RTO)" },
      { label: "Pass mark", value: "None published; competent or not yet competent" },
      { label: "Licensing", value: "By each state and territory; rules vary" },
      { label: "Arrest powers", value: "The same as any citizen's" },
    ],
    basedOn: "CPP20218 Certificate II in Security Operations Release 3 and its unit assessment requirements on training.gov.au, the Crimes Act 1958 (Vic), the Criminal Code (Qld) and the Australian Government's crowded places guidelines, checked November 2026",
    source: { name: "training.gov.au: CPP20218 Certificate II in Security Operations", url: "https://training.gov.au/assets/CPP/CPP20218_R3.pdf" },
  },
  cagas3: {
    answer:
      "The Gas Technician 3 (G.3) is Ontario's entry-level gas technician certificate, issued by the Technical Standards and Safety Authority (TSSA) under Ontario Regulation 215/01. Candidates complete a TSSA-accredited program of curriculum modules 1 to 9 (a suggested 180 hours) or the challenge route, then write a multiple-choice TSSA certification exam with the permitted references (the Technical Standards and Safety Act, the fuels regulations and code adoption documents, CSA B149.1 and B149.2) and pass a practical evaluation. TSSA requires 75% on the exam, in each module and on the practical. A G.3 works under the general supervision of a G.1, G.2 or DA holder on listed tasks once they are signed off, and under direct supervision for anything else in that holder's scope.",
    rows: [
      { label: "Run by", value: "TSSA (Ontario)" },
      { label: "Certificate", value: "Gas Technician 3 (G.3), O. Reg. 215/01" },
      { label: "Training", value: "Curriculum modules 1 to 9, suggested 180 hours" },
      { label: "Pass mark", value: "75% on the exam, each module and the practical" },
      { label: "Format", value: "Multiple choice, open book with permitted references" },
      { label: "Question count", value: "Not published (TSSA exams run 50 to 165)" },
      { label: "Gas code", value: "CSA B149.1-25 with Ontario amendments, from June 1, 2026" },
      { label: "Failed three times", value: "An accredited program before another attempt" },
    ],
    basedOn: "TSSA's Gas Technician/Oil Burner Technician Policies and Procedures (March 2025), TSSA Certification Examination Preparation Guide (March 2026), O. Reg. 215/01 and the Gaseous Fuels CAD amendment FS-279-26, checked November 2026",
    source: { name: "TSSA Gas Technician/Oil Burner Technician Policies and Procedures", url: "https://tssa.org/sites/default/files/2025-04/Gas%20and%20Oil%20Policy%20and%20Procedure_G3-G2%20changes%20and%20H2%20Additions_April%202%202025.pdf" },
  },
  proserve: {
    answer:
      "ProServe is Alberta's responsible liquor service and sales program, run by Alberta Gaming, Liquor and Cannabis (AGLC). Anyone who sells or serves liquor, or provides security, at Class A, B, D, E, F or Duty-Free licensed premises must hold it, along with listed roles at public special events and liquor agency sampling staff. New hires must be certified within 30 days of starting. The online course ends with an exam that needs at least 80% to pass, with five attempts per registration; the certificate lasts five years from completion.",
    rows: [
      { label: "Run by", value: "AGLC (SMART Programs)" },
      { label: "Who needs it", value: "Staff who sell, serve or secure liquor" },
      { label: "Deadline", value: "Within 30 days of the start date" },
      { label: "Pass mark", value: "80% (AGLC)" },
      { label: "Attempts", value: "Five per registration" },
      { label: "Language", value: "English" },
      { label: "Certificate", value: "Expires five years after completion" },
      { label: "Question count", value: "AGLC sets; not published" },
    ],
    basedOn: "AGLC's ProServe Liquor Staff Training page and Liquor Licensee Handbook section 1.6, checked November 2026",
    source: { name: "AGLC ProServe Liquor Staff Training", url: "https://aglc.ca/training/proserve-liquor-staff-training" },
  },
  dispatcher: {
    answer:
      "A 911 dispatcher, or public safety telecommunicator, answers emergency and non-emergency calls and dispatches law enforcement, fire and EMS. The baseline training is APCO ANS 3.103.3-2025, Minimum Training Standards for Public Safety Telecommunicators, with chapters for call takers and law enforcement, fire and EMS telecommunicators. Many agencies use APCO's Public Safety Telecommunicator 1 course, whose final exam earns APCO certification; APCO does not publish its length or pass mark. Some states certify telecommunicators themselves, and requirements vary by state.",
    rows: [
      { label: "Training standard", value: "APCO ANS 3.103.3-2025" },
      { label: "Common course", value: "APCO PST1, 8th edition (40 CDEs)" },
      { label: "Certification", value: "PST1 final exam, or state certification where required" },
      { label: "Pass mark", value: "Not published by APCO; states set their own" },
      { label: "Answer standard", value: "NENA: 90% of 911 calls within 15 seconds" },
      { label: "Recertification (APCO)", value: "48 hours of CDE every two years" },
      { label: "Varies by state", value: "Required hours, exams and EMD certification" },
    ],
    basedOn: "APCO ANS 3.103.3-2025, APCO's PST1 8th edition course page and NENA-STA-020.2-2026, checked November 2026",
    source: { name: "APCO ANS 3.103.3-2025 Minimum Training Standards for Public Safety Telecommunicators", url: "https://www.apcointl.org/standards/3-103-3-2025-minimum-training-standards-for-public-safety-telecommunicators/" },
  },
  corrections: {
    answer:
      "There is no single national correctional officer exam. State, county, city and federal agencies each set their own hiring steps, and many start with a multiple-choice written test. New York State's test guide for the Entry-Level Correction Officer Series covers observing and recalling facts, applying written rules in a correctional setting, preparing written material and understanding written material, in 3 hours. New York City's Correction Officer exam is taken at a computer, tests reasoning, math, spatial and written skills, and needs at least 70% to pass. Passing usually leads to a background check, medical and psychological exams and an academy.",
    rows: [
      { label: "Format", value: "Multiple choice, set by each agency" },
      { label: "Sections", value: "Written rules, reading, writing, reasoning, math" },
      { label: "Passing score", value: "Set by the agency (70% in NYC)" },
      { label: "Given by", value: "State, county, city or federal agency" },
      { label: "Next steps", value: "Background, medical, academy" },
    ],
    basedOn: "the New York State correction officer test guide and NYC DCAS Notice of Examination 6303, checked November 2026",
    source: { name: "NYC DCAS: Correction Officer exam notice", url: "https://www.nyc.gov/assets/dcas/downloads/pdf/noes/20266303000.pdf" },
  },
  police: {
    answer:
      "There is no single national police exam. Most US agencies start hiring with a multiple-choice written test, from a testing company, a state board such as California POST (the PELLETB) or a civil service commission, that checks reading comprehension, writing and grammar, report writing, basic math and judgment. Each agency sets its own passing score, often 70 percent, and many rank candidates by score. Passing leads to a physical ability test, an oral board, a background investigation and psychological and medical exams.",
    rows: [
      { label: "Format", value: "Multiple choice, by agency" },
      { label: "Sections", value: "Reading, writing, math, judgment" },
      { label: "Passing score", value: "Set by the agency (often 70%)" },
      { label: "Given by", value: "Agency, civil service or state board" },
      { label: "Next steps", value: "Physical test, oral board, background" },
    ],
    basedOn: "common police entrance test formats and California POST's PELLETB guide, checked October 2026",
    source: { name: "California POST: PELLETB", url: "https://post.ca.gov/portals/0/post_docs/publications/Applicant_Preparation_Guide_for-the-POST_Entry-Level-Law-Enforcement-Test-Battery.pdf" },
  },
  sie: {
    answer:
      "The Securities Industry Essentials (SIE) exam is FINRA's entry-level securities exam: 75 scored multiple-choice questions, plus a few unscored pretest questions, in 1 hour and 45 minutes, with a passing score of 70. It covers capital markets, products and their risks, trading, customer accounts and prohibited activities, and the regulatory framework. Anyone 18 or older can take it without a sponsoring firm, a pass is valid for four years, and it is a corequisite for representative exams such as the Series 7.",
    rows: [
      { label: "Questions", value: "75 scored, plus unscored pretest items" },
      { label: "Time", value: "1 hour 45 minutes" },
      { label: "Passing score", value: "70" },
      { label: "Eligibility", value: "Age 18+, no firm sponsorship needed" },
      { label: "Result valid", value: "4 years" },
      { label: "Largest section", value: "Products and their risks, 44%" },
      { label: "Run by", value: "FINRA, delivered by Prometric" },
    ],
    basedOn: "FINRA's SIE exam page and content outline, checked October 2026",
    source: { name: "FINRA: Securities Industry Essentials Exam", url: "https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam" },
  },
  series7: {
    answer:
      "The Series 7 is FINRA's General Securities Representative exam: 125 scored multiple-choice questions, plus 5 unscored pretest questions, in 3 hours 45 minutes, with a passing score of 72. Together with the Securities Industry Essentials (SIE) exam, a corequisite, it qualifies a registered representative to sell most securities, including stocks, bonds, options, municipal securities and investment company products. Candidates must be sponsored by a FINRA member firm, and almost three quarters of the questions cover investment information, recommendations and records.",
    rows: [
      { label: "Questions", value: "125 scored, plus 5 unscored" },
      { label: "Time", value: "3 hours 45 minutes" },
      { label: "Passing score", value: "72" },
      { label: "Corequisite", value: "SIE exam" },
      { label: "Eligibility", value: "Sponsored by a FINRA member firm" },
      { label: "Largest function", value: "Information and recommendations, 73%" },
      { label: "Run by", value: "FINRA, delivered by Prometric" },
    ],
    basedOn: "FINRA's Series 7 exam page and content outline, checked October 2026",
    source: { name: "FINRA: Series 7 Exam", url: "https://www.finra.org/registration-exams-ce/qualification-exams/series7" },
  },
  pcoc: {
    answer:
      "The Pleasure Craft Operator Card (PCOC) is the most common proof of competency needed to operate a recreational boat with any motor in Canada, electric trolling motors included. You earn it by passing a test of 50 multiple-choice questions with a course provider accredited by Transport Canada, scoring at least 75 percent (38 of 50). The card is valid for life. Operators under 16 have horsepower limits and no one under 16 may operate a personal watercraft.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Pass mark", value: "75% (38 of 50)" },
      { label: "Time", value: "Up to 75 minutes online, set by the provider" },
      { label: "Who needs it", value: "Operators of any motorized pleasure craft" },
      { label: "Valid for", value: "Life, no renewal" },
      { label: "Youth limits", value: "Under 12: 10 hp; 12 to 15: 40 hp unless supervised; no PWC under 16" },
      { label: "Study material", value: "Transport Canada Safe Boating Guide (TP 511E)" },
      { label: "Run by", value: "Transport Canada-accredited course providers" },
    ],
    basedOn: "Transport Canada's proof of competency rules and the Small Vessel Regulations, checked October 2026",
    source: { name: "Transport Canada: Proof of competency for recreational boaters", url: "https://tc.canada.ca/en/marine-transportation/marine-safety/proof-competency-recreational-boaters" },
  },
  cask: {
    answer:
      "The Saskatchewan Class 7 knowledge test is the written test for a learner's licence, given by SGI through motor licence issuers and driver examination offices. It has two parts, Basic (driving situations and the rules of the road) and Sign (sign identification), both from the Saskatchewan Driver's Handbook; if you fail one part you rewrite only that part, you may write once a day, and passing results last one year. SGI does not publish the question count or pass mark. You must be 16, or 15 in high school driver education, and pass a vision test, then hold the Class 7 for at least nine months before the Class 5 road test.",
    rows: [
      { label: "Format", value: "Two parts: Basic (rules of the road) and Sign" },
      { label: "Passing score", value: "Not published by SGI (prep sites report 80% per part)" },
      { label: "Retakes", value: "Rewrite only the failed part, once per day" },
      { label: "Results valid", value: "One year" },
      { label: "Minimum age", value: "16, or 15 in high school driver education" },
      { label: "Also required", value: "Vision test, original ID, parental consent under 18" },
      { label: "Learner stage", value: "At least 9 months with a supervising driver" },
      { label: "Given by", value: "SGI, at motor licence issuers and driver exam offices" },
    ],
    basedOn: "the Saskatchewan Driver's Handbook, 2026-27 edition",
    source: { name: "SGI: Saskatchewan Driver's Handbook", url: "https://sgi.sk.ca/handbook" },
  },
  cans: {
    answer:
      "The Nova Scotia Class 7 knowledge test is the written test for a learner's licence. It has two parts, a rules of the road test and a road sign test, each with 20 multiple-choice questions, and you need at least 16 correct on each part (80 percent), with 30 minutes per part. You can take it online in English or French with a webcam, or in person at a Registry of Motor Vehicles office or Access Nova Scotia centre. You must be at least 16, with a parent's written consent at 16 or 17, and you also pass a vision test before the licence is issued.",
    rows: [
      { label: "Format", value: "Two parts: rules of the road and road signs" },
      { label: "Questions", value: "20 multiple choice per part" },
      { label: "Passing score", value: "16 of 20 on each part (80%)" },
      { label: "Time", value: "30 minutes per part" },
      { label: "Where", value: "Online (English or French, webcam) or at the RMV / Access Nova Scotia" },
      { label: "Minimum age", value: "16 (written parental consent at 16 or 17)" },
      { label: "Also required", value: "Vision test, ID, photo" },
      { label: "Retake", value: "Only the failed part; next day in person, no wait online" },
      { label: "Next step", value: "Road test after 12 months (9 with approved driver education)" },
    ],
    basedOn: "novascotia.ca learner's licence test and RMV pages and the Nova Scotia Driver's Handbook, checked October 2026",
    source: { name: "Nova Scotia: Take a driver knowledge test, Learner's Licence (class 7)", url: "https://www.novascotia.ca/take-driver-knowledge-test-learners-licence-class-7" },
  },
  ukseru: {
    answer:
      "SERU (Safety, Equality and Regulatory Understanding) is the computer-based assessment that people applying for or holding a London private hire (PHV) driver's licence take at a TfL assessment centre. It tests the PHV Driver's Handbook: licensing rules, carrying out bookings, staying safe, driver behaviour, driving and parking in London, equality and disability, safeguarding and ridesharing. Passing it also shows the English reading and writing a London PHV licence needs. TfL does not publish the question count; driver guides report about 36 to 37 multiple-choice and sentence-completion questions with a 60 percent pass mark.",
    rows: [
      { label: "Questions", value: "About 36 to 37 (reported)" },
      { label: "Format", value: "Multiple choice and sentence completion" },
      { label: "Time", value: "45 to 60 minutes (reported)" },
      { label: "Pass mark", value: "About 60% (reported)" },
      { label: "Where", value: "TfL assessment centre, on a computer" },
      { label: "Study material", value: "PHV Driver's Handbook, version 1.0" },
      { label: "Also counts for", value: "English reading and writing" },
      { label: "Needed for", value: "A London PHV driver's licence" },
    ],
    basedOn: "the PHV Driver's Handbook (version 1.0, September 2021) and TfL's SERU requirement page, checked October 2026",
    source: { name: "TfL: Safety, equality and regulatory understanding requirement", url: "https://tfl.gov.uk/info-for/taxis-and-private-hire/safety-equality-and-regulatory-understanding-requirement" },
  },
  nzroad: {
    answer:
      "The learner licence theory test is the first step to driving a car in New Zealand. It is 35 multi-choice questions on a computer about the Official New Zealand Road Code, and you need at least 32 right to pass; you get 30 minutes. You must be at least 16, pass an eyesight check and show proof of identity. With a learner licence you may drive only with a supervisor who has held a full licence for at least two years, with L plates on the front and back.",
    rows: [
      { label: "Questions", value: "35 multi-choice" },
      { label: "Pass mark", value: "32 of 35" },
      { label: "Time", value: "30 minutes" },
      { label: "Minimum age", value: "16" },
      { label: "Also required", value: "Eyesight check and proof of identity" },
      { label: "Retakes", value: "Fail twice in a day: wait 10 working days" },
      { label: "Study material", value: "Official New Zealand Road Code" },
      { label: "Run by", value: "NZTA Waka Kotahi, at licensing agents" },
    ],
    basedOn: "drive.govt.nz learner licence guidance and the Official New Zealand Road Code, checked October 2026",
    source: { name: "drive.govt.nz: Doing the learner licence test", url: "https://drive.govt.nz/learner-licence/doing-the-learner-licence-test" },
  },
  phlto: {
    answer:
      "The LTO written exam is the knowledge test you pass to get a Philippine driver's license. LTO's Theoretical Driving Course module (TDC-15-S-01-2, version 9-2021) gives it as 60 questions with 48 correct to pass; an older 2008 LTO memorandum set 40 questions with 30 to pass for the non-professional license. You can get a student permit at 16 after the 15-hour Theoretical Driving Course, a non-professional license at 17 and a professional license at 18. A license is valid for five years, or ten if you had no violations.",
    rows: [
      { label: "Questions", value: "60 (TDC module v9-2021)" },
      { label: "Pass mark", value: "48 of 60 (80%)" },
      { label: "Older standard", value: "30 of 40, non-professional (LTO memo, March 2008)" },
      { label: "Minimum age", value: "16 student permit, 17 non-professional, 18 professional" },
      { label: "Student permit", value: "Valid 1 year; drive only with a licensed driver" },
      { label: "Courses", value: "15-hour TDC, then the Practical Driving Course" },
      { label: "License validity", value: "5 years, or 10 with no violations (RA 10930)" },
      { label: "Run by", value: "Land Transportation Office (LTO)" },
    ],
    basedOn: "LTO TDC module TDC-15-S-01-2 v9-2021, LTO MC AHS-2008-949 and RA 10930, checked October 2026",
    source: { name: "LTO MC AHS-2008-949: Standards for written and practical examinations", url: "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/52964" },
  },
  zak53: {
    answer:
      "The K53 learner's licence test is the first step to driving a car in South Africa. It is a multiple-choice test of 64 questions drawn at random, written at a driving licence testing centre (DLTC), in three sections: rules of the road, road signs and markings, and vehicle controls. Study guides say the sections are 28, 28 and 8 questions and must each be passed separately. For a Code 2 (light motor vehicle) learner's licence you must be at least 17. The learner's licence is valid for 24 months, cannot be extended, and lets you drive only under the supervision of a licensed driver.",
    rows: [
      { label: "Questions", value: "64 multiple-choice, drawn at random" },
      { label: "Sections", value: "Rules, signs and markings, vehicle controls (28/28/8, guides say)" },
      { label: "Pass mark", value: "Each section separately: 22, 23 and 6 (guides say)" },
      { label: "Minimum age", value: "17 for Code 2 (cars)" },
      { label: "Valid for", value: "24 months, cannot be extended" },
      { label: "Driving on it", value: "Only supervised by a licensed driver" },
      { label: "Run by", value: "Driving licence testing centres (DLTCs)" },
    ],
    basedOn: "gov.za learner's licence service page, the National Road Traffic Act and Regulations, and RTMC (May 2026), checked October 2026; section counts and marks from study guides",
    source: { name: "gov.za: Apply for a learner's licence", url: "https://www.gov.za/services/driving-licence/apply-learners-licence" },
  },
  zak53c3: {
    answer:
      "The Code 3 learner's licence is South Africa's learner's licence for heavy motor vehicles over 3,500 kg GVM, the step before a C1 (3,500 to 16,000 kg) or C (over 16,000 kg) driving licence and the articulated EC1 and EC codes. You must be at least 18. It is the same K53 learner's test as for a car, written at a driving licence testing centre (DLTC) in three sections: rules of the road, road signs and markings, and vehicle controls, the controls section being for a heavy vehicle. Study guides say the test is 64 questions (28, 28 and 8) with each section passed separately. The learner's licence is valid for 24 months, cannot be extended, and lets you drive only under the supervision of a driver licensed for that vehicle. To drive a goods vehicle over 3,500 kg GVM for work you also need a professional driving permit (PrDP).",
    rows: [
      { label: "Covers", value: "Heavy vehicles over 3,500 kg GVM (C1, C, EC1, EC)" },
      { label: "Minimum age", value: "18" },
      { label: "Sections", value: "Rules, signs and markings, vehicle controls (28/28/8, guides say)" },
      { label: "Pass mark", value: "Each section separately (guides say 22, 23 and 6)" },
      { label: "Valid for", value: "24 months, cannot be extended" },
      { label: "Driving on it", value: "Only supervised by a driver licensed for the vehicle" },
      { label: "Run by", value: "Driving licence testing centres (DLTCs)" },
    ],
    basedOn: "gov.za learner's licence service page and the National Road Traffic Act and Regulations, checked November 2026; section counts and marks from study guides",
    source: { name: "gov.za: Apply for a learner's licence", url: "https://www.gov.za/services/driving-licence/apply-learners-licence" },
  },
  sgbtt: {
    answer:
      "The Basic Theory Test (BTT) is the first theory test for a driving licence in Singapore. It tests traffic rules, traffic regulations, traffic signs and signals and general road safety, from Part B of the Traffic Police handbook Basic Theory of Driving. You take it, with an eyesight test, at one of the three driving centres. Guides say it is 50 multiple-choice questions in 50 minutes with 45 needed to pass; the Traffic Police do not publish the format. Passing lets you apply for a Provisional Driving Licence, valid for 2 years, to learn with a licensed instructor; car learners then take the Final Theory Test.",
    rows: [
      { label: "Questions", value: "50 multiple-choice (as guides say)" },
      { label: "Pass mark", value: "45 of 50 (as guides say)" },
      { label: "Time", value: "50 minutes (as guides say)" },
      { label: "Minimum age", value: "18 for a driving licence" },
      { label: "Also required", value: "Eyesight test when you register" },
      { label: "Next step", value: "Provisional Driving Licence, valid 2 years" },
      { label: "Study material", value: "Basic Theory of Driving, Part B (2 Jan 2026)" },
      { label: "Run by", value: "Traffic Police, at BBDC, CDC and SSDC" },
    ],
    basedOn: "Traffic Police Basic Theory of Driving handbook (last updated 2.1.2026) and the Provisional Driving Licence page, checked October 2026",
    source: { name: "Singapore Police Force: Provisional Driving Licence", url: "https://www.police.gov.sg/Knowledge-Hub/Traffic/Traffic-Matters/Provisional-Driving-Licence" },
  },
  aerta: {
    answer:
      "The RTA knowledge (theory) test is an early step to a Dubai driving licence. It has 40 questions and you need at least 30 correct to pass. Before you can take it you need a valid learning permit and your Emirates ID, and you must finish the theory lectures at your driving institute: 8 hours for a light vehicle. Driving schools say the test also includes a video hazard section. The rules you are tested on are federal, so they are the same across the UAE; check the current minimum age with your emirate's licensing authority.",
    rows: [
      { label: "Questions", value: "40" },
      { label: "Pass mark", value: "30 of 40 (75%)" },
      { label: "Before the test", value: "Valid learning permit and theory lectures" },
      { label: "Theory lectures", value: "8 hours (light vehicle)" },
      { label: "Bring", value: "Emirates ID; arrive 30 minutes early" },
      { label: "Rules", value: "Federal Decree-Law No. 14 of 2024" },
      { label: "Run by", value: "RTA, through approved driving institutes" },
    ],
    basedOn: "RTA Knowledge Test service page and UAE government road safety guidance, checked October 2026",
    source: { name: "RTA: Knowledge Test", url: "https://www.rta.ae/wps/portal/rta/ae/home/rta-services/service-details?serviceId=510" },
  },
  samuroor: {
    answer:
      "The Saudi driving theory test is taken through a licensed driving school. Under the driving school regulation published in the Umm Al-Qura gazette, a trainee first completes the school's set theory and practical training hours, then takes a practical driving test and a theory test on the Traffic Law and its Implementing Regulations, road traffic rules, road signs and signals, and public safety rules. The test is run by the traffic authority or a body the General Department of Traffic authorises. The question count, time limit and pass mark were not on any official page we could load, so Tigertest's mock tests use 50 questions and an 80% target. Check the minimum age, fees and booking with your driving school or the General Department of Traffic.",
    rows: [
      { label: "Where", value: "A licensed driving school" },
      { label: "Before the test", value: "The school's theory and practical hours" },
      { label: "Tests", value: "Theory test and practical driving test" },
      { label: "Theory covers", value: "Traffic Law, road rules, signs, signals, safety" },
      { label: "Run by", value: "Traffic authority or a body it authorises" },
      { label: "Pass mark", value: "Not published online; Tigertest aims for 80%" },
      { label: "Rules", value: "Traffic Law (Royal Decree M/85, as amended)" },
    ],
    basedOn: "Driving school regulation in the Umm Al-Qura gazette (15 October 2021), the Traffic Law and SHC 602, checked November 2026",
    source: { name: "Umm Al-Qura: driving school regulation", url: "https://www.uqn.gov.sa/details?p=18426" },
  },
  ngfrsc: {
    answer:
      "To get a fresh driver's licence in Nigeria you must be at least 18, train at an FRSC-certified driving school and hold a learner's permit. Since 1 June 2021 the school's training ends with a computer-based theory test (CBT) on the Highway Code: FRSC's July 2021 announcement gives 35 multiple-choice questions in 30 minutes, with 60% needed to pass and a retake after 7 days. You also need a visual acuity and medical fitness certificate, a practical driving test and biometric capture at a Driver's Licence Centre. A learner may drive only with a licensed driver or instructor beside them.",
    rows: [
      { label: "Questions", value: "35 multiple-choice (FRSC, 2021)" },
      { label: "Pass mark", value: "60% (FRSC, 2021)" },
      { label: "Time", value: "30 minutes" },
      { label: "Retake", value: "After 7 days" },
      { label: "Minimum age", value: "18 (26 for a commercial licence)" },
      { label: "Training", value: "26 sessions at an FRSC-certified driving school" },
      { label: "Also required", value: "Learner's permit, medical and eyesight certificate, practical test" },
      { label: "Study material", value: "FRSC Highway Code, National Road Traffic Regulations 2012" },
      { label: "Run by", value: "Federal Road Safety Corps (FRSC)" },
    ],
    basedOn: "FRSC's CBT announcement of 8 July 2021 and the National Road Traffic Regulations 2012, checked October 2026. Tigertest's 50-question tests and 75% target are its own, not FRSC figures",
    source: { name: "FRSC: Computer Based Test for licence applicants", url: "https://frsc.gov.ng/creating-a-safer-road-use-culture-and-enhancing-the-integrity-of-the-national-drivers-license-frsc-commences-computer-based-test-for-applicants/" },
  },
  kentsa: {
    answer:
      "To get a driving licence in Kenya you train at a registered driving school and then pass the NTSA driving test, which by law covers the rules of the road, road signs and signals, the Highway Code and your fitness to drive. NTSA does not publish a current question count or pass mark for the theory part; its 2019 guidelines for written tests set at least 50 multiple-choice questions and 80% to pass. You must be at least 18 for a car licence and able to read a number plate at 25 metres. While learning you drive on a provisional licence, with L plates on the front and rear and a qualified driver licensed for that class beside you.",
    rows: [
      { label: "Questions", value: "Not published by NTSA (2019 guidelines: at least 50)" },
      { label: "Pass mark", value: "Not published by NTSA (2019 guidelines: 80%)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 80% target" },
      { label: "Minimum age (car)", value: "18 (motorcycles 16)" },
      { label: "Eyesight", value: "Read a number plate at 25 metres" },
      { label: "Learners", value: "Provisional licence, L plates front and rear" },
      { label: "Study material", value: "Kenya Highway Code and the Traffic Act" },
      { label: "Run by", value: "National Transport and Safety Authority (NTSA)" },
    ],
    basedOn: "Traffic Act (Cap. 403) sections 30 to 33 and 39, the 2026 drink-driving rules and NTSA's 2019 written-test guidelines as reported by Business Daily, checked October 2026",
    source: { name: "Traffic Act (Cap. 403) on Kenya Law", url: "https://new.kenyalaw.org/akn/ke/act/1953/39/eng@2022-12-31" },
  },
  mykpp: {
    answer:
      "KPP01 is the computer theory test (Ujian Undang-Undang Bahagian 1) you pass before you get a Learner's Driving Licence in Malaysia. JPJ's KPP FAQ lists the car test as 50 multiple-choice questions in 45 minutes, with 42 correct needed to pass; since 29 August 2025 candidates on the combined motorcycle and car module sit 70 questions in 1 hour 15 minutes and need 56. You take a KPP01 class at a JPJ-registered driving institute first, and you must be at least 17 for a car licence. After passing you get an LDL, which lets you drive only under an institute instructor or a JPJ examiner.",
    rows: [
      { label: "Questions", value: "50 (car KPP01); 70 for KPP Gabungan" },
      { label: "Pass mark", value: "42 of 50; 56 of 70 for KPP Gabungan" },
      { label: "Time", value: "45 minutes; 1 h 15 min for KPP Gabungan" },
      { label: "Minimum age", value: "17 (class D car)" },
      { label: "Before the test", value: "KPP01 class at a JPJ-registered driving institute" },
      { label: "After passing", value: "Learner's Driving Licence (LDL), then circuit and road training" },
      { label: "Run by", value: "JPJ (Jabatan Pengangkutan Jalan)" },
    ],
    basedOn: "JPJ KPP Gabungan FAQ and MyGOV driving licence guidance, checked October 2026",
    source: { name: "MyGOV: Memohon lesen memandu", url: "https://www.malaysia.gov.my/my/categories/pengangkutan/lesen-memandu/memohon-lesen-memandu" },
  },
  hkdrive: {
    answer:
      "The Part A written test is the theory step to a private car driving licence in Hong Kong. It is 20 multiple-choice questions, each with three options, on a computer at the Transport Department's written test centre in Cheung Sha Wan, and you need at least 16 right to pass; you get 20 minutes. The questions are mainly based on the Road Users' Code and recent changes to traffic law. You must be at least 18 to drive a private car, and a learner may drive only with a licensed driving instructor, with L-plates front and rear, and never on an expressway.",
    rows: [
      { label: "Questions", value: "20 multiple-choice, 3 options each" },
      { label: "Pass mark", value: "16 of 20" },
      { label: "Time", value: "20 minutes" },
      { label: "Where", value: "TD written test centre, Cheung Sha Wan Government Offices" },
      { label: "Minimum age", value: "18 (private car)" },
      { label: "Study material", value: "Road Users' Code (Transport Department)" },
      { label: "After passing", value: "Probationary licence for at least 12 months" },
      { label: "Run by", value: "Transport Department, Hong Kong" },
    ],
    basedOn: "td.gov.hk Part A written test page and the Road Users' Code, checked October 2026",
    source: { name: "Transport Department: Part A Test (Written Test)", url: "https://www.td.gov.hk/en/public_services/licences_and_permits/driving_test/wt/index.html" },
  },
  iedtt: {
    answer:
      "The Driver Theory Test is the computer test you must pass in Ireland before you can apply for your first learner permit. The car test is 40 multiple-choice questions in 45 minutes, and you need 35 correct to pass. It is run for the Road Safety Authority (RSA) at test centres around the country, the questions are based on the Rules of the Road, and your pass certificate is valid for two years.",
    rows: [
      { label: "Questions", value: "40 multiple choice" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "35 of 40 (87.5%)" },
      { label: "Where", value: "On computer at a test centre, booked at theorytest.ie" },
      { label: "Needed for", value: "Your first learner permit" },
      { label: "Certificate valid", value: "2 years" },
      { label: "Study material", value: "RSA Rules of the Road" },
      { label: "Run by", value: "Road Safety Authority (RSA)" },
    ],
    basedOn: "theorytest.ie FAQs and the RSA Rules of the Road, checked October 2026",
    source: { name: "Official RSA Driver Theory Test", url: "https://www.theorytest.ie/" },
  },
  faacax: {
    answer:
      "The FAA Commercial Pilot Airplane (CAX) knowledge test has 100 multiple-choice questions with three answer choices each, a 2.5-hour time limit and a passing score of 70 percent. You must be at least 16 to take it (18 for the commercial certificate) and have an instructor or home-study endorsement. Questions come from the Commercial Pilot for Airplane Category ACS (FAA-S-ACS-7B) and many use a figure supplement of charts and performance tables. A pass is valid for 24 calendar months.",
    rows: [
      { label: "Questions", value: "100, three choices each" },
      { label: "Time", value: "2.5 hours" },
      { label: "Passing score", value: "70%" },
      { label: "Minimum age", value: "16 for the test, 18 for the certificate" },
      { label: "Result valid", value: "24 calendar months" },
      { label: "Given by", value: "FAA, at authorized testing centers" },
    ],
    basedOn: "the FAA Commercial Pilot for Airplane Category ACS (FAA-S-ACS-7B) and the FAA ACS knowledge test table",
    source: { name: "FAA", url: "https://www.faa.gov/training_testing/testing/acs" },
  },
  faapvt: {
    answer:
      "The FAA Private Pilot Airplane (PAR) knowledge test has 60 multiple-choice questions with three answer choices each, a 2-hour time limit and a passing score of 70 percent. You must be at least 15 and have an instructor or home-study endorsement to take it at an FAA testing center. Questions come from the Private Pilot Airplane ACS and many use a figure supplement of charts and performance tables. A pass is valid for 24 calendar months.",
    rows: [
      { label: "Questions", value: "60, three choices each" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "70%" },
      { label: "Minimum age", value: "15" },
      { label: "Result valid", value: "24 calendar months" },
      { label: "Given by", value: "FAA, at authorized testing centers" },
    ],
    basedOn: "the FAA Private Pilot for Airplane Category ACS (FAA-S-ACS-6C) and the FAA ACS knowledge test table",
    source: { name: "FAA", url: "https://www.faa.gov/training_testing/testing/acs" },
  },
  faaifr: {
    answer:
      "The FAA Instrument Rating Airplane (IRA) knowledge test has 60 multiple-choice questions with three answer choices each, a 2-hour time limit and a passing score of 70 percent. You must be at least 15 and have an instructor or home-study endorsement to take it at an FAA testing center. Questions come from the Instrument Rating Airplane ACS (FAA-S-ACS-8C) and many use a testing supplement of en route charts and approach plates. A pass is valid for 24 calendar months.",
    rows: [
      { label: "Questions", value: "60, three choices each" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "70%" },
      { label: "Minimum age", value: "15" },
      { label: "Result valid", value: "24 calendar months" },
      { label: "Given by", value: "FAA, at authorized testing centers" },
    ],
    basedOn: "the FAA Instrument Rating Airplane ACS (FAA-S-ACS-8C) and the FAA ACS knowledge test table",
    source: { name: "FAA", url: "https://www.faa.gov/training_testing/testing/acs" },
  },
  shsat: {
    answer:
      "The SHSAT (Specialized High Schools Admissions Test) is the NYC Public Schools test that decides admission to eight of New York City's nine Specialized High Schools, including Stuyvesant, Bronx Science and Brooklyn Tech (LaGuardia uses an audition). NYC residents in 8th grade, or in 9th grade for the first time, can take it in the fall before the school year they want to enter. From fall 2026 it is a computer-adaptive test on DOE computers: 50 English Language Arts questions (Revising/Editing and Reading Comprehension) and 50 Math questions in 180 minutes, with the student choosing which subject to start with and how to split the time. Each subject includes 10 unscored field-test items. There is no calculator and no formula sheet. Scaled scores in the two subjects are added into a composite that ranks students for offers; there is no pass mark.",
    rows: [
      { label: "Who takes it", value: "NYC residents in grade 8, or in grade 9 for the first time" },
      { label: "Questions", value: "50 ELA and 50 Math, including 10 unscored field-test items in each" },
      { label: "Time", value: "180 minutes in all, split between the subjects as the student chooses" },
      { label: "Format", value: "Computer adaptive from fall 2026; multiple choice, fill-in-the-blank and technology-enhanced items" },
      { label: "ELA", value: "Revising/Editing Parts A and B, Reading Comprehension" },
      { label: "Math", value: "NYS standards through Grade 7 on Grade 8 forms; no calculator, no formulas given" },
      { label: "Score", value: "Two scaled subtest scores added into a composite used to rank students" },
      { label: "Pass mark", value: "None: the composite ranks students for offers" },
    ],
    basedOn: "NYC Public Schools' NYC Guide to the SHSAT for 2027 Admissions and its SHSAT test page",
    source: { name: "NYC Public Schools: Specialized High Schools Admissions Test", url: "https://www.schools.nyc.gov/learning/testing/specialized-high-school-admissions-test/" },
    tigertest:
      "Tigertest has two full SHSAT practice tests of 50 ELA and 50 Math questions in 3 hours, with Revising/Editing Parts A and B, informational and literary reading passages and math without a calculator, scored as percent correct, plus eight drills, two of which teach the basics first. All of it is free with no account required. It is a fixed practice test, not adaptive, so it gives no scaled score.",
  },
  mapgrowth: {
    answer:
      "MAP Growth is NWEA's computer adaptive test that many US schools give in the fall, winter and spring (and sometimes summer) to measure what a student knows and how much they grow. Students in grades 2 to 5 take Math 2-5, Reading 2-5 and Language Usage 2+. Each test is untimed, usually takes about 45 to 60 minutes, and has at most 43 questions, a few of them unscored field-test items. Questions get harder or easier as the student answers, and the result is a RIT score, compared with national norms updated in 2025. Math covers Operations and Algebraic Thinking, Number and Operations, Measurement and Data, and Geometry; Reading covers Literary Text, Informational Text and Vocabulary; Language Usage covers writing, grammar and usage, and mechanics.",
    rows: [
      { label: "Who takes it", value: "Students in grades K to 12; the 2-5 tests are for grades 2 to 5" },
      { label: "Subjects", value: "Math, Reading, Language Usage (and Science in some schools)" },
      { label: "Questions", value: "Up to 43 per subject, including up to 3 or 4 unscored field-test items" },
      { label: "Time", value: "Untimed, usually about 45 to 60 minutes per subject" },
      { label: "Format", value: "Computer adaptive; multiple choice, multiselect, hot text and other item types" },
      { label: "Score", value: "RIT score per subject, with national percentiles from the 2025 norms" },
      { label: "How often", value: "Up to four times a year: fall, winter, spring and optional summer" },
      { label: "Pass mark", value: "None: MAP Growth measures achievement and growth" },
    ],
    basedOn: "NWEA's MAP Growth Technical Report for 2024-2025 (April 2026) and MAP Growth Instructional Areas (CCSS, April 2025)",
    source: { name: "NWEA: MAP Growth Technical Report 2025", url: "https://www.nwea.org/uploads/MAP-Growth-Technical-Report-2025.pdf" },
    tigertest:
      "Tigertest has two full practice tests in Math, Reading and Language Usage at NWEA's own blueprint, untimed like the real test, with a percent score per subject, and ten drills, one per instructional area, most of which teach the basics first. All of it is free with no account required. It is a fixed practice test, not adaptive, so it gives no RIT score.",
  },
  isee: {
    answer:
      "The ISEE (Independent School Entrance Exam) is the admission test many US and international independent schools use, run by E3n, the nonprofit formed by the merger of ERB and EMA. The Middle Level is for students applying to grades 7 and 8. It has four scored multiple-choice sections, Verbal Reasoning (40 questions, 20 minutes: synonyms and sentence completions), Quantitative Reasoning (37 questions, 35 minutes: word problems and quantitative comparisons), Reading Comprehension (36 questions, 35 minutes: six passages) and Mathematics Achievement (47 questions, 40 minutes), plus a 30-minute essay that is not scored but is sent to the schools. The whole test takes 2 hours 40 minutes with two 10-minute breaks, online or on paper. No calculator is allowed, wrong answers are not deducted, and scores are reported as scaled scores, percentile ranks and stanines compared only with students applying to the same grade.",
    rows: [
      { label: "Who takes it", value: "Students applying to grades 7 and 8 (Lower Level for grades 5 and 6, Upper Level for grades 9 to 12)" },
      { label: "Sections", value: "Verbal Reasoning, Quantitative Reasoning, Reading Comprehension, Mathematics Achievement, plus an unscored essay" },
      { label: "Questions", value: "160 multiple-choice questions (40, 37, 36 and 47) and 1 essay prompt" },
      { label: "Time", value: "2 hours 40 minutes plus two 10-minute breaks" },
      { label: "Format", value: "Online or on paper where available, with the same number of questions and timing; no calculator" },
      { label: "Score", value: "Scaled scores, percentile ranks and stanines against same-grade applicants; no penalty for wrong answers" },
      { label: "How often", value: "Once per testing season: fall, winter and spring/summer" },
      { label: "Pass mark", value: "None: each school decides how to use the scores" },
    ],
    basedOn: "E3n's ISEE Quick Facts Guide 2026-2027 and ERB's What to Expect on the ISEE, Middle Level",
    source: { name: "E3n: ISEE Quick Facts Guide 2026-2027", url: "https://cdn.erblearn.org/www/20260801_E3n_ISEE_QuickFacts_DIGITAL.pdf" },
    tigertest:
      "Tigertest has two timed ISEE Middle Level practice tests covering all four scored sections at about half length and the real pace, with a percent score per section, and eight drills on synonyms, sentence completion, word problems, quantitative comparisons, reading and math, two of which teach the basics first. All of it is free with no account required. It does not include the essay and does not give a stanine.",
  },
  ssat: {
    answer:
      "The SSAT (Secondary School Admission Test) is the admission test many US and international independent schools ask for, run by E3n (admission.org). The Middle Level is for students in grades 5 to 7 applying for grades 6 to 8; the Upper Level, with the same format, is for grades 8 to 11. The Middle Level has an unscored 25-minute writing sample, then five multiple-choice sections: Quantitative (25 questions, 30 minutes), Reading (40 questions, 40 minutes), Verbal (60 questions: 30 synonyms and 30 analogies, 30 minutes), a second Quantitative section (25 questions, 30 minutes) and an unscored 15-minute experimental section, with two 10-minute breaks, 3 hours 10 minutes in all. Each question has five answer choices, calculators are not allowed, and a right answer earns 1 point, a wrong answer loses a quarter point and a blank earns nothing.",
    rows: [
      { label: "Who takes it", value: "Middle Level: students in grades 5 to 7 applying for grades 6 to 8" },
      { label: "Scored sections", value: "Quantitative (2 x 25), Reading (40), Verbal (30 synonyms, 30 analogies)" },
      { label: "Unscored parts", value: "25-minute writing sample and a 15-minute experimental section" },
      { label: "Time", value: "3 hours 10 minutes, with two 10-minute breaks" },
      { label: "Answer choices", value: "Five per question; no calculator" },
      { label: "Scoring", value: "1 point right, minus 1/4 point wrong, 0 for a blank; scaled scores and percentiles" },
      { label: "Pass mark", value: "None: each school reads the scores in its own way" },
    ],
    basedOn: "E3n's \"What's on the Middle Level SSAT?\" and Score Reports pages and the SSAT Candidate Handbook for testing year 2026-2027",
    source: { name: "E3n: What's on the Middle Level SSAT?", url: "https://www.admission.org/help/whats-on-the-middle-level-ssat" },
    tigertest:
      "Tigertest has two timed Middle Level practice tests with the four scored sections in the real order, each about half the real length at the real pace, five choices per question, and seven drills, three of which teach the basics first. All of it is free with no account required. Scores are percent correct, not SSAT scaled scores, and the writing sample and experimental section are not included.",
  },
  cogat: {
    answer:
      "CogAT, the Cognitive Abilities Test from Riverside Insights, is a reasoning test that many US schools use to screen students for gifted and talented programs and to plan instruction. It measures how well a student reasons with words, numbers and shapes, not how much of the curriculum they have learned. It has three batteries: Verbal (Verbal Analogies, Sentence Completion, Verbal Classification), Quantitative (Number Analogies, Number Puzzles, Number Series) and Nonverbal (Figure Matrices, Paper Folding, Figure Classification). There is a separate test level for each grade from K to 6; from Level 9 (grade 3) the Verbal and Quantitative questions are written in words and numbers, and each of the nine tests takes about 10 minutes. Scores compare a student with others of the same age.",
    rows: [
      { label: "Who takes it", value: "Students in grades K to 12; Levels 9 to 12 are for grades 3 to 6" },
      { label: "Batteries", value: "Verbal, Quantitative and Nonverbal, three tests each" },
      { label: "Time", value: "About 10 minutes per test at Level 9 and up, nine tests in all" },
      { label: "Forms", value: "Forms 7 and 8, two equivalent forms; Screening Forms of the three analogies tests take about 30 minutes" },
      { label: "Delivery", value: "Paper or online, set by the school" },
      { label: "Score", value: "Standard Age Score and age percentile rank from national age norms, age stanines and an Ability Profile" },
      { label: "Pass mark", value: "None: schools set their own cut scores for gifted programs" },
    ],
    basedOn: "Riverside Insights' CogAT Overview Brochure (Forms 7 and 8 testing times and descriptions) and Overview of CogAT for Parents",
    source: { name: "Riverside Insights: CogAT Overview Brochure", url: "https://riversideinsights.com/hubfs/CogAT/CogAT%20Overview%20Brochure.pdf" },
    tigertest:
      "Tigertest has two timed practice tests of the Verbal and Quantitative Batteries at Levels 9 to 12, 36 questions a battery with 12 for each CogAT test, and six drills, one per test. The Nonverbal Battery is picture puzzles and is not included. All of it is free with no account required. Scores are percent correct, never age scores or percentiles.",
  },
  hspt: {
    answer:
      "The HSPT (High School Placement Test) is Scholastic Testing Service's test for eighth graders entering high school, used by high schools, often through a Catholic diocese's education department, for admissions, scholarships and placement into ninth grade. It has five multiple-choice subtests: Verbal Skills (60 questions: synonyms, antonyms, analogies, verbal classification and logic), Quantitative Skills (52: number series, number manipulation and comparisons), Reading (62: comprehension and vocabulary), Mathematics (64) and Language (60: punctuation, capitalization, usage, spelling and composition), 298 questions in a working time of 2 hours 30 minutes. Calculators are not allowed and there is no penalty for guessing. Scores are standard scores and national and local percentiles, and each school sets its own cut-offs. A school may give one optional test, science or Catholic religion, which does not count in the composite.",
    rows: [
      { label: "Who takes it", value: "Eighth graders entering high school (the Pre-HSPT is a grade 7 edition)" },
      { label: "Subtests", value: "Verbal Skills, Quantitative Skills, Reading, Mathematics, Language" },
      { label: "Questions", value: "298: 60 verbal, 52 quantitative, 62 reading, 64 math, 60 language" },
      { label: "Time", value: "2 hours 30 minutes of working time" },
      { label: "Format", value: "Paper test booklets and answer sheets, multiple choice; no calculators" },
      { label: "Score", value: "Standard scores (200 to 800), national and local percentiles, cognitive skills quotient" },
      { label: "Pass mark", value: "None: each high school sets its own cut-offs" },
      { label: "Optional tests", value: "Science or Catholic religion, not counted in the composite" },
    ],
    basedOn: "Scholastic Testing Service's HSPT Interpretive Manual, HSPT overview and parent pages, and 2026-27 catalog",
    source: { name: "Scholastic Testing Service: High School Placement Test", url: "https://www.ststesting.com/hsp/index.html" },
    tigertest:
      "Tigertest has two timed practice tests, each about a third of the real HSPT in the same mix of question types, with a percent score per subtest, and ten drills from synonyms and number series to usage and composition. All of it is free with no account required. It is a practice test, so it gives no STS standard score or percentile.",
  },
  staaralg1: {
    answer:
      "The STAAR Algebra I end-of-course assessment is the Texas Education Agency's state test for students who finish Algebra I, whether in high school or in middle school. It has 50 questions worth 59 points: 41 one-point questions and 9 two-point questions that can earn partial credit, and since the 2022-23 redesign at most 75% are multiple choice, the rest being typed answers, graphing, number lines, drop-down menus, hot spots, drag and drop, match tables and multiselect. It covers five reporting categories: Number and Algebraic Methods, Describing and Graphing Linear Functions, Equations and Inequalities, Writing and Solving Linear Functions, Equations and Inequalities, Quadratic Functions and Equations, and Exponential Functions and Equations. TEA expects three to four hours; the test must be finished the same school day, with at most seven hours of working time. A graphing calculator and the Algebra I reference materials are provided. Passing is Approaches Grade Level, a scale score of 3550 (19 of 59 points on the Spring 2026 test).",
    rows: [
      { label: "Who takes it", value: "Texas students who complete Algebra I, in high school or middle school" },
      { label: "Questions", value: "50 questions, 59 points (9 are worth 2 points)" },
      { label: "Question types", value: "At most 75% multiple choice; the rest typed answers, graphing, drop-downs, match tables, multiselect and others" },
      { label: "Reporting categories", value: "Number and algebraic methods; graphing linear; writing and solving linear; quadratics; exponentials" },
      { label: "Time", value: "3 to 4 hours expected; same school day, up to 7 hours" },
      { label: "Calculator", value: "A graphing calculator is required for the whole test, plus the reference materials" },
      { label: "Pass mark", value: "Approaches Grade Level, scale score 3550 (19 of 59 points in Spring 2026)" },
      { label: "Coming change", value: "HB 8 replaces STAAR with the Student Success Tool from 2027-28" },
    ],
    basedOn: "TEA's STAAR Algebra I Blueprint (effective 2022-23), the Algebra I assessed curriculum, the STAAR calculator policy and the Spring 2026 raw score conversion table",
    source: { name: "TEA: STAAR Mathematics Resources", url: "https://tea.texas.gov/data-reports/staar/staar-mathematics-resources" },
    tigertest:
      "Tigertest has two full 50-question practice tests on TEA's blueprint and the assessed Algebra I TEKS, untimed like the real test, with a calculator and the reference sheet on every question and a mix of multiple choice, typed answers, multiselect, match tables and drop-downs. Seven topic drills, three of which teach the basics first, cover every reporting category. All of it is free with no account required. Every question is worth one point and graphs are described in words, so the score is percent correct, not a STAAR scale score.",
  },
  staareng1: {
    answer:
      "STAAR English I is the Texas end-of-course test for the high school English I course. Under TEA's blueprint in force since spring 2023 it has 52 questions worth 64 points: a reading section of 29 to 31 questions on two single passages and one paired passage, and a writing section of 21 to 23 questions on two revising passages and two editing passages plus one extended constructed response, a written response to a reading passage worth 10 points. Most questions are worth 1 point and three are worth 2. It is taken online, and the raw score becomes a scale score: Approaches Grade Level is 3775, Meets 4000 and Masters 4606.",
    rows: [
      { label: "Who takes it", value: "Texas students taking the high school English I course" },
      { label: "Questions", value: "52 on the base test (plus unscored field-test items)" },
      { label: "Points", value: "64: Reading 32 to 34, Writing 30 to 32" },
      { label: "Reading", value: "29 to 31 questions on two single passages and one paired passage" },
      { label: "Writing", value: "21 to 23 questions on revising and editing passages, plus one 10-point extended constructed response" },
      { label: "Question types", value: "Multiple-choice and non-multiple-choice items" },
      { label: "Pass mark", value: "Approaches Grade Level, scale score 3775 (27 of 64 raw points on the summer 2026 form)" },
      { label: "What's next", value: "TEA plans to bring in the Student Success Tool from fall 2027; its draft English I blueprint starts with the spring 2028 test" },
    ],
    basedOn: "TEA's STAAR English I Blueprint and Test Design (effective spring 2023), the English I assessed curriculum and the summer 2026 raw score conversion table",
    source: { name: "TEA: STAAR English I Blueprint", url: "https://tea.texas.gov/data-reports/staar/staar-english-i-blueprint-schematic-pdf.pdf" },
    tigertest:
      "Tigertest has two practice tests of the reading and the revising and editing questions at the blueprint's mix, 51 questions each on original passages and student drafts, with multiple choice, dropdown, choose-two and select-a-sentence items, and nine drills, one per skill area. The essay is not included and every question is worth one point. All of it is free with no account required.",
  },
  psat: {
    answer:
      "The digital PSAT/NMSQT has 98 questions in 2 hours 14 minutes: Reading and Writing (54 questions, two 32-minute modules) and Math (44 questions, two 35-minute modules), with a calculator allowed on all of Math. It is adaptive by module and scored 320 to 1520, with each section scored 160 to 760. It is given to 10th and 11th graders in the fall (the PSAT 10 is the same test in the spring), and juniors' scores are used for the National Merit Scholarship Program through a Selection Index of 48 to 228.",
    rows: [
      { label: "Questions", value: "98 (54 Reading and Writing, 44 Math)" },
      { label: "Time", value: "2 hours 14 minutes, plus a 10-minute break" },
      { label: "Score", value: "320 to 1520 (160 to 760 per section)" },
      { label: "National Merit", value: "Selection Index: (2 x Reading and Writing + Math) / 10" },
      { label: "Calculator", value: "Allowed on all of Math (built-in graphing calculator)" },
      { label: "Given by", value: "College Board, in the Bluebook app at school" },
    ],
    basedOn: "the published digital PSAT/NMSQT specifications",
    source: { name: "College Board", url: "https://satsuite.collegeboard.org/psat-nmsqt/whats-on-the-test" },
    tigertest:
      "Tigertest has a full-length adaptive PSAT practice test with a score estimate and four skill drills that teach the basics first. All of it is free with no account required.",
  },
  praxis: {
    answer:
      "The Praxis Core Academic Skills for Educators is three ETS tests that teacher preparation programs and states use for admission or licensure, taken separately or together as the combined test 5752. Reading (5713) is 56 selected-response questions in 85 minutes. Writing (5723) is a 40-minute section of 40 selected-response questions (usage, sentence correction, revision in context and research skills) followed by two 30-minute essays. Mathematics (5733) is 56 questions in 90 minutes with an on-screen four-function calculator: Number and Quantity 36 percent, Data Interpretation, Statistics and Probability 32 percent, Algebra and Geometry 32 percent. Each test is scored 100 to 200, and each state sets its own passing score.",
    rows: [
      { label: "Reading (5713)", value: "56 questions, 85 minutes" },
      { label: "Writing (5723)", value: "40 questions in 40 minutes, plus two 30-minute essays" },
      { label: "Math (5733)", value: "56 questions, 90 minutes, four-function calculator" },
      { label: "Question types", value: "Five-choice, select one or more, numeric entry (Math)" },
      { label: "Scores", value: "100 to 200 per test; passing score set by each state" },
      { label: "Common cutoffs", value: "Reading 156, Writing 162, Math 150 in many states" },
      { label: "Given by", value: "ETS, at test centers or at home" },
    ],
    basedOn: "the ETS Praxis Study Companions for Core Reading (5713), Writing (5723) and Mathematics (5733)",
    source: { name: "ETS Praxis", url: "https://praxis.ets.org/scores" },
  },
  cbest: {
    answer:
      "The CBEST (California Basic Educational Skills Test) is one way to meet California's basic skills requirement for teaching and substitute credentials. It is owned by the California Commission on Teacher Credentialing and given by Pearson as three separately registered sections, all in English. Reading is 50 multiple-choice questions in 1 hour 30 minutes, about 40 percent critical analysis and evaluation and 60 percent comprehension and research skills. Mathematics is 50 multiple-choice questions in 2 hours with no calculator: estimation, measurement and statistics about 30 percent, computation and problem solving about 35 percent, and numerical and graphic relationships about 35 percent. Writing is two essays in 1 hour 30 minutes. Each section is scored 20 to 80; you pass with 41 on each section, or with a total of 123 if no section is below 37.",
    rows: [
      { label: "Reading", value: "50 multiple-choice questions, 1 hour 30 minutes" },
      { label: "Mathematics", value: "50 multiple-choice questions, 2 hours, no calculator" },
      { label: "Writing", value: "2 essays, 1 hour 30 minutes" },
      { label: "Scores", value: "20 to 80 per section" },
      { label: "Passing", value: "41 per section, or a 123 total with no section below 37" },
      { label: "Given by", value: "Pearson for the CTC, at test centers or online proctored" },
    ],
    basedOn: "the CBEST Test Specifications for Reading and Mathematics (California Commission on Teacher Credentialing)",
    source: { name: "CTC Exams: CBEST", url: "https://www.ctcexams.nesinc.com/TestView.aspx?f=HTML_FRAG/CA_CBEST_TestPage.html" },
  },
  gre: {
    answer:
      "The GRE General Test takes about 1 hour 58 minutes since its September 2023 update. It has one Analytical Writing task (30 minutes), two Verbal Reasoning sections (12 questions in 18 minutes and 15 in 23 minutes) and two Quantitative Reasoning sections (12 questions in 21 minutes and 15 in 26 minutes). Verbal and Quant are section-level adaptive and each scored 130 to 170; Analytical Writing is scored 0 to 6. There is no pass mark: graduate programs set their own expectations.",
    rows: [
      { label: "Questions", value: "54 (27 Verbal, 27 Quant) plus 1 essay" },
      { label: "Time", value: "About 1 hour 58 minutes, no scheduled break" },
      { label: "Score", value: "130 to 170 for Verbal and for Quant; 0 to 6 for writing" },
      { label: "Adaptive", value: "Second section of each measure set by the first" },
      { label: "Calculator", value: "On-screen calculator for Quant" },
      { label: "Given by", value: "ETS, at test centers or at home" },
    ],
    basedOn: "the ETS description of the GRE General Test structure",
    source: { name: "ETS", url: "https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html" },
    tigertest:
      "Tigertest has two full adaptive GRE practice tests with Verbal and Quant score estimates and seven drills, free to start with no account required. The essay is not included.",
  },
  naplex: {
    answer:
      "The NAPLEX is NABP's North American Pharmacist Licensure Examination, which every US board of pharmacy uses to assess a new pharmacist's competence. It is a 6-hour computerized fixed-form exam of 225 questions, 200 scored and 25 unscored pretest questions, mostly scenario-based with a patient profile. Questions are answered in order: none can be skipped and an answer cannot be changed after moving on. Formats are multiple choice, multiple response, constructed response (a typed number), ordered response and hot spot, with an on-screen scientific calculator. The content outline in force since May 1, 2025 weights five domains: Foundational Knowledge 25%, Medication Use Process 25%, Person-Centered Assessment and Treatment Planning 40%, Professional Practice 5% and Pharmacy Management and Leadership 5%. Results are pass or fail; on NABP's 0 to 150 scale a scaled score of 75 passes.",
    rows: [
      { label: "Questions", value: "225: 200 scored, 25 unscored pretest" },
      { label: "Time", value: "6 hours, two optional 10-minute breaks" },
      { label: "Navigation", value: "In order, no skipping, no going back" },
      { label: "Formats", value: "Multiple choice, multiple response, numeric, ordered response, hot spot" },
      { label: "Domains", value: "25% / 25% / 40% / 5% / 5%" },
      { label: "Result", value: "Pass or fail; scaled 75 of 150 passes" },
      { label: "Retakes", value: "45-day wait, 3 attempts in 12 months, 5 in all" },
      { label: "Given by", value: "NABP" },
    ],
    basedOn: "NABP's NAPLEX Content Outline effective May 1, 2025 and the NAPLEX/MPJE Candidate Application Bulletin (March 2026)",
    source: { name: "NABP", url: "https://nabp.pharmacy/wp-content/uploads/NAPLEX-Content-Outline.pdf" },
    tigertest:
      "Tigertest has two 100-question NAPLEX practice tests at the real pace, in order with no going back, weighted like the 2025 content outline, with typed calculations, select all that apply and ordered questions, plus eight drills by content area. It is free to start, with no account required.",
  },
  mcat: {
    answer:
      "The MCAT is the AAMC's computer-based Medical College Admission Test, with four multiple-choice sections in this order: Chemical and Physical Foundations of Biological Systems (59 questions, 95 minutes), Critical Analysis and Reasoning Skills (53 questions, 90 minutes), Biological and Biochemical Foundations of Living Systems (59, 95) and Psychological, Social, and Biological Foundations of Behavior (59, 95). The science sections mix passage-based sets with discrete questions; CARS is all passage-based and needs no outside knowledge. Each section is scored 118 to 132 and the total runs from 472 to 528, and wrong answers count the same as blank ones.",
    rows: [
      { label: "Sections", value: "Chem/Phys, CARS, Bio/Biochem, Psych/Soc" },
      { label: "Questions", value: "230: 59, 53, 59 and 59" },
      { label: "Time", value: "6 hr 15 min of testing; about 7 hr 30 min seated" },
      { label: "Breaks", value: "Three optional breaks: 10, 30 and 10 minutes" },
      { label: "Score", value: "118 to 132 per section; 472 to 528 total" },
      { label: "Calculator", value: "None; a periodic table is provided" },
      { label: "Given by", value: "AAMC, at test centers" },
    ],
    basedOn: "the AAMC's \"What's on the MCAT Exam?\" outline and the MCAT Essentials for Testing Year 2027",
    source: { name: "AAMC", url: "https://students-residents.aamc.org/prepare-mcat-exam/whats-mcat-exam" },
    tigertest:
      "Tigertest has two MCAT practice tests with all four sections at about half length and the real pace, a 472 to 528 score estimate and nine drills by foundational concept and CARS skill. It is free to start, with no account required.",
  },
  afoqt: {
    answer:
      "The AFOQT (Air Force Officer Qualifying Test) is the Air Force's aptitude test for officer commissioning programs such as Officer Training School and Air Force ROTC, and for selection into training such as pilot and navigator training. Form T has 12 timed multiple-choice subtests, 516 questions in about five hours with breaks: Verbal Analogies, Arithmetic Reasoning, Word Knowledge, Math Knowledge, Reading Comprehension, Situational Judgment, the ungraded Self-Description Inventory, Physical Science, Table Reading, Instrument Comprehension, Block Counting and Aviation Information. Subtests combine into composites reported as 1 to 99 percentiles, not percent correct. Air Force ROTC, citing DAFMAN 36-2664, gives the minimums as the 15th percentile on Verbal and the 10th on Quantitative; rated programs set higher bars. It is free, taken with a voucher from a recruiter or test control officer, and limited to two attempts (three with a waiver).",
    rows: [
      { label: "Questions", value: "516 multiple choice across 12 subtests (Form T)" },
      { label: "Time", value: "About 5 hours including breaks" },
      { label: "Scores", value: "1 to 99 percentiles on composites" },
      { label: "Minimums", value: "Verbal 15 and Quantitative 10 (AFROTC, citing DAFMAN 36-2664)" },
      { label: "Attempts", value: "Two, or three with an approved waiver" },
      { label: "Cost", value: "Free, voucher from a recruiter or test control officer" },
      { label: "Given by", value: "U.S. Air Force, delivered by Pearson VUE" },
    ],
    basedOn: "The Air Force's AFOQT page at Pearson VUE and AFROTC Detachment 485's AFOQT page (checked November 2026)",
    source: { name: "Pearson VUE (U.S. Air Force)", url: "https://www.pearsonvue.com/us/en/afoqt.html" },
    tigertest:
      "Tigertest has two AFOQT practice tests with eight subtests at about half length and the real pace, and a drill for each subtest. Start for free, no account required; the later drills and Practice Test 2 are part of Premium. Situational Judgment, Instrument Comprehension, Block Counting and the Self-Description Inventory are not included, and scores are percent correct, not AFOQT percentiles.",
  },
  dat: {
    answer:
      "The DAT is the American Dental Association's computer-based Dental Admission Test, with four multiple-choice sections in this order: the Survey of the Natural Sciences (100 questions in 90 minutes: 40 biology, 30 general chemistry and 30 organic chemistry), the Perceptual Ability Test (90 questions in 60 minutes in six picture subtests), an optional 30-minute break, Reading Comprehension (50 questions on three scientific passages in 60 minutes) and Quantitative Reasoning (40 questions in 45 minutes, with an on-screen calculator). Since March 1, 2025 scores are reported from 200 to 600 in 10-point steps; there is no official passing score, each dental program decides what it accepts, and there is no penalty for guessing.",
    rows: [
      { label: "Sections", value: "Natural Sciences, Perceptual Ability, Reading, Quantitative" },
      { label: "Questions", value: "280: 100, 90, 50 and 40" },
      { label: "Time", value: "4 hr 15 min of testing; 5 hr 15 min with tutorial, break and survey" },
      { label: "Score", value: "200 to 600 in 10-point steps; no official passing score" },
      { label: "Calculator", value: "On-screen, Quantitative Reasoning only; periodic table in General Chemistry" },
      { label: "Retakes", value: "60 days apart, at most four in 12 months" },
      { label: "Given by", value: "ADA Department of Testing Services, at Prometric test centers" },
    ],
    basedOn: "the ADA's DAT 2026 Candidate Guide (updated August 4, 2026) and the Organic Chemistry specifications in force since April 2026",
    source: { name: "ADA", url: "https://www.ada.org/en/education-careers/dental-admission-test" },
    tigertest:
      "Tigertest has two DAT practice tests with the Survey of the Natural Sciences, Reading Comprehension and Quantitative Reasoning at half length and the real pace, and seven drills by topic. The picture-based Perceptual Ability Test is not included. It is free to start, with no account required.",
  },
  iegarda: {
    answer:
      "Stage 1 of the Garda Trainee competition is a set of online assessments run by publicjobs for An Garda Síochána. An Garda Síochána's selection flowchart lists them as verbal and numerical reasoning tests and a written exercise, taken online and in English only (in 2024 they were remotely proctored by webcam). Candidates are ranked on their scores, and those highest on the order of merit go on to Stage 2, an online interview (with a roleplay in the 2026 competition). There is no published pass mark. publicjobs provides familiarisation material before the tests, so check it for what each test involves.",
    rows: [
      { label: "Stage 1", value: "Online verbal and numerical reasoning tests and a written exercise" },
      { label: "Taken", value: "Online; in 2024, at any time in the testing window, remotely proctored by webcam" },
      { label: "Language", value: "English only (2026 FAQ)" },
      { label: "Scoring", value: "Ranked on an order of merit; no published pass mark" },
      { label: "Stage 2", value: "Online interview on Zoom (with a roleplay in 2026)" },
      { label: "Then", value: "Physical Competency Assessment, medical, substance misuse test and vetting by An Garda Síochána" },
      { label: "Eligibility", value: "18 to under 50 on the closing date; Leaving Certificate or NFQ Level 5" },
      { label: "Run by", value: "publicjobs, for An Garda Síochána" },
    ],
    basedOn: "An Garda Síochána's selection flowchart and 2026 FAQ, the publicjobs Garda Trainee 2026 page and the publicjobs description of its verbal and numerical reasoning tests (checked November 2026)",
    source: { name: "publicjobs", url: "https://publicjobs.ie/en/garda-trainee" },
    tigertest:
      "Tigertest has two timed practice tests, each a verbal reasoning section of 30 questions in 25 minutes and a numerical reasoning section of 20 questions in 25 minutes, and four drills: True, False or Cannot Say, Reading for Meaning, Percentages and Change, and Totals, Averages and Ratios. Start for free, no account required; Practice Test 1 and the first two drills are free, and Practice Test 2 and the other two drills are part of Premium. Scores are percent correct, not a rank.",
  },
  ccat: {
    answer:
      "The Criteria Cognitive Aptitude Test (CCAT) is Criteria Corp's pre-employment aptitude test, which employers use mostly for mid- to senior-level roles. It has 50 multiple-choice questions and a 15-minute time limit, and very few people finish all 50. The questions cover three abilities: verbal ability (vocabulary, sentence completion and word comparisons), math and logic (arithmetic, proportions, word problems and logic) and spatial reasoning (shape patterns, rotations and the odd one out). No calculator is allowed and a wrong answer costs nothing. Employers get the raw score out of 50 and a percentile, plus percentiles for the three abilities. There is no pass mark: each employer compares the score with a suggested range for the role, and Criteria reports a median of 24 out of 50.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Time", value: "15 minutes, about 18 seconds a question" },
      { label: "Abilities", value: "Verbal ability, math and logic, spatial reasoning" },
      { label: "Calculator", value: "Not allowed" },
      { label: "Scoring", value: "Raw score out of 50 and a percentile; no penalty for wrong answers" },
      { label: "Pass mark", value: "None: employers compare the score with a range for the role" },
      { label: "Median score", value: "24 out of 50 in Criteria's norm group" },
      { label: "Given by", value: "Criteria Corp, for employers, online on any device" },
    ],
    basedOn: "Criteria Corp's CCAT product page, candidate prep page, CCAT information brief and score report guide (checked November 2026)",
    source: { name: "Criteria Corp", url: "https://www.criteriacorp.com/candidates/ccat-prep" },
    tigertest:
      "Tigertest has two timed CCAT-style practice tests of 50 original five-choice questions in 15 minutes and eight drills: vocabulary, analogies, sentence completion, arithmetic, word problems, number and letter series, logic and spatial reasoning. Start for free, no account required; Practice Test 1 and the first four drills are free and Practice Test 2 and the other drills are part of Premium. Scores are percent correct, not a CCAT percentile.",
  },
  wonderlic: {
    answer:
      "The Wonderlic cognitive ability test is the 12-minute timed section of Wonderlic's pre-employment assessments, the Wonderlic Personnel Test (WPT-R) and Wonderlic Select (WonScore), which employers use in hiring. Wonderlic describes it as 50 questions in 12 minutes covering simple math, basic logic, language comprehension, spatial reasoning and pattern identification, getting harder as the test goes on; its test-taker pages name word problems, number series, logic puzzles, vocabulary and analogies. The score is estimated from the whole response pattern, with each question weighted by its difficulty and the effect of guessing. There is no universal pass or fail: each employer compares results with the profile for the role, and Wonderlic says the classic 50-question test averages a score of about 20.",
    rows: [
      { label: "Questions", value: "50" },
      { label: "Time", value: "12 minutes, about 14 seconds a question" },
      { label: "Question types", value: "Simple math, word problems, number series, vocabulary, analogies, logic and spatial reasoning" },
      { label: "Difficulty", value: "Gets harder as the test goes on" },
      { label: "Scoring", value: "Weighted by each question's difficulty and the effect of guessing" },
      { label: "Pass mark", value: "None: employers compare results with the profile for the role" },
      { label: "Average", value: "About 20 out of 50 on the classic test" },
      { label: "Given by", value: "Wonderlic, for employers, usually online" },
    ],
    basedOn: "Wonderlic's cognitive ability science page, Wonderlic Select product page, WPT-R product sheet and test-taker hub (checked November 2026)",
    source: { name: "Wonderlic", url: "https://wonderlic.com/science/cognitive-ability/" },
    tigertest:
      "Tigertest has two timed Wonderlic-style practice tests of 50 original questions in 12 minutes, ordered from easier to harder, and seven drills: vocabulary, verbal reasoning, arithmetic, word problems, number and letter series, logic and spatial reasoning. Start for free, no account required; the later drills and Practice Test 2 are part of Premium. Scores are percent correct, not a Wonderlic score.",
  },
  lsat: {
    answer:
      "The LSAT has four 35-minute multiple-choice sections: two scored Logical Reasoning sections, one scored Reading Comprehension section and one unscored variable section of either type that LSAC uses to try out new questions, with a 10-minute intermission between the second and third sections. Analytical Reasoning (logic games) was dropped in August 2024. The score runs from 120 to 180, based on the number of questions answered correctly, with no deduction for wrong answers. LSAT Argumentative Writing, a 50-minute unscored essay taken online, must be on file before a score is released. From August 2027 the unscored questions move inside the three sections, which LSAC says will test the same skills.",
    rows: [
      { label: "Sections", value: "4 x 35 minutes: 2 Logical Reasoning, 1 Reading Comprehension, 1 unscored" },
      { label: "Break", value: "10-minute intermission after the second section" },
      { label: "Score", value: "120 to 180, from the number answered correctly" },
      { label: "Wrong answers", value: "No deduction" },
      { label: "Writing", value: "LSAT Argumentative Writing, 50 minutes, unscored" },
      { label: "Logic games", value: "Removed in August 2024" },
      { label: "Given by", value: "LSAC (Law School Admission Council)" },
    ],
    basedOn: "LSAC's LSAT test format, specifications and scoring pages (checked November 2026)",
    source: { name: "LSAC", url: "https://www.lsac.org/lsat/taking-lsat/test-format" },
    tigertest:
      "Tigertest has two full LSAT practice tests, the three scored sections at 35 minutes each with a 120 to 180 score estimate, and nine drills by question family. Start for free, no account required; the later drills and Practice Test 2 are part of Premium. The variable section and the writing sample are not included.",
  },
  gmat: {
    answer:
      "The GMAT Focus Edition has 64 questions in 2 hours 15 minutes: Quantitative Reasoning (21 questions), Verbal Reasoning (23) and Data Insights (20), 45 minutes each, in any order you choose, with one optional 10-minute break. Each section is scored 60 to 90 and the total runs from 205 to 805; the exam is computer adaptive, and you may review and change up to three answers per section. There is no essay, no geometry and no sentence correction; an on-screen calculator is allowed only in Data Insights.",
    rows: [
      { label: "Questions", value: "64: Quant 21, Verbal 23, Data Insights 20" },
      { label: "Time", value: "2 hr 15 min, 45 minutes per section" },
      { label: "Break", value: "One optional 10-minute break" },
      { label: "Score", value: "205 to 805 total; 60 to 90 per section" },
      { label: "Calculator", value: "Data Insights only" },
      { label: "Format", value: "Computer adaptive; up to 3 answer changes per section" },
      { label: "Given by", value: "GMAC, at test centers or online" },
    ],
    basedOn: "GMAC's GMAT Focus Edition exam structure (as of October 2026)",
    source: { name: "GMAC (mba.com)", url: "https://www.mba.com/exams/gmat-exam/about/exam-structure" },
  },
  ieltsread: {
    answer:
      "IELTS Academic Reading lasts 60 minutes and has 40 questions on three passages totalling 2,150 to 2,750 words, taken from books, journals, magazines, newspapers and online sources. Each correct answer earns one mark, wrong answers lose nothing, and the raw score out of 40 becomes a band from 1 to 9 in whole or half bands. On computer, answers are typed on screen and there is no extra transfer time. General Training Reading has the same length and timing but uses everyday and workplace texts and needs more correct answers for the same band.",
    rows: [
      { label: "Questions", value: "40, one mark each, no penalty for wrong answers" },
      { label: "Time", value: "60 minutes, no extra transfer time" },
      { label: "Passages", value: "3, 2,150 to 2,750 words in all (Academic)" },
      { label: "Score", value: "Band 1 to 9; about 23 correct for 6, 30 for 7 (Academic)" },
      { label: "Question types", value: "11, from True/False/Not Given to short answers" },
      { label: "Delivery", value: "On computer (paper IELTS ended from mid-2026)" },
      { label: "Run by", value: "British Council, IDP IELTS and Cambridge" },
    ],
    basedOn: "the IELTS.org Academic Reading format page and IDP's band score table (as of November 2026)",
    source: { name: "IELTS.org", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading" },
    tigertest:
      "Tigertest has two full Academic Reading tests and seven drills by question type, with a band score estimate. Only Reading is covered; Listening, Writing and Speaking are not.",
  },
  toeicread: {
    answer: "The standard TOEIC Listening & Reading test has a Reading section with 100 questions in 75 minutes. Part 5 has 30 incomplete sentences, Part 6 has 16 text-completion questions, and Part 7 has 29 single-passage and 25 multiple-passage questions. Each question has four choices and one best answer.",
    rows: [
      { label: "Scope", value: "Standard Reading section, Parts 5 to 7" },
      { label: "Questions", value: "100: 30 incomplete sentences, 16 text completion, 54 reading comprehension" },
      { label: "Time", value: "75 minutes" },
      { label: "Choices", value: "Four per question; one best answer" },
      { label: "Practice result", value: "Raw correct out of 100 on a full form, also shown as percent correct; no official score conversion" },
      { label: "Access", value: "Test 1 and three drills free to start; Premium adds Test 2, three more drills and full stats, with one payment at your local price" },
      { label: "Exam owner", value: "ETS" },
    ],
    basedOn: "IIBC's standard TOEIC Listening & Reading Test Format and Content and ETS's test overview, checked November 29, 2026",
    source: { name: "IIBC: Test Format and Content", url: "https://www.iibc-global.org/english/toeic/test/lr/about/format.html" },
    tigertest: "Tigertest has two Reading tests of 100 original questions each. Take 25 questions at a time and see your score after each sitting, or choose a full 75-minute mock. The six drills reuse Test 1. Test 2 has its own questions. Goals are personal practice targets. Listening, Speaking, Writing and adaptive institutional testing are not covered. TOEIC is a registered trademark of ETS, which does not sponsor or endorse Tigertest.",
  },
  toeflread: {
    answer:
      "Since January 21, 2026, the TOEFL iBT Reading section comes first and has 50 items in about 30 minutes, some of them unscored. It is two-stage adaptive: a first stage, then an easier or harder second stage of about 9 minutes, with no going back. There are three task types: Complete the Words (about 30 items: short academic paragraphs where you type the missing second half of every second word), Read in Daily Life (notices, emails, messages and menus of 15 to 150 words with two or three questions each) and Read an Academic Passage (about 200 words with five questions). Reading is scored on a 1 to 6 scale in half bands, like the other three sections.",
    rows: [
      { label: "Items", value: "50 (including unscored items), 1 point each" },
      { label: "Time", value: "About 30 minutes" },
      { label: "Task types", value: "Complete the Words, Read in Daily Life, Read an Academic Passage" },
      { label: "Design", value: "Two-stage adaptive, no going back between stages" },
      { label: "Score", value: "1 to 6 in half bands (a 0 to 120 total too, for two years from January 2026)" },
      { label: "Order", value: "First section, then Listening, Writing, Speaking" },
      { label: "Run by", value: "ETS" },
    ],
    basedOn: "the ETS TOEFL iBT 2026 test blueprint and specifications and the updated test overview (as of November 2026)",
    source: { name: "ETS", url: "https://www.ets.org/toefl/test-takers/ibt/about/content/reading.html" },
    tigertest:
      "Tigertest has two full Reading sections in the 2026 format with an adaptive second stage, and seven drills by task type, free to start. Only Reading is covered; Listening, Writing and Speaking are not.",
  },
  netplus: {
    answer:
      "The CompTIA Network+ exam (N10-009) has a maximum of 90 questions in 90 minutes, multiple choice and performance-based, and you need 720 on a 100 to 900 scale to pass. It covers Networking Concepts 23%, Network Implementation 20%, Network Operations 19%, Network Security 14% and Network Troubleshooting 24%. N10-009 launched in June 2024; CompTIA estimates it will retire in 2027.",
    rows: [
      { label: "Questions", value: "Up to 90" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "720 on a 100 to 900 scale" },
      { label: "Exam code", value: "N10-009" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA Network+ N10-009 exam objectives",
    source: { name: "CompTIA", url: "https://www.comptia.org/en-us/certifications/network/" },
  },
  cysa: {
    answer:
      "The CompTIA CySA+ exam (CS0-004) has a maximum of 85 questions in 165 minutes, multiple choice and performance-based, and you need 750 on a 100 to 900 scale to pass. It covers Security Operations 34%, Vulnerability Management 26%, Incident Response and Management 24% and Reporting and Communication 16%. CS0-004 launched on June 23, 2026; the English CS0-003 exam retires on December 22, 2026.",
    rows: [
      { label: "Questions", value: "Up to 85" },
      { label: "Time", value: "165 minutes" },
      { label: "Passing score", value: "750 on a 100 to 900 scale" },
      { label: "Exam code", value: "CS0-004 (CS0-003 until Dec 22, 2026)" },
      { label: "Valid for", value: "3 years" },
      { label: "Given by", value: "CompTIA, at Pearson VUE or online" },
    ],
    basedOn: "the CompTIA CySA+ CS0-004 exam objectives",
    source: { name: "CompTIA", url: "https://www.comptia.org/en-us/certifications/cybersecurity-analyst/" },
  },
  isc2cc: {
    answer:
      "The ISC2 Certified in Cybersecurity (CC) exam is computerized adaptive: 100 to 125 items in 2 hours, multiple choice plus advanced item types, answered in order. It is scored on a 0 to 1000 scale and 700 passes. The outline effective September 1, 2026 weights five domains: Security Principles 24%, Security Governance 17.3%, Identity and Access Management (IAM) Concepts 20%, Networking and Cloud Security Concepts 21.3%, and Security Operations and Incident Response 17.3%. No work experience is required.",
    rows: [
      { label: "Questions", value: "100 to 125 (adaptive)" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "700 on a 0 to 1000 scale" },
      { label: "Domains", value: "5, weighted 17.3% to 24%" },
      { label: "Experience", value: "None required" },
      { label: "Languages", value: "English, Chinese, Japanese, German, Spanish" },
      { label: "Given by", value: "ISC2, at Pearson VUE test centers" },
    ],
    basedOn: "the ISC2 CC exam outline effective September 1, 2026",
    source: { name: "ISC2", url: "https://www.isc2.org/certifications/cc/cc-certification-exam-outline" },
  },
  cissp: {
    answer:
      "The CISSP exam is computerized adaptive in every language: 100 to 150 questions in 3 hours, answered in order with no going back. It is scored on a 0 to 1000 scale and 700 passes. The April 15, 2024 outline weights eight domains: Security and Risk Management 16%, Asset Security 10%, Security Architecture and Engineering 13%, Communication and Network Security 13%, Identity and Access Management 13%, Security Assessment and Testing 12%, Security Operations 13% and Software Development Security 10%. Certification also needs five years of paid work in two or more domains.",
    rows: [
      { label: "Questions", value: "100 to 150 (adaptive)" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "700 on a 0 to 1000 scale" },
      { label: "Domains", value: "8, weighted 10% to 16%" },
      { label: "Experience", value: "5 years in 2 or more domains (or Associate of ISC2)" },
      { label: "Given by", value: "ISC2, at Pearson VUE test centers" },
    ],
    basedOn: "the ISC2 CISSP exam outline effective April 15, 2024",
    source: { name: "ISC2", url: "https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline" },
  },
  prince2: {
    answer:
      "The PRINCE2 7 Foundation exam has 60 multiple-choice questions, one mark each, in 60 minutes. It is closed book, there is no negative marking, and you need 36 correct answers (60 percent) to pass; candidates sitting in a language that is not their own may get 25 percent extra time. It tests recall and understanding of the PRINCE2 method: key concepts 3 percent, the seven principles 8 percent, people 14 percent, the seven practices 60 percent and the seven processes 15 percent. PeopleCert offers it in 14 languages, lists no prerequisites, and the certification is renewed every 3 years. PRINCE2 7 has been the current edition since September 2023.",
    rows: [
      { label: "Questions", value: "60 multiple choice, one mark each" },
      { label: "Time", value: "60 minutes, closed book" },
      { label: "Pass mark", value: "60 percent (36 of 60), no negative marking" },
      { label: "Biggest area", value: "The seven practices, 60 percent of the marks" },
      { label: "Prerequisites", value: "None listed" },
      { label: "Renewal", value: "Every 3 years (60 CPD points or another exam in the suite)" },
      { label: "Given by", value: "PeopleCert" },
    ],
    basedOn: "the PRINCE2 7 Foundation syllabus and PeopleCert's PRINCE2 Foundation (Version 7) exam page, checked November 2026",
    source: { name: "PeopleCert", url: "https://www.peoplecert.org/browse-certifications/project-programme-and-portfolio-management/PRINCE2-2/PRINCE2-7-foundation-3579" },
  },
  itil: {
    answer:
      "The ITIL 4 Foundation exam has 40 multiple-choice questions in 60 minutes. It is closed book and the pass mark is 65 percent, 26 of 40, with no negative marking. It covers key service management concepts, the seven guiding principles, the four dimensions, the service value system and value chain, the purpose of 15 practices and seven practices in detail. PeopleCert released ITIL (Version 5) in early 2026 and still offers ITIL 4 Foundation alongside it; its current plan is to retire all ITIL 4 modules on 31 December 2027.",
    rows: [
      { label: "Questions", value: "40 multiple choice, one answer each" },
      { label: "Time", value: "60 minutes, closed book" },
      { label: "Pass mark", value: "65 percent (26 of 40)" },
      { label: "Biggest area", value: "Seven practices in detail, 17 of 40 marks" },
      { label: "Prerequisites", value: "None" },
      { label: "Newer version", value: "ITIL (Version 5) since early 2026; ITIL 4 modules planned to retire 31 December 2027" },
      { label: "Given by", value: "PeopleCert, online or at a test centre" },
    ],
    basedOn: "the ITIL 4 Foundation candidate syllabus, PeopleCert's exam page and PeopleCert's ITIL FAQ (checked October 2026)",
    source: { name: "PeopleCert", url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565" },
  },
  psm: {
    answer:
      "The Professional Scrum Master I (PSM I) assessment from Scrum.org has 80 questions in 60 minutes, taken online in English. Questions are multiple choice, multiple answer and true/false, all based on the Scrum Guide (2020 edition), and you need 85 percent, 68 of 80, to pass. No course is required and the certification does not expire.",
    rows: [
      { label: "Questions", value: "80" },
      { label: "Time", value: "60 minutes" },
      { label: "Pass mark", value: "85% (68 of 80)" },
      { label: "Question types", value: "Multiple choice, multiple answer, true/false" },
      { label: "Based on", value: "The Scrum Guide (November 2020)" },
      { label: "Renewal", value: "None: the certification does not expire" },
      { label: "Given by", value: "Scrum.org, online" },
    ],
    basedOn: "Scrum.org's PSM I assessment page and the Scrum Guide (November 2020)",
    source: { name: "Scrum.org", url: "https://www.scrum.org/assessments/professional-scrum-master-i-certification" },
  },
  pspo: {
    answer:
      "The Professional Scrum Product Owner I (PSPO I) assessment from Scrum.org has 80 questions in 60 minutes, taken online in English or Japanese. Questions are multiple choice, multiple answer and true/false, and you need 85 percent, 68 of 80, to pass. It covers the Scrum framework and Scrum.org's product focus areas: product vision, product value, Product Backlog management, business strategy, stakeholders and customers, and forecasting and release planning.",
    rows: [
      { label: "Questions", value: "80" },
      { label: "Time", value: "60 minutes" },
      { label: "Pass mark", value: "85% (68 of 80)" },
      { label: "Question types", value: "Multiple choice, multiple answer, true/false" },
      { label: "Languages", value: "English and Japanese" },
      { label: "Focus", value: "Managing products with agility, on the Scrum Guide (2020)" },
      { label: "Given by", value: "Scrum.org, online" },
    ],
    basedOn: "Scrum.org's PSPO I assessment page, its Managing Products with Agility focus areas and the Scrum Guide (November 2020)",
    source: { name: "Scrum.org", url: "https://www.scrum.org/assessments/professional-scrum-product-owner-i-certification" },
  },
  capm: {
    answer:
      "The CAPM exam has 150 questions in 3 hours, of which 135 are scored and 15 are unscored pretest items. It follows PMI's CAPM Examination Content Outline: Project Management Fundamentals and Core Concepts 36%, Predictive Plan-Based Methodologies 17%, Agile Frameworks and Methodologies 20% and Business Analysis Frameworks 27%. PMI does not publish a pass mark: results are pass or fail with a rating for each domain from Above Target to Needs Improvement. Candidates need a secondary diploma and 23 hours of project management education.",
    rows: [
      { label: "Questions", value: "150 (135 scored)" },
      { label: "Time", value: "3 hours" },
      { label: "Domains", value: "Fundamentals 36%, Predictive 17%, Agile 20%, Business Analysis 27%" },
      { label: "Question types", value: "Multiple choice, multiple response, matching, hotspot, fill-in-the-blank" },
      { label: "Result", value: "Pass or fail, plus a rating per domain" },
      { label: "Eligibility", value: "Secondary diploma and 23 hours of project management education" },
      { label: "Given by", value: "PMI, at Pearson VUE test centers or online" },
    ],
    basedOn: "the PMI CAPM Examination Content Outline (2023, current in 2026)",
    source: { name: "PMI", url: "https://www.pmi.org/certifications/certified-associate-capm" },
  },
  crisc: {
    answer:
      "The CRISC (Certified in Risk and Information Systems Control) exam from ISACA has 150 multiple-choice questions in 4 hours, each with four options and one best answer, and no penalty for wrong answers. Scores are reported on a scale of 200 to 800, and 450 or higher passes. The exam content outline in force from November 3, 2025 covers four domains: Governance 26%, IT Risk Assessment 22%, Risk Response and Reporting 32% and Technology and Security 20%.",
    rows: [
      { label: "Questions", value: "150 multiple choice, four options, one best answer" },
      { label: "Time", value: "4 hours (240 minutes)" },
      { label: "Pass mark", value: "450 on a scale of 200 to 800" },
      { label: "Content", value: "Governance 26%, risk assessment 22%, risk response and reporting 32%, technology and security 20%" },
      { label: "Languages", value: "English, Spanish, Japanese" },
      { label: "Where", value: "PSI test center or remote proctoring" },
      { label: "Retakes", value: "Up to four attempts in 12 months, waits of 30, 90 and 90 days" },
      { label: "Experience", value: "3 years of IT risk and control work in at least two of the four domains, within 10 years of applying, no waivers" },
      { label: "Run by", value: "ISACA" },
    ],
    basedOn: "ISACA's CRISC exam content outline and its April 2025 announcement of the updated exam, ISACA's 2026 Exam Candidate Guide and the Get CRISC Certified page, checked November 2026",
    source: { name: "ISACA: CRISC exam content outline", url: "https://www.isaca.org/credentialing/crisc/crisc-exam-content-outline" },
  },
  cism: {
    answer:
      "The CISM (Certified Information Security Manager) exam from ISACA has 150 multiple-choice questions in 4 hours, each with four options and one best answer, and no penalty for wrong answers. Scores are reported on a scale of 200 to 800, and 450 or higher passes. The exam content outline in force from November 3, 2026 covers four domains: Information Security Governance 18%, Information Security Risk Management 20%, Information Security Program 33% and Incident Management 29%.",
    rows: [
      { label: "Questions", value: "150 multiple choice, four options, one best answer" },
      { label: "Time", value: "4 hours (240 minutes)" },
      { label: "Pass mark", value: "450 on a scale of 200 to 800" },
      { label: "Content", value: "Governance 18%, risk management 20%, security program 33%, incident management 29%" },
      { label: "Languages", value: "English, Chinese, Spanish, Japanese, French, German" },
      { label: "Where", value: "PSI test center or remote proctoring" },
      { label: "Retakes", value: "Up to four attempts in 12 months, waits of 30, 90 and 90 days" },
      { label: "Experience", value: "5 years of security management work in at least three of the four domains, within 10 years of applying" },
      { label: "Run by", value: "ISACA" },
    ],
    basedOn: "ISACA's CISM exam content outline and its September 2026 announcement of the updated exam, ISACA's 2026 Exam Candidate Guide and the Get CISM Certified page, checked November 2026",
    source: { name: "ISACA: CISM exam content outline", url: "https://www.isaca.org/credentialing/cism/cism-exam-content-outline" },
  },
  projectplus: {
    answer:
      "CompTIA Project+ (exam PK0-005, launched November 8, 2022) is CompTIA's entry-level project management certification for IT professionals. CompTIA's certification page gives a maximum of 90 multiple-choice and performance-based questions (the objectives document says up to 95) in 90 minutes, and the passing score is 710 on a scale of 100 to 900. The PK0-005 objectives cover four domains: Project Management Concepts 33%, Project Life Cycle Phases 30%, Tools and Documentation 19% and Basics of IT and Governance 18%, across both Waterfall and Agile methods. CompTIA recommends 6 to 12 months of hands-on experience managing projects in an IT environment, offers the exam in English, Japanese and Thai, and says the certification is good for life with no renewal.",
    rows: [
      { label: "Exam code", value: "PK0-005 (V5)" },
      { label: "Questions", value: "Up to 90, multiple choice and performance-based (the objectives say up to 95)" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "710 on a scale of 100 to 900" },
      { label: "Content", value: "Project management concepts 33%, life cycle phases 30%, tools and documentation 19%, IT and governance 18%" },
      { label: "Languages", value: "English, Japanese, Thai" },
      { label: "Experience", value: "6 to 12 months managing IT projects recommended; no prerequisites" },
      { label: "Valid for", value: "Life, no renewal" },
      { label: "Run by", value: "CompTIA" },
    ],
    basedOn: "the CompTIA Project+ PK0-005 exam objectives (document version 7.0), the Project+ certification page and CompTIA's December 2024 Project+ article, checked November 2026",
    source: { name: "CompTIA: Project+ certification", url: "https://www.comptia.org/en-us/certifications/project/" },
  },
  genaileader: {
    answer: "Google Cloud's Generative AI Leader exam has 50 to 60 multiple-choice questions in 90 minutes. Its four domains cover AI fundamentals, Google Cloud offerings, techniques to improve model output, and business strategy. Google reports pass or fail without publishing a numeric passing threshold. Tigertest provides 200 original questions in four nonoverlapping 50-question practice tests and reports raw scores.",
    rows: [
      { label: "Real exam", value: "50 to 60 questions, 90 minutes" },
      { label: "Practice bank", value: "200 original questions" },
      { label: "Practice tests", value: "4 nonoverlapping tests of 50" },
      { label: "Scoring", value: "Raw practice scores; no official conversion" },
      { label: "Training", value: "4 topic sets; saved progress" },
    ],
    basedOn: "the current Generative AI Leader exam guide and primary Google documentation, checked November 29, 2026",
    source: { name: "Google Cloud", url: "https://cloud.google.com/learn/certification/generative-ai-leader" },
  },
  gcdl: {
    answer:
      "The Google Cloud Digital Leader exam has 50 to 60 multiple choice and multiple select questions in 90 minutes and costs 99 USD. Google reports pass or fail and does not publish a passing score. The exam guide launched on August 12, 2026 weights Digital Transformation, Data Transformation, Innovating with AI, Modernize Infrastructure and Applications, and Trust and Security at about 18 percent each, and Scaling with Google Cloud Operations at about 10 percent.",
    rows: [
      { label: "Questions", value: "50 to 60" },
      { label: "Time", value: "90 minutes" },
      { label: "Passing score", value: "Pass or fail; no published cut score" },
      { label: "Fee", value: "99 USD" },
      { label: "Given by", value: "Google Cloud, online or at a test center" },
    ],
    basedOn: "the Cloud Digital Leader exam guide launched August 12, 2026",
    source: { name: "Google Cloud", url: "https://cloud.google.com/learn/certification/cloud-digital-leader" },
  },
  gcppde: {
    answer:
      "The Google Cloud Professional Data Engineer exam has 40 to 50 multiple choice and multiple select questions in 2 hours and costs 200 USD. Google reports pass or fail and does not publish a passing score. The exam guide weights Ingesting and processing the data at about 25 percent, Designing data processing systems at about 22 percent, Storing the data at about 20 percent, Maintaining and automating data workloads at about 18 percent, and Preparing and using data for analysis at about 15 percent. There are no case studies.",
    rows: [
      { label: "Questions", value: "40 to 50, multiple choice and multiple select" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "Pass or fail; no published cut score" },
      { label: "Fee", value: "200 USD" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Valid for", value: "2 years" },
      { label: "Given by", value: "Google Cloud, online or onsite proctored" },
    ],
    basedOn: "the Professional Data Engineer exam guide and certification page, checked November 2026",
    source: { name: "Google Cloud", url: "https://cloud.google.com/learn/certification/data-engineer" },
  },
  gcppca: {
    answer:
      "The Google Cloud Professional Cloud Architect exam has 50 to 60 multiple choice and multiple select questions in 2 hours and costs 200 USD. Each exam includes 2 case studies, and case study questions make up 20 to 30 percent of the exam. Google reports pass or fail and does not publish a passing score. The exam guide weights Designing and planning a cloud solution architecture at about 25 percent, Managing and provisioning a solution infrastructure and Designing for security and compliance at about 17.5 percent each, Analyzing and optimizing technical and business processes at about 15 percent, and Managing implementation and Ensuring solution and operations excellence at about 12.5 percent each.",
    rows: [
      { label: "Questions", value: "50 to 60, multiple choice and multiple select" },
      { label: "Time", value: "2 hours" },
      { label: "Case studies", value: "2 per exam, 20 to 30% of questions" },
      { label: "Passing score", value: "Pass or fail; no published cut score" },
      { label: "Fee", value: "200 USD" },
      { label: "Languages", value: "English, Japanese" },
      { label: "Valid for", value: "2 years" },
      { label: "Given by", value: "Google Cloud, online or at a test center" },
    ],
    basedOn: "the Professional Cloud Architect exam guide and certification page, checked November 2026",
    source: { name: "Google Cloud", url: "https://cloud.google.com/learn/certification/cloud-architect" },
  },
  ssccgl: {
    answer:
      "SSC CGL Tier 1 is a computer-based paper of 100 multiple-choice questions in 60 minutes, set by the Staff Selection Commission. It has four parts of 25 questions: General Intelligence and Reasoning, General Awareness, Quantitative Aptitude and English Comprehension. Each right answer earns 2 marks (200 in all) and each wrong answer loses 0.50 marks. Tier 1 is qualifying: candidates who clear the cut-off for their category go on to Tier 2, which decides the final merit.",
    rows: [
      { label: "Questions", value: "100 (25 per part)" },
      { label: "Time", value: "60 minutes, no sectional timing" },
      { label: "Marks", value: "2 per right answer, 200 in all" },
      { label: "Negative marking", value: "0.50 per wrong answer" },
      { label: "Parts", value: "Reasoning, General Awareness, Quantitative Aptitude, English" },
      { label: "Result", value: "Qualifying cut-off by category, then Tier 2" },
      { label: "Given by", value: "Staff Selection Commission, computer-based" },
    ],
    basedOn: "the SSC Combined Graduate Level Examination notice and Tier 1 syllabus",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in" },
  },
  rrbntpc: {
    answer:
      "RRB NTPC CBT 1 is the first-stage computer-based test for the Railway Recruitment Boards' Non-Technical Popular Categories posts, at both graduate and undergraduate level. It has 100 multiple-choice questions in 90 minutes: 40 on General Awareness, 30 on Mathematics and 30 on General Intelligence and Reasoning, with 1/3 mark deducted for each wrong answer. The minimum qualifying marks are 40 percent for UR and EWS, 30 percent for OBC and SC and 25 percent for ST; CBT 1 only shortlists candidates for CBT 2 on normalised marks and does not count in the final merit.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "90 minutes (120 for eligible PwBD with a scribe)" },
      { label: "Sections", value: "General Awareness 40, Mathematics 30, Reasoning 30" },
      { label: "Negative marking", value: "1/3 mark per wrong answer" },
      { label: "Qualifying marks", value: "UR and EWS 40%, OBC and SC 30%, ST 25%" },
      { label: "Next stage", value: "CBT 2, then a typing or aptitude test where the post needs one" },
      { label: "Given by", value: "Railway Recruitment Boards (RRBs)" },
    ],
    basedOn: "the RRB NTPC notices CEN 05/2024 and 06/2024, the same pattern as CEN 06/2025 and 07/2025",
    source: { name: "Railway Recruitment Boards", url: "https://www.rrbcdg.gov.in" },
  },
  ctet: {
    answer:
      "CTET Paper I is the Central Teacher Eligibility Test for teachers of Classes 1 to 5, conducted by CBSE. It has 150 one-mark multiple-choice questions in 2 hours 30 minutes, in five sections of 30: Child Development and Pedagogy, Language I, Language II, Mathematics and Environmental Studies, with half of each subject section on pedagogy. There is no negative marking. General candidates qualify with 60 percent (90 of 150); recruiters may give reserved categories a concession, usually to 55 percent, and the certificate is valid for life.",
    rows: [
      { label: "Questions", value: "150 MCQs, 1 mark each" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Sections", value: "CDP, Language I, Language II, Maths, EVS (30 each)" },
      { label: "Negative marking", value: "None" },
      { label: "Qualifying mark", value: "60% (90/150); recruiters may give reserved categories a concession, usually to 55%" },
      { label: "Mode", value: "Pen and paper (OMR) in recent sessions" },
      { label: "Certificate", value: "Valid for life" },
      { label: "Conducted by", value: "CBSE, usually twice a year" },
    ],
    basedOn: "the CBSE CTET information bulletin and Paper I syllabus, checked October 2026",
    source: { name: "CBSE CTET", url: "https://ctet.nic.in/" },
  },
  ibpspo: {
    answer:
      "The IBPS PO Preliminary Examination is one online objective paper of 100 questions in 60 minutes, with each section timed separately: English Language 30 questions in 20 minutes, Quantitative Aptitude 35 in 20 minutes and Reasoning Ability 35 in 20 minutes. Each question carries one mark and a quarter of a mark is deducted for every wrong answer. IBPS sets sectional and overall cutoffs for each category every year; Prelims is qualifying for the Mains and its marks do not count in the final merit list.",
    rows: [
      { label: "Questions", value: "100, five options each" },
      { label: "Time", value: "60 minutes, 20 per section" },
      { label: "Sections", value: "English 30, Quantitative Aptitude 35, Reasoning Ability 35" },
      { label: "Marks", value: "1 per question, 100 in all" },
      { label: "Negative marking", value: "1/4 mark per wrong answer" },
      { label: "Result", value: "Sectional and overall cutoffs by category, then the Mains" },
      { label: "Given by", value: "Institute of Banking Personnel Selection (IBPS), online" },
    ],
    basedOn: "the IBPS CRP PO/MT notification and Preliminary Examination pattern",
    source: { name: "IBPS", url: "https://www.ibps.in" },
  },
  rrbgroupd: {
    answer:
      "The RRB Group D exam is the Computer Based Test that the Railway Recruitment Boards hold for Level 1 posts such as Track Maintainer Grade IV and Assistant (Points). It has 100 multiple-choice questions in 90 minutes: 25 on Mathematics, 30 on General Intelligence and Reasoning, 25 on General Science and 20 on General Awareness and Current Affairs, with 1/3 mark deducted for each wrong answer. The minimum qualifying marks are 40 percent for UR and EWS and 30 percent for OBC, SC and ST; candidates are then called to the Physical Efficiency Test on normalised marks.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "90 minutes (120 for eligible PwBD with a scribe)" },
      { label: "Sections", value: "Maths 25, Reasoning 30, General Science 25, General Awareness 20" },
      { label: "Negative marking", value: "1/3 mark per wrong answer" },
      { label: "Qualifying marks", value: "UR and EWS 40%, OBC, SC and ST 30%" },
      { label: "Next stages", value: "Physical Efficiency Test, document verification, medical" },
      { label: "Given by", value: "Railway Recruitment Boards (RRBs)" },
    ],
    basedOn: "the RRB Level 1 notice CEN 09/2025 (updated 30 January 2026), the same pattern as CEN 08/2024",
    source: { name: "Railway Recruitment Boards", url: "https://www.rrbcdg.gov.in" },
  },

  sscgd: {
    answer:
      "The SSC GD Constable Computer Based Examination (CBE) is the first stage of the Staff Selection Commission's recruitment of Constables (GD) in the Central Armed Police Forces (BSF, CISF, CRPF, SSB, ITBP) and the SSF, and Riflemen (GD) in the Assam Rifles. It has 80 multiple-choice questions in 60 minutes, in four parts of 20: General Intelligence and Reasoning, General Knowledge and General Awareness, Elementary Mathematics, and English or Hindi, at matriculation level. Each right answer earns 2 marks (160 in all) and each wrong answer loses 0.25 marks. Candidates who qualify go on to the Physical Efficiency Test and Physical Standard Test, a medical examination and document verification.",
    rows: [
      { label: "Questions", value: "80 (20 per part)" },
      { label: "Time", value: "60 minutes, no sectional timing" },
      { label: "Marks", value: "2 per right answer, 160 in all" },
      { label: "Negative marking", value: "0.25 per wrong answer" },
      { label: "Parts", value: "Reasoning, General Knowledge, Elementary Mathematics, English or Hindi" },
      { label: "Minimum qualifying marks", value: "UR 30%, OBC and EWS 25%, all other categories 20%" },
      { label: "Calculator", value: "Not allowed" },
      { label: "Next stages", value: "PET and PST, medical examination, document verification" },
      { label: "Given by", value: "Staff Selection Commission, computer-based, in English, Hindi and 13 regional languages" },
    ],
    basedOn: "the SSC Constable (GD) in CAPFs and SSF, and Rifleman (GD) in Assam Rifles Examination notice (2026 cycle, 1 December 2025)",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in" },
    tigertest:
      "Tigertest has two full SSC GD mock tests of 80 questions in 60 minutes and eight topic drills, two for each part. It is free to start with no account required; scores are percent correct, with negative marking explained rather than applied. Part D is practised in English.",
  },

  sscchsl: {
    answer:
      "SSC CHSL Tier 1 is a computer-based paper of 100 multiple-choice questions in 60 minutes, set by the Staff Selection Commission for LDC, JSA and Data Entry Operator posts. It has four parts of 25 questions: English Language, General Intelligence, Quantitative Aptitude and General Awareness, and the 2026 notice gives each part a sectional timer of 15 minutes. Each right answer earns 2 marks (200 in all) and each wrong answer loses 0.50 marks. Tier 1 is a qualifying stage: candidates who clear the category cut-off go on to Tier 2, which decides the final merit.",
    rows: [
      { label: "Questions", value: "100 (25 per part)" },
      { label: "Time", value: "60 minutes, 15 per part (sectional timer)" },
      { label: "Marks", value: "2 per right answer, 200 in all" },
      { label: "Negative marking", value: "0.50 per wrong answer" },
      { label: "Parts", value: "English, General Intelligence, Quantitative Aptitude, General Awareness" },
      { label: "Minimum qualifying marks", value: "UR 30%, OBC/EWS 25%, others 20% (2026 notice)" },
      { label: "Given by", value: "Staff Selection Commission, computer-based" },
    ],
    basedOn: "the SSC Combined Higher Secondary (10+2) Level Examination, 2026 notice and Tier 1 syllabus",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in" },
  },
  sscmts: {
    answer:
      "The SSC MTS and Havaldar exam is a computer-based test of 90 multiple-choice questions worth 270 marks, set by the Staff Selection Commission and taken in two sessions of 45 minutes each. Session 1 has 20 Numerical and Mathematical Ability and 20 Reasoning questions with no negative marking. Session 2 has 25 General Awareness and 25 English questions, and each wrong answer there loses 1 mark. Every question carries 3 marks and both sessions are compulsory; Havaldar candidates also take a walking test and physical measurements.",
    rows: [
      { label: "Questions", value: "90 (40 in Session 1, 50 in Session 2)" },
      { label: "Time", value: "Two sessions of 45 minutes" },
      { label: "Marks", value: "3 per right answer, 270 in all" },
      { label: "Negative marking", value: "None in Session 1; 1 mark per wrong answer in Session 2" },
      { label: "Session 1", value: "Maths 20, Reasoning 20" },
      { label: "Session 2", value: "General Awareness 25, English 25" },
      { label: "Qualifying marks", value: "30% UR, 25% OBC/EWS, 20% others, in each session" },
      { label: "Given by", value: "Staff Selection Commission, computer-based" },
    ],
    basedOn: "the SSC Multi-Tasking (Non-Technical) Staff and Havaldar Examination, 2025 notice (26 June 2025), paragraphs 14 and 18",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_mts_2025.pdf" },
  },

  uppolice: {
    answer:
      "The UP Police Constable written exam is set by the Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB) for Constable Civil Police and equivalent posts. It has 150 objective questions worth 2 marks each, 300 marks in all, in 2 hours: General Knowledge 38, General Hindi 37, Numerical and Mental Ability 38, and Mental Aptitude, IQ and Reasoning 37. Guides disagree on negative marking (0.5 or 0.25 mark per wrong answer, or none); check the notification. The latest recruitment, Advt. 07/2025 for 32,679 posts, held its written exam on 8 to 10 June 2026; candidates who clear it go on to document verification and physical tests.",
    rows: [
      { label: "Questions", value: "150 objective (2 marks each, 300 marks)" },
      { label: "Time", value: "2 hours" },
      { label: "Subjects", value: "GK 38, General Hindi 37, Numerical Ability 38, Reasoning 37" },
      { label: "Negative marking", value: "Not confirmed: guides report 0.5, 0.25 or none; check your notice" },
      { label: "Latest exam", value: "8 to 10 June 2026 (Advt. 07/2025, 32,679 posts)" },
      { label: "Next stages", value: "Document verification and physical tests" },
      { label: "Given by", value: "UP Police Recruitment and Promotion Board (UPPRPB)" },
    ],
    basedOn: "the UPPRPB constable recruitment of 2025 (Advt. 07/2025) as reported by exam guides, checked October 2026",
    source: { name: "UP Police Recruitment and Promotion Board", url: "https://uppbpb.gov.in" },
  },

  ibpsclerk: {
    answer:
      "The IBPS Clerk Preliminary Examination is one online objective paper of 100 questions in 60 minutes, with each section timed separately: English Language 30 questions in 20 minutes, Numerical Ability 35 in 20 minutes and Reasoning Ability 35 in 20 minutes. Each question carries one mark and a quarter of a mark is deducted for every wrong answer. Candidates must clear a cutoff set by IBPS in each of the three tests (past cutoffs have differed by state and category); Prelims is qualifying for the Mains, and only Mains marks count in the final merit list. The 2026 Prelims (CRP CSA-XVI) was scheduled for October 2026.",
    rows: [
      { label: "Questions", value: "100 (five options each in past papers)" },
      { label: "Time", value: "60 minutes, 20 per section" },
      { label: "Sections", value: "English 30, Numerical Ability 35, Reasoning Ability 35" },
      { label: "Marks", value: "1 per question, 100 in all" },
      { label: "Negative marking", value: "1/4 mark per wrong answer" },
      { label: "Result", value: "A cutoff in each test, set by IBPS, then the Mains" },
      { label: "Given by", value: "Institute of Banking Personnel Selection (IBPS), online" },
      { label: "Medium", value: "English test in English; the others in English, Hindi or a regional language by state" },
    ],
    basedOn: "the IBPS CRP CSA-XVI (Customer Service Associate) notification of 1 August 2026, section D (Structure of Examination) and E (Penalty for Wrong Answers)",
    source: { name: "IBPS", url: "https://www.ibps.in" },
  },

  jnvst: {
    answer:
      "The JNVST (Jawahar Navodaya Vidyalaya Selection Test) Class VI is Navodaya Vidyalaya Samiti's entrance test for Class 5 students seeking a Class 6 seat at the Jawahar Navodaya Vidyalaya of their district. Under the JNVST 2027 prospectus it has 80 multiple-choice questions for 100 marks in 2 hours: Mental Ability 20 and Environmental Studies 20, Arithmetic 20 and Language 20 (four reading passages), with 1.25 marks per right answer and no negative marking. Candidates need at least 14 marks in Mental Ability and EVS, 7 in Arithmetic and 7 in Language; seats are then filled on merit district by district, with at least 75 percent for rural candidates and at least one third for girls.",
    rows: [
      { label: "Questions", value: "80 multiple choice, 100 marks" },
      { label: "Time", value: "2 hours, no break (40 minutes extra for Divyang students)" },
      { label: "Sections", value: "Mental Ability 20 and EVS 20, Arithmetic 20, Language 20" },
      { label: "Marking", value: "1.25 marks per right answer, no negative marking" },
      { label: "Qualifying marks", value: "14 in Mental Ability and EVS, 7 in Arithmetic, 7 in Language" },
      { label: "Who can take it", value: "Class 5 students in the district, once only; birth dates set in each year's prospectus" },
      { label: "Given by", value: "Navodaya Vidyalaya Samiti (NVS)" },
    ],
    basedOn: "the JNVST 2027 prospectus (Class VI admission 2027-28, test on 28 November 2026)",
    source: { name: "Navodaya Vidyalaya Samiti", url: "https://navodaya.gov.in" },
  },
  jambeng: {
    answer:
      "Use of English is the compulsory subject of the JAMB Unified Tertiary Matriculation Examination (UTME), the computer-based test for admission to Nigerian universities, polytechnics and colleges of education. The UTME is 180 objective questions in 2 hours across four subjects: Use of English has 60 questions and each of the other three subjects 40. Each subject is scored out of 100, so the total is out of 400. The syllabus has three sections: Comprehension and Summary (including a cloze passage and a prescribed reading text that changes by cycle), Lexis and Structure, and Oral Forms. JAMB set minimum scores of 150 for universities and 100 for polytechnics and colleges of education for 2026 admissions; institutions and courses set their own, usually higher, cut-off marks.",
    rows: [
      { label: "Questions", value: "60 in Use of English (180 in the whole UTME)" },
      { label: "Time", value: "2 hours for all four subjects" },
      { label: "Format", value: "Computer-based, objective (multiple choice)" },
      { label: "Sections", value: "Comprehension and Summary, Lexis and Structure, Oral Forms" },
      { label: "Score", value: "Out of 100 per subject, 400 in all" },
      { label: "2026 minimum score", value: "150 universities, 100 polytechnics and colleges of education" },
      { label: "Run by", value: "Joint Admissions and Matriculation Board (JAMB)" },
    ],
    basedOn: "the JAMB website and widely reproduced UTME syllabus guides, checked October 2026. Section question counts are guides' figures, not JAMB's",
    source: { name: "JAMB", url: "https://www.jamb.gov.ng" },
  },
  appsych: {
    answer:
      "The AP Psychology Exam is a fully digital, 2 hour 40 minute exam from the College Board, redesigned for 2024-25. Section I has 75 multiple-choice questions with four choices in 90 minutes (66.7% of the score); Section II has 2 free-response questions in 70 minutes (33.3%): an Article Analysis Question and an Evidence-Based Question. Each of the five units is 15% to 25% of the multiple-choice section. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "75 questions, 90 minutes, 66.7% of score" },
      { label: "Free response", value: "2 questions, 70 minutes, 33.3% of score" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Units", value: "5, each 15% to 25% of the multiple choice" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP Psychology exam page and course overview",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-psychology/exam" },
    tigertest:
      "Tigertest has two full 75-question AP Psychology multiple-choice sections and six drills, one per unit plus research methods and data, all free with no account required. The free-response section is not included.",
  },
  pkdrive: {
    answer:
      "There is no single national driving test in Pakistan. Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan and the Islamabad Capital Territory each issue licences and run their own tests, and every province recognises the others' licences. Under the Motor Vehicles Ordinance you must be at least 18 for a private car licence (21 to drive for pay), hold a CNIC and pass an eyesight check. You start on a learner permit, driving only with a licensed driver beside you, then take a sign test (Punjab's computer e-sign test, or a theory and sign test elsewhere) and a practical road test. The question count, pass mark and waiting period are set by each licensing authority and are not published as one national rule.",
    rows: [
      { label: "Run by", value: "Provincial and ICT licensing authorities" },
      { label: "Parts", value: "Learner permit, sign or theory test, road test" },
      { label: "Sign test format", value: "Set by each authority (Punjab e-sign test reported as about 10 questions)" },
      { label: "Pass mark", value: "Set by each authority, not published nationally" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 80% target" },
      { label: "Minimum age (car)", value: "18" },
      { label: "Also required", value: "CNIC, proof of residence, eyesight check" },
      { label: "Study material", value: "Traffic signs, the Tenth Schedule driving regulations and the Highway Code (Motor Vehicles Ordinance, Third Schedule)" },
    ],
    basedOn: "Provincial Motor Vehicles Ordinance 1965 (Punjab Transport Department copy amended to November 2023: section 4, Third, Tenth and Eleventh Schedules), road signs in Pakistan and provincial licensing guidance, checked November 2026",
    source: { name: "Punjab Driving License Information Management System (DLIMS)", url: "https://dlims.punjab.gov.pk/" },
  },
  esdgt: {
    answer:
      "The DGT theory exam (examen teórico) is the first test for the Spanish car licence, the permiso B. It has 30 multiple-choice questions with three options each, you have 30 minutes, and you pass with no more than three mistakes, so 27 correct answers. For the permiso B it is offered in Spanish, the co-official languages (Catalan, Basque, Galician, Valencian), English, French and German, and in an Easy Read version. You can sit it from three months before you turn 18, the minimum age for the licence, and a pass is kept for two years while you take the practical driving test. Questions cover the Reglamento General de Circulación: signs, priority, speed limits, overtaking, parking, lights, alcohol, safety equipment and what to do after a crash.",
    rows: [
      { label: "Run by", value: "DGT (Dirección General de Tráfico), provincial traffic offices" },
      { label: "Questions", value: "30, multiple choice, three options each" },
      { label: "Time", value: "30 minutes" },
      { label: "Pass mark", value: "At most 3 mistakes (27 of 30)" },
      { label: "Languages", value: "Spanish, co-official languages, English, French, German" },
      { label: "Minimum age (permiso B)", value: "18 (first exam up to three months before)" },
      { label: "Pass kept for", value: "Two years" },
      { label: "Tigertest mock tests", value: "6 x 30 questions, 27 to pass" },
    ],
    basedOn: "Reglamento General de Circulación (consolidated with RD 518/2026, in force 1 October 2026), Reglamento General de Conductores and DGT guidance on the theory exam, checked November 2026",
    source: { name: "DGT: requirements, preparation and taking the exam", url: "https://www.dgt.es/nuestros-servicios/permisos-de-conducir/obtener-un-nuevo-permiso-de-conducir/requisitos-preparacion-y-presentacion-a-examen/" },
  },
  ptimt: {
    answer:
      "Portugal's driving theory exam, the exame de código, is set by the IMT (Instituto da Mobilidade e dos Transportes) and taken on a computer at an exam centre after enrolling at a driving school. For a category B car licence it has 30 multiple-choice questions on the rules common to all vehicles, with 30 minutes to answer, and you pass with at least 27 correct. Many questions show a photo or drawing of a traffic situation. The test is in Portuguese; a candidate without enough Portuguese can ask the IMT for a translated test (open to every licence category since Decree-Law 114/2026 of June 2026), a request usually made through the driving school. A pass is valid for one year, during which you must pass the practical driving test. The minimum age for a category B licence is 18.",
    rows: [
      { label: "Set by", value: "IMT (Instituto da Mobilidade e dos Transportes)" },
      { label: "Questions", value: "30 multiple choice (category B)" },
      { label: "Time", value: "30 minutes" },
      { label: "Pass mark", value: "27 of 30 (90%)" },
      { label: "Language", value: "Portuguese; a translated test (including English) on request" },
      { label: "Theory pass valid", value: "1 year" },
      { label: "Minimum age (car)", value: "18" },
      { label: "Tigertest mock tests", value: "6 x 30 questions, 27 to pass" },
    ],
    basedOn: "Regulamento da Habilitação Legal para Conduzir (Decreto-Lei 138/2012, art. 44 as amended by Decreto-Lei 114/2026), arts. 43, 44, 46 and 47, and the Código da Estrada as amended to Lei 24/2025, checked November 2026",
    source: { name: "IMT, carta de condução", url: "https://www.imt-ip.pt/pt/condutores/carta-de-conducao" },
  },
  bedriving: {
    answer:
      "The Belgian theory exam for a category B (car) licence is taken at an approved exam centre in Flanders, Wallonia or Brussels. It has 50 multiple-choice questions on a screen. You start with 50 points and need at least 41 to pass: a wrong or unanswered question costs 1 point, and a wrong answer on a serious-fault question (a third- or fourth-degree offence or a speed limit) costs 5. You must be at least 17, and a pass is valid for three years. In Flanders the exam is in Dutch with an optional English audio translation; in Wallonia it is in French, with English by appointment at two centres; in Brussels it is in French or Dutch with an interpreter for English. After two consecutive failures you must take 12 hours of theory lessons at a driving school (Flanders and Brussels; guides say the same for Wallonia).",
    rows: [
      { label: "Run by", value: "Approved exam centres in Flanders, Wallonia and Brussels" },
      { label: "Questions", value: "50 multiple choice" },
      { label: "Pass mark", value: "41 of 50 points" },
      { label: "Serious fault", value: "Costs 5 points (third/fourth-degree offences and speed limits)" },
      { label: "Time", value: "Up to 15 seconds per question (Flanders, Brussels); about 30 minutes in Brussels" },
      { label: "In English", value: "Audio translation (Flanders), by appointment (Wallonia), interpreter (Brussels)" },
      { label: "Minimum age", value: "17" },
      { label: "Pass valid for", value: "3 years" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 41 to pass" },
    ],
    basedOn: "Vlaanderen.be and Wallonie.be theory exam pages, the Brussels Mobility exam page (be.brussels), and the Belgian Highway Code (Royal Decree of 1 December 1975), checked November 2026",
    source: { name: "Vlaanderen.be: theory exam for licence B", url: "https://www.vlaanderen.be/rijbewijs-b/theorie-examen-voor-rijbewijs-b" },
  },
  dkteori: {
    answer:
      "The Danish theory test (teoriprøve) for a category B car licence is run by Færdselsstyrelsen, the Danish Road Traffic Authority, at its own test centres. It lasts 25 minutes and you may make at most five errors; an unanswered question counts as an error. You choose a digital test on a touch screen, where you can go back and have questions read aloud, or an analogue test with a paper answer sheet. Each question shows a picture of a traffic situation and you pick the correct answer or answers. Questions are drawn at random from the category B teaching plan. Besides Danish, the test is offered in English (digital or analogue, at every test centre, no interpreter), German, Faroese and Greenlandic. You take it after the theory lessons and closed-track lessons, from 16 years and 11 months, and a pass is valid for 18 months.",
    rows: [
      { label: "Run by", value: "Færdselsstyrelsen (Danish Road Traffic Authority)" },
      { label: "Time", value: "25 minutes" },
      { label: "Pass rule", value: "At most 5 errors (official practice test: 20 of 25)" },
      { label: "Format", value: "Picture-based, one or more correct answers; digital or analogue" },
      { label: "Languages", value: "Danish, English, German, Faroese, Greenlandic" },
      { label: "Tigertest mock tests", value: "8 x 25 questions, 20 to pass" },
      { label: "Earliest test", value: "16 years 11 months (licence at 17)" },
      { label: "Pass valid for", value: "18 months" },
    ],
    basedOn: "Færdselsstyrelsen's driving licence guide and published randomisation key for the digital test, and the category B teaching plan (undervisningsplan, version 1.1, May 2026, in use from 1 July 2026), checked November 2026",
    source: { name: "Færdselsstyrelsen: Tag kørekort til bil", url: "https://www.fstyr.dk/privat/koerekort/dit-foerste-koerekort/tag-koerekort-saadan-goer-du" },
  },
  setrafik: {
    answer:
      "The knowledge test (kunskapsprov) for a Swedish category B licence is run by Trafikverket at its test centres on a touch screen. It has 70 multiple-choice questions with one correct answer each and lasts 50 minutes. Five questions are unscored trial questions, so the maximum is 65 points, and you need 52 points to pass. It covers traffic rules, traffic safety, vehicle knowledge and handling, the environment and personal prerequisites. It is offered in Swedish (with audio) and in 15 other languages, including British English. To take it you need a learner's permit and both parts of the risk education. From 19 August 2026, a pass is valid for one year, during which you must pass the driving test.",
    rows: [
      { label: "Run by", value: "Trafikverket (Swedish Transport Administration)" },
      { label: "Questions", value: "70 (65 scored, 5 unscored trial questions)" },
      { label: "Time", value: "50 minutes (75 with approved extra time)" },
      { label: "Pass mark", value: "52 of 65 points (80%)" },
      { label: "Languages", value: "Swedish plus 15 others, including British English" },
      { label: "Before the test", value: "Learner's permit and both parts of the risk education" },
      { label: "Pass valid for", value: "One year (passes from 19 August 2026)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 80% target" },
    ],
    basedOn: "Trafikverket's Kunskapsprov B and Teoriprovet på annat språk pages, Swedish traffic rules (Trafikförordningen) and Transportstyrelsen guidance, checked November 2026",
    source: { name: "Trafikverket: Kunskapsprov B", url: "https://www.trafikverket.se/korkort/korkortsprov/personbil-och-latt-lastbil/kunskapsprov-b/" },
  },
  semoto: {
    answer:
      "The knowledge test (kunskapsprov) for a Swedish motorcycle licence, categories A1, A2 and A, is run by Trafikverket at its test centres on a computer. It has 70 multiple-choice questions with one correct answer each and lasts 50 minutes. Five questions are unscored trial questions, so the maximum is 65 points, and you need 52 points to pass (80%). It covers vehicle knowledge and handling, the environment, traffic safety, traffic rules and personal prerequisites. The questions can be heard in Swedish through headphones; Trafikverket's motorcycle page names no English version, but extended time, an oral test or a test with an interpreter can be applied for. Both parts of the motorcycle risk training must be completed and valid on the day. Age limits are 16 for A1, 18 for A2 and 24 for A, or 20 after two years with A2.",
    rows: [
      { label: "Run by", value: "Trafikverket (Swedish Transport Administration)" },
      { label: "Questions", value: "70 (65 scored, 5 unscored trial questions)" },
      { label: "Time", value: "50 minutes" },
      { label: "Pass mark", value: "52 of 65 points (80%)" },
      { label: "Language", value: "Swedish, with audio; interpreter on application" },
      { label: "Categories", value: "A1 (from 16), A2 (from 18), A (from 24, or 20 after 2 years of A2)" },
      { label: "Before the test", value: "Both parts of the motorcycle risk training" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Swedish, 80% target" },
    ],
    basedOn: "Trafikverket's Motorcykel test page, Transportstyrelsen's A1, A2 and A licence pages, the Traffic Ordinance (trafikförordningen 1998:1276) and the course plan TSFS 2011:19, checked November 2026",
    source: { name: "Trafikverket: driving tests for motorcycle", url: "https://www.trafikverket.se/korkort/korkortsprov/motorcykel/" },
  },
  sejakt: {
    answer:
      "The theory test of the Swedish hunting licence (jägarexamen) has 70 multiple-choice questions to be answered in at most 60 minutes, and you need at least 60 correct to pass. Each question has four options with one correct answer, sometimes with a picture. Naturvårdsverket, the Swedish Environmental Protection Agency, is responsible for the test, which you take in an app on your own phone or tablet in front of an approved test supervisor (provledare), often through a hunting organisation. You first see a preliminary result, which the supervisor then approves. The test is in Swedish and can be switched to English in the app, and the questions can be read aloud. Naturvårdsverket may add up to three unscored test questions and does not publish the questions. You must pass the theory test before the practical shooting tests for shotgun and rifle, and jägarexamen is required before you can get a licence for a hunting weapon.",
    rows: [
      { label: "Run by", value: "Naturvårdsverket (Swedish Environmental Protection Agency), through approved test supervisors" },
      { label: "Questions", value: "70, four options each, plus up to 3 unscored" },
      { label: "Time", value: "At most 60 minutes" },
      { label: "Pass mark", value: "At least 60 of 70 correct" },
      { label: "Format", value: "App on your own phone or tablet, before a provledare" },
      { label: "Languages", value: "Swedish or English, with audio" },
      { label: "Afterwards", value: "Practical shooting tests (shotgun, rifle, big game)" },
      { label: "Tigertest mock tests", value: "3 x 70 questions in Swedish, 60 to pass" },
    ],
    basedOn: "Naturvårdsverket's regulations on jägarexamen (NFS 2015:10 as amended by NFS 2019:8), its theory test page and the 2020 kompetensbeskrivning, checked November 2026",
    source: { name: "Naturvårdsverket: theory test for jägarexamen", url: "https://www.naturvardsverket.se/amnesomraden/jakt-och-vilt/for-jagare/teoriprov-jagarexamen/" },
  },
  semedb: {
    answer:
      "Since 6 June 2026, applicants for Swedish citizenship aged 16 to 66 must show knowledge of Swedish society. Those who cannot show it with grades from Swedish schooling can take the citizenship test in civics (medborgarskapsprovet i samhällskunskap), run by the Swedish Council for Higher Education (UHR) under Ordinance (2026:451); only people sent a letter by the Swedish Migration Agency can register. The test is in Swedish, on paper, with four options per question and one right answer. At the first sitting on 15 August 2026 there were, per press reports, 60 questions in 90 minutes, of which 40 were scored, and 28 of 40 (70%) was needed to pass; about eight in ten passed. UHR has not yet announced the length or time of the next sitting, planned for April to May 2027. The test is based on UHR's free study material Sverige i fokus, written with the Swedish National Agency for Education. A separate Swedish-language test is to follow later.",
    rows: [
      { label: "Run by", value: "UHR (Swedish Council for Higher Education)" },
      { label: "Who takes it", value: "Citizenship applicants aged 16 to 66, on a letter from Migrationsverket" },
      { label: "Questions", value: "60 multiple choice, 40 scored (August 2026, per press reports)" },
      { label: "Pass mark", value: "28 of 40 scored questions, 70% (August 2026)" },
      { label: "Time", value: "90 minutes (August 2026)" },
      { label: "Format and language", value: "On paper, in Swedish, four options, one right" },
      { label: "Study material", value: "Sverige i fokus (UHR and Skolverket)" },
      { label: "Tigertest mock tests", value: "3 x 60 questions in Swedish, 70% target" },
    ],
    basedOn: "UHR's citizenship test pages, the study material Sverige i fokus (corrected 10 August 2026), Ordinance (2026:451) on citizenship tests, Migrationsverket's notices of 6 May and 30 September 2026 and press reports of the 15 August 2026 sitting, checked November 2026",
    source: { name: "UHR: About the citizenship test (in Swedish)", url: "https://www.uhr.se/medborgarskapsprovet/om-medborgarskapsprovet/" },
  },
  dkmoto: {
    answer:
      "The Danish theory test (teoriprøve) for a motorcycle licence, categories A1, A2 and A, is run by Færdselsstyrelsen, the Danish Road Traffic Authority, under the same rules as the car test. It lasts about half an hour and you may make at most five errors; an unanswered question counts as an error. On the digital test, held on a touch screen, each question shows a computer-generated picture of a traffic situation and you pick the correct answer or answers. Questions are drawn at random from the teaching plan for motorcycles. Digital theory tests in Danish and English run at all of Færdselsstyrelsen's digital test sites; German only in Aabenraa. You take it after lessons with an approved motorcycle instructor. A1 can be issued from 18, A2 from 20 and A from 24, or from 22 after two years with A2.",
    rows: [
      { label: "Run by", value: "Færdselsstyrelsen (Danish Road Traffic Authority)" },
      { label: "Time", value: "About half an hour" },
      { label: "Pass rule", value: "At most 5 errors (guides: 25 questions, so 20 right)" },
      { label: "Format", value: "Picture-based, one or more correct answers" },
      { label: "Languages", value: "Danish and English at every digital site; German in Aabenraa" },
      { label: "Tigertest mock tests", value: "8 x 25 questions, 20 to pass" },
      { label: "Licence ages", value: "A1 from 18, A2 from 20, A from 24 (22 after 2 years of A2)" },
    ],
    basedOn: "Færdselsstyrelsen's pages on digital theory tests and its published randomisation key for the digital category A test, and the teaching plan for categories AM, A1, A2 and A (undervisningsplan, version 1.0 2026, in use from 1 July 2026), checked November 2026",
    source: { name: "Færdselsstyrelsen: Hvor kan jeg tage en teoriprøve?", url: "https://www.fstyr.dk/erhverv/koereskoler-og-koerelaerere/digitale-teoriproever" },
  },
  dktruck: {
    answer:
      "The Danish theory test (teoriprøve) for a lorry licence, category C, is run by Færdselsstyrelsen, the Danish Road Traffic Authority. You may make at most five errors; an unanswered question counts as an error. On the digital test each question shows a picture or video of a traffic situation and you pick the correct answer or answers. Questions are drawn at random from the teaching plan for categories C and D, weighted by Færdselsstyrelsen's published key: about a third on the lorry itself (brakes, steering, lights, mirrors, tachograph), with driving and rest times, weights, widths and loads, and driving a lorry in traffic. Digital theory tests in English are offered for category C at every digital test site, as well as in Danish. You take it after lessons with an approved driving instructor; a category C licence can normally be issued from 21. Category CE has its own theory test with its own key.",
    rows: [
      { label: "Run by", value: "Færdselsstyrelsen (Danish Road Traffic Authority)" },
      { label: "Pass rule", value: "At most 5 errors (guides: 25 questions, so 20 right)" },
      { label: "Format", value: "Picture or video based, one or more correct answers" },
      { label: "Languages", value: "Danish and English at every digital site; German in Aabenraa" },
      { label: "Weighting", value: "Vehicle 32%, traffic 28%, rules 16%, others 4 to 8%" },
      { label: "Tigertest mock tests", value: "8 x 25 questions, 20 to pass" },
      { label: "Licence age", value: "Category C normally from 21" },
    ],
    basedOn: "Færdselsstyrelsen's pages on digital theory tests and its published randomisation key for the digital category C test, and the teaching plans for categories C and D and for CE (version 1.0 2026, FS 16.01.2026), checked November 2026",
    source: { name: "Færdselsstyrelsen: Hvor kan jeg tage en teoriprøve?", url: "https://www.fstyr.dk/erhverv/koereskoler-og-koerelaerere/digitale-teoriproever" },
  },
  itcils: {
    answer:
      "CILS B1 Cittadinanza is the Italian language certificate of the Centro CILS at the Università per Stranieri di Siena for people applying for Italian citizenship by marriage or residence, who must show Italian at B1 of the CEFR under article 9.1 of Law 91/1992. It tests four skills, each scored out of 12: listening (two tasks, about 30 minutes), reading comprehension and grammar (two tasks, 40 minutes), writing (one email of 80 to 120 words, 40 minutes) and speaking (about 10 minutes with an examiner). Every skill must be passed, the certificate is valid only for the citizenship application, and a failed skill cannot be carried over: the whole exam is taken again.",
    rows: [
      { label: "Skills", value: "Listening, reading and grammar, writing, speaking" },
      { label: "Score", value: "12 points per skill, every skill must be passed" },
      { label: "Reading and grammar", value: "2 tasks (true/false, multiple-choice cloze), 40 minutes" },
      { label: "Writing", value: "1 email of 80 to 120 words, 40 minutes" },
      { label: "Speaking", value: "About 10 minutes with an examiner" },
      { label: "Valid for", value: "Italian citizenship applications only" },
      { label: "If you fail a skill", value: "You retake the whole exam" },
      { label: "Run by", value: "Centro CILS, Università per Stranieri di Siena" },
    ],
    basedOn: "The Centro CILS (Università per Stranieri di Siena) B1 Cittadinanza page, syllabus and scoring criteria, and Law 91/1992 art. 9.1, checked November 2026",
    source: { name: "Centro CILS: Prove Liv. B1 c (B1 Cittadinanza)", url: "https://cils.unistrasi.it/1/89/382/Prove_Liv._B1_c.htm" },
  },
  itceli: {
    answer:
      "CELI 2 is the B1 Italian certificate of the CVCL at the Università per Stranieri di Perugia, for adults who can manage everyday social and working situations in Italian. The written part (reading, writing and listening, 120 points) needs 72 to pass and the oral, a role-play and a picture description of about 10 to 12 minutes, has its own minimum; results are graded A, B or C to pass and D or E to fail. A citizenship version, CELI 2 i cittadinanza, meets the B1 language requirement for Italian citizenship.",
    rows: [
      { label: "Level", value: "CEFR B1" },
      { label: "Written part", value: "Reading, writing, listening; 120 points, 72 to pass" },
      { label: "Oral part", value: "Role-play and picture description, about 10 to 12 minutes" },
      { label: "Results", value: "A, B, C pass; D, E fail" },
      { label: "Citizenship version", value: "CELI 2 i cittadinanza (B1), Italian centres only" },
      { label: "Sessions", value: "CELI 2: March, June and November; CELI 2 i: several a year" },
      { label: "Validity", value: "No expiry" },
      { label: "Run by", value: "CVCL, Università per Stranieri di Perugia" },
    ],
    basedOn: "The CVCL (Università per Stranieri di Perugia) CELI pages and the Regolamento degli esami CELI (2024), checked November 2026",
    source: { name: "CVCL: Esami CELI generici", url: "https://cvcl.unistrapg.it/pagine/esami-celi-generici" },
  },
  ita2: {
    answer:
      "Italy's long-term EU residence permit (permesso di soggiorno UE per soggiornanti di lungo periodo) needs Italian at CEFR A2. Applicants aged 14 and over without an A2 certificate or another accepted qualification take the Prefettura's test: requested online, held within 60 days, usually at a CPIA. It is on computer (paper on request), about 60 minutes, with listening, reading and a written reply or form, and needs at least 80% of the total score. A failed test can be requested again.",
    rows: [
      { label: "Level", value: "CEFR A2" },
      { label: "Who takes it", value: "Long-term permit applicants aged 14+ without an A2 certificate" },
      { label: "Parts", value: "Listening, reading, written interaction" },
      { label: "Length", value: "About 60 minutes" },
      { label: "Pass mark", value: "At least 80% of the total score" },
      { label: "Where", value: "The venue in the Prefettura's letter, usually a CPIA" },
      { label: "Retakes", value: "A new request after a fail" },
      { label: "Rules", value: "D.M. 7 dicembre 2021 (before that D.M. 4 giugno 2010)" },
    ],
    basedOn: "D.M. 7 dicembre 2021 (Gazzetta Ufficiale n. 36, 12 February 2022) and the Ministry's vademecum on the test, checked November 2026",
    source: { name: "Gazzetta Ufficiale: D.M. 7 dicembre 2021", url: "https://www.gazzettaufficiale.it/eli/gu/2022/02/12/36/sg/pdf" },
  },
  itcilsb2: {
    answer:
      "CILS DUE-B2 is the B2 Italian certificate of the Centro CILS at the Università per Stranieri di Siena, the minimum Italian level for enrolling at an Italian university and widely used for study and work. It has five tests: listening, reading comprehension, analysis of communicative structures (grammar and usage), writing and speaking. Each skill is scored separately and every skill must reach the sufficiency; skills passed can be kept for 18 months while the others are retaken. The certificate does not expire.",
    rows: [
      { label: "Level", value: "CEFR B2" },
      { label: "Tests", value: "Listening, reading, structures, writing, speaking" },
      { label: "Reading", value: "Multiple choice, information in the text, text reconstruction" },
      { label: "Structures", value: "Pronouns and adjectives, verb forms, cloze, situations" },
      { label: "To pass", value: "The sufficiency in every skill" },
      { label: "Partial pass", value: "Retake the failed skills within 18 months" },
      { label: "Validity", value: "No expiry" },
      { label: "Run by", value: "Centro CILS, Università per Stranieri di Siena" },
    ],
    basedOn: "The Centro CILS pages (DUE-B2 level, Le prove, La valutazione) and the B2 exam booklet, checked November 2026",
    source: { name: "Centro CILS: Livello DUE-B2", url: "https://cils.unistrasi.it/1/79/74/Livello__CILS_DUE-B2.htm" },
  },

  itpatente: {
    answer:
      "The Italian theory test for a category B car licence (esame di teoria, quiz patente B) is taken on a computer at the Motorizzazione civile, or at a driving school with approved rooms: 30 statements, each marked true or false (vero o falso), in 20 minutes, and you pass with no more than 3 errors. It must be passed within six months of the licence application, with at most two attempts and at least a month between them; a pass brings the learner permit (foglio rosa), valid for twelve months, for the practical test.",
    rows: [
      { label: "Run by", value: "Motorizzazione civile (Ministry of Infrastructure and Transport)" },
      { label: "Format", value: "30 true/false statements on a computer" },
      { label: "Time", value: "20 minutes" },
      { label: "Pass mark", value: "At most 3 errors" },
      { label: "Attempts", value: "Two within six months of the application" },
      { label: "After passing", value: "Learner permit (foglio rosa), valid 12 months" },
      { label: "Tigertest mock tests", value: "7 x 30 four-option questions in Italian, 27 to pass" },
    ],
    basedOn: "Ministerial decree of 27 October 2021, Codice della Strada articles 121 and 122, the Motorizzazione civile guidance of Regione Friuli Venezia Giulia, and D.Lgs. 59/2011 Annex II, checked November 2026",
    source: { name: "Il Portale dell'Automobilista (Ministry of Infrastructure and Transport)", url: "https://www.ilportaledellautomobilista.it/" },
  },
  itnautica: {
    answer:
      "The Italian boat licence within 12 miles of the coast (patente nautica di categoria A entro 12 miglia) starts with a written test of quizzes taken in one sitting: a chart-reading quiz of 5 questions (at least 4 right in 20 minutes), the base quiz of 20 three-option questions on hull, engines, safety, manoeuvres, COLREG, weather, navigation and boating law (at least 16 right in 30 minutes) and, for the sail and motor licence, a sailing quiz of 5 questions (at least 4 right in 15 minutes). Every quiz must be passed, then a practical test follows. The minimum age is 18 and the licence is valid ten years (five from age 60).",
    rows: [
      { label: "Run by", value: "Capitanerie di porto, uffici circondariali marittimi and uffici della Motorizzazione civile (Ministry of Infrastructure and Transport)" },
      { label: "Chart-work quiz", value: "5 questions, at least 4 right, 20 minutes" },
      { label: "Base quiz", value: "20 three-option questions, at least 16 right, 30 minutes" },
      { label: "Sailing quiz", value: "5 questions, at least 4 right, 15 minutes (sail and motor only)" },
      { label: "Minimum age", value: "18" },
      { label: "Before the exam", value: "At least 5 hours of manoeuvres certified by a nautical school" },
      { label: "Tigertest mock tests", value: "7 x 30 four-option questions in Italian (20 base, 5 chart, 5 sailing), 24 to pass" },
    ],
    basedOn: "Ministerial decree 10 August 2021 n. 323 (Gazzetta Ufficiale n. 232 of 28 September 2021), the Codice della nautica da diporto and its regulation (D.M. 146/2008), checked November 2026",
    source: { name: "Ministero delle infrastrutture e dei trasporti: patenti nautiche", url: "https://www.mit.gov.it/temi/patenti-mezzi-abilitazioni/patenti-nautiche/normativa" },
  },
  frcode: {
    answer:
      "The French theory test for a category B car licence (épreuve théorique générale, ETG, known as \"le code\") is taken in an exam centre run by one of the approved operators (La Poste, SGS, Dekra, Pearson VUE or Bureau Veritas): 40 multiple-choice questions, each shown with a photo or a video and some with more than one right answer, and you pass with at least 35 right. You can register from 15 with early supervised driving (apprentissage anticipé), otherwise from 16, and a pass stays valid for five years while you take the practical test.",
    rows: [
      { label: "Run by", value: "Approved private operators, for the Interior Ministry" },
      { label: "Format", value: "40 multiple-choice questions with photos or videos" },
      { label: "Pass mark", value: "At least 35 of 40 right" },
      { label: "Minimum age", value: "15 with apprentissage anticipé, otherwise 16" },
      { label: "Valid for", value: "5 years after the pass" },
      { label: "Tigertest mock tests", value: "6 x 40 four-option questions in French, 35 to pass" },
    ],
    basedOn: "Service-public.gouv.fr (fiche F33694, checked April 2026) and the arrêté du 20 avril 2012, article 2, checked November 2026",
    source: { name: "Service-public.gouv.fr: comment passer le code (ETG)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33694" },
  },
  frcaces: {
    answer:
      "The CACES R489 is the French safe-driving certificate for ride-on forklifts and industrial trucks, set out in a recommendation of the Cnam (Assurance Maladie) and delivered by certified testing bodies (OTC) after a training course. It has a theory test and practical tests. The theory test is the same for every category, from 1A to 7: 100 questions worth 1 point each, written in French (they may be read aloud), on four themes worth 15, 25, 10 and 50 points. You pass with at least 70 out of 100 and at least half the points on each theme. A CACES is renewed at least every five years, and it does not replace the employer's driving authorisation.",
    rows: [
      { label: "Set by", value: "Cnam recommendation R489, delivered by certified testing bodies (OTC)" },
      { label: "Theory test", value: "100 one-point questions, the same for every category" },
      { label: "Themes", value: "General knowledge 15, technology and stability 25, load charts 10, operation 50" },
      { label: "Pass mark", value: "70 out of 100, and at least half the points on each theme" },
      { label: "Renewal", value: "At least every 5 years" },
      { label: "Tigertest mock tests", value: "4 x 50 four-option questions in French, 35 to pass" },
    ],
    basedOn: "Cnam recommendation R489 (adopted 2017, in force from 1 January 2020), annex A3/1, and the INRS CACES categories page, checked November 2026",
    source: { name: "INRS: catégories de CACES", url: "https://www.inrs.fr/accueil/demarche/caces-certificat-aptitude-conduite-securite/categories-caces.html" },
  },
  frmoto: {
    answer:
      "The French motorcycle theory test for licence categories A1 and A2 (épreuve théorique moto, ETM, known as \"le code moto\") replaces the car code de la route for motorcycle candidates and is taken in an approved exam centre: 40 multiple-choice questions on traffic rules, riding a motorcycle and safe rider behaviour, and you pass with at least 35 right. A pass stays valid for five years while you take the practical test, and an A1 holder of under five years does not retake it for A2.",
    rows: [
      { label: "Run by", value: "Approved private operators, for the Interior Ministry" },
      { label: "Licences", value: "A1 and A2 (A after two years of A2 and a 7-hour course)" },
      { label: "Format", value: "40 multiple-choice questions" },
      { label: "Pass mark", value: "At least 35 of 40 right" },
      { label: "Valid for", value: "5 years after the pass" },
      { label: "Tigertest mock tests", value: "5 x 40 four-option questions in French, 35 to pass" },
    ],
    basedOn: "The arrêté du 20 avril 2012, article 2, and Service-public.gouv.fr (fiches F31083 and F2832, checked November 2025), read November 2026",
    source: { name: "Service-public.gouv.fr: permis moto A2", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31083" },
  },
  plteoria: {
    answer:
      "The Polish theory test for a category B car licence (część teoretyczna egzaminu państwowego) is taken on a computer at a regional road traffic centre (WORD). You get 32 questions drawn at random: 20 basic questions answered yes or no (TAK/NIE), with 20 seconds to read and 15 seconds to answer, and 12 specialist questions with three answers (A, B, C) and 50 seconds each. Every question comes with a photo or video clip and is worth 1, 2 or 3 points depending on its importance for road safety, 74 points in all, and you pass with at least 68. The test lasts 25 minutes and you cannot go back to a confirmed answer. Besides Polish it can be taken in English, German and sign language, and for category B also in Ukrainian. The Ministry of Infrastructure plans a smaller, public question catalogue, not yet in force.",
    rows: [
      { label: "Run by", value: "WORD regional road traffic centres" },
      { label: "Questions", value: "32 (20 yes/no, 12 with three options)" },
      { label: "Scoring", value: "1 to 3 points per question, 74 in all" },
      { label: "Pass mark", value: "At least 68 points" },
      { label: "Time", value: "25 minutes, timed per question" },
      { label: "Languages", value: "Polish, English, German, sign language; Ukrainian for category B" },
      { label: "Tigertest mock tests", value: "6 x 32 questions in Polish, 30 to pass" },
    ],
    basedOn: "Regulation of the Minister of Infrastructure of 24 November 2023 on driving examinations (Dz.U. 2023 item 2659, par. 19), Ministry of Infrastructure answers to Sejm interpellations 9840 and 13691, and the Road Traffic Act (Prawo o ruchu drogowym) as in force, checked November 2026",
    source: { name: "Dziennik Ustaw 2023 item 2659 (Sejm legal acts database)", url: "https://api.sejm.gov.pl/eli/acts/DU/2023/2659/text.html" },
  },
  plcpc: {
    answer:
      "Every professional truck (C1, C, C+E) and bus (D1, D, D+E) driver in Poland needs an initial qualification (kwalifikacja wstępna) as well as the licence: a 280-hour course at an accredited training centre, or 140 hours for the accelerated version, ending in a computer-based qualification test at a voivodeship road traffic centre (WORD). Under the Minister of Infrastructure's regulation Dz.U. 2026 poz. 1355, in force from 3 November 2026, the test has 30 questions in 45 minutes: a basic part of 20 questions and a specialist part of 10 for the truck or bus block, one correct answer each. You pass with at least 16 correct in the basic part and 5 in the specialist part. The WORD director then issues the certificate of professional competence and code 95 goes on the licence; periodic training follows every five years.",
    rows: [
      { label: "Who needs it", value: "Drivers of trucks (C1, C, C+E) and buses (D1, D, D+E) for work" },
      { label: "Course", value: "280 hours, or 140 hours accelerated, at an accredited training centre" },
      { label: "Questions", value: "30: 20 basic and 10 specialist (truck or bus block)" },
      { label: "Pass mark", value: "At least 16 of 20 basic and 5 of 10 specialist" },
      { label: "Time", value: "45 minutes" },
      { label: "Language", value: "Polish; a WORD may offer another language, or bring a sworn translator" },
      { label: "Run by", value: "Voivodeship road traffic centre (WORD)" },
      { label: "After passing", value: "Certificate of professional competence, code 95; periodic training every 5 years" },
    ],
    basedOn: "Dz.U. 2026 poz. 1355 (regulation on training and examining drivers) and the Road Transport Act, checked November 2026",
    source: { name: "Dz.U. 2026 poz. 1355 (Sejm ELI)", url: "https://api.sejm.gov.pl/eli/acts/DU/2026/1355/text.pdf" },
  },
  plaplik: {
    answer:
      "The entrance exam for the advocate (aplikacja adwokacka) and legal adviser (aplikacja radcowska) apprenticeships in Poland is one common written test held once a year on a date set by the Minister of Justice (26 September 2026). It has 150 single-answer questions, each with three proposed answers (A, B or C) of which only one is correct; the answer is marked on an answer sheet and cannot be changed. Each correct answer scores 1 point, and you pass with at least 100 points. According to the Ministry of Justice the time allowed is 150 minutes. No statute texts, commentaries or devices may be used. A team appointed each year by the Minister writes the questions from a list of statutes announced at least 90 days before the exam (52 acts for 2026, announced on 2 April 2026, including the Constitution, the civil, criminal, labour, company and administrative codes and procedures), and answers are judged on the law in force on the exam day. The exam is in Polish.",
    rows: [
      { label: "Run by", value: "Polish Ministry of Justice, examination commissions" },
      { label: "Questions", value: "150 single answer, three options each" },
      { label: "Scoring", value: "1 point per correct answer, no negative marking" },
      { label: "Pass mark", value: "At least 100 of 150 points" },
      { label: "Time", value: "150 minutes (Ministry of Justice)" },
      { label: "Scope", value: "Yearly list of statutes (52 acts in 2026)" },
      { label: "When", value: "Once a year (26 September in 2026)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Polish, 34 to pass" },
    ],
    basedOn: "Articles 75a to 75j of the Prawo o adwokaturze (Journal of Laws 2024 item 1564 as amended), the Act on Legal Advisers, the Ministry of Justice's 2026 list of statutes (2 April 2026), its 2026 exam announcement (27 April 2026) and its 2025 exam information, checked November 2026",
    source: { name: "Polish Ministry of Justice: list of statutes for the 2026 advocate and legal adviser entrance exam (in Polish)", url: "https://www.gov.pl/web/sprawiedliwosc/ogloszenie-w-sprawie-wykazu-tytulow-aktow-prawnych-na-egzamin-wstepny-na-aplikacje-adwokacka-i-radcowska-w-2026-r" },
  },
  pllek: {
    answer:
      "The Lekarski Egzamin Koncowy (LEK) is Poland's Medical Final Examination, organised and run twice a year, in February and September, by the Centrum Egzaminow Medycznych (CEM) in Lodz, a state body under the Minister of Health. It has 200 multiple-choice questions, each with five possible answers and one correct, and lasts 4 hours. CEM's thematic structure gives internal medicine 39 questions, paediatrics 29, surgery 27, obstetrics and gynaecology 26, psychiatry 14, family medicine 20, emergency medicine and intensive therapy 20, bioethics and medical law 10, medical certification 7 and public health 8, with at least 20 on oncology. The pass mark is 56% of the valid questions, 112 if all 200 are valid. It is offered in Polish and in English, and under the Act on the professions of physician and dentist a pass, in Polish or in the language of study, is needed for the full right to practise.",
    rows: [
      { label: "Run by", value: "Centrum Egzaminow Medycznych (CEM), Lodz" },
      { label: "Questions", value: "200, five options each, one correct" },
      { label: "Time", value: "4 hours" },
      { label: "Pass mark", value: "56% of valid questions (112 of 200)" },
      { label: "Largest subjects", value: "Internal medicine 39, paediatrics 29, surgery 27, obstetrics and gynaecology 26" },
      { label: "Sessions", value: "February and September, applications through SMK" },
      { label: "Languages", value: "Polish and English" },
    ],
    basedOn: "CEM's LEK information pages and thematic structure, and the Act of 5 December 1996 on the professions of physician and dentist (Dz.U. 2026 item 37, art. 5 and 14a), checked November 2026",
    source: { name: "CEM: LEK information (English)", url: "https://www.cem.edu.pl/english_info_lek.php" },
  },
  plbron: {
    answer:
      "Anyone applying for a firearm permit in Poland must pass an exam before a commission of at least three members named by the competent police authority, for firearms the regional police headquarters (in Warsaw the Metropolitan Police). The exam has a theory part and a practical part. The theory part is a test of 20 single-choice questions, each with three answers (A, B or C), taken in 30 minutes; you pass with at least 18 correct answers. It covers the Act on Weapons and Ammunition and the regulations issued under it, and the Penal Code provisions on weapon offences. Only after passing the theory do you sit the practical part at a shooting range, which checks range safety rules, the parts and handling of the weapon, loading, unloading and clearing stoppages, and includes a shooting test for each kind of firearm applied for; at least one commission member is a police or shooting instructor. Each part may be resat once. The exam is in Polish.",
    rows: [
      { label: "Run by", value: "Polish Police, the permit authority's exam commission" },
      { label: "Questions", value: "20 single choice, three options each" },
      { label: "Time", value: "30 minutes" },
      { label: "Pass mark", value: "At least 18 of 20 correct" },
      { label: "Scope", value: "Act on Weapons and Ammunition, its regulations, Penal Code" },
      { label: "Then", value: "Practical part at a range with a shooting test" },
      { label: "Resits", value: "One resit of each part" },
      { label: "Tigertest mock tests", value: "6 x 20 questions in Polish, 18 to pass" },
    ],
    basedOn: "Article 16 of the Act on Weapons and Ammunition of 21 May 1999 (Journal of Laws 2024 item 485 as amended) and the Minister of the Interior and Administration's regulation of 28 July 2023 on the exam (Journal of Laws 2023 item 1475), checked November 2026",
    source: { name: "Journal of Laws 2023 item 1475: regulation on the firearms permit exam (in Polish)", url: "https://api.sejm.gov.pl/eli/acts/DU/2023/1475/text.html" },
  },
  nltheorie: {
    answer:
      "The theory exam for a Dutch car licence (category B) is run by the CBR (Centraal Bureau Rijvaardigheidsbewijzen) at its exam centres, on a touch screen. Since 7 April 2025 it is one combined exam: after 2 practice questions you answer 50 exam questions plus 2 test questions that do not count, and you need at least 44 of the 50 right. You have 30 minutes, or 45 with extra time or in an individually guided exam. The exam covers eight subjects: use of the road, priority, special roads and manoeuvres, safe driving and emergencies, signs and directions, responsible and eco-friendly driving, traffic law and vehicle knowledge, including driver assistance systems since 1 April 2026. Questions come in several forms, many built on a picture: multiple choice, yes or no, number entry, drag and drop and hotspot. You can take it in Dutch or English, or with an approved interpreter, from age 16; you get the result straight away.",
    rows: [
      { label: "Run by", value: "CBR (Centraal Bureau Rijvaardigheidsbewijzen)" },
      { label: "Questions", value: "50 scored, plus 2 unscored test questions" },
      { label: "Time", value: "30 minutes (45 with extra time)" },
      { label: "Pass mark", value: "44 of 50 (88%)" },
      { label: "Languages", value: "Dutch or English; other languages with an approved interpreter" },
      { label: "Minimum age", value: "16" },
      { label: "Subjects", value: "8, from road use and priority to vehicle knowledge" },
      { label: "Tigertest mock tests", value: "7 x 50 questions, 44 to pass" },
    ],
    basedOn: "CBR's theory exam pages and theory exam plan for the car, the Regeling eisen theorie-examen rijbewijscategorie B as amended in 2025, and the Dutch traffic rules (RVV 1990), checked November 2026",
    source: { name: "CBR: Hoe gaat het theorie-examen auto?", url: "https://www.cbr.nl/nl/rijbewijs-halen/auto/theorie-examen-auto/hoe-gaat-het-theorie-examen-auto" },
  },
  nlbrom: {
    answer:
      "The moped theory exam (theorie-examen bromfiets) for a Dutch AM licence is run by the CBR (Centraal Bureau Rijvaardigheidsbewijzen) on a computer at its exam centres. After 2 practice questions you answer 50 exam questions plus 2 test questions that do not count, and you need at least 43 of the 50 right. You have 30 minutes, or 45 with extra time or in an individually guided exam, and you get the result straight away. The exam covers eight subjects, from use of the road and priority to special roads, safe riding, signs, responsible riding, traffic law and vehicle knowledge, with several question types, many on a picture. It is taken in Dutch; for another language you book an exam with an approved interpreter. You can sit it from 15.5; lessons and the practical exam start at 16. The AM licence covers a bromfiets (45 km/h), a snorfiets (25 km/h), a speed pedelec and a brommobiel.",
    rows: [
      { label: "Run by", value: "CBR (Centraal Bureau Rijvaardigheidsbewijzen)" },
      { label: "Questions", value: "50 scored, plus 2 unscored test questions" },
      { label: "Pass mark", value: "43 of 50 (86%)" },
      { label: "Time", value: "30 minutes (45 with extra time)" },
      { label: "Language", value: "Dutch; other languages with an approved interpreter" },
      { label: "Minimum age", value: "15.5 for theory, 16 for the practical exam" },
      { label: "Subjects", value: "8, from road use and priority to vehicle knowledge" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch, 43 to pass" },
    ],
    basedOn: "CBR's moped theory exam pages and theorie-examenplan bromfiets, Rijksoverheid's moped and AM licence pages and the Dutch traffic rules (RVV 1990), checked November 2026",
    source: { name: "CBR: Hoe gaat het theorie-examen bromfiets?", url: "https://www.cbr.nl/nl/rijbewijs-halen/bromfiets/theorie-examen-bromfiets/hoe-gaat-het-theorie-examen-bromfiets" },
  },
  nlmoto: {
    answer:
      "The Dutch motorcycle theory exam (theorie-examen motor) is one CBR exam for every motorcycle licence, A1, A2 and A. You answer 50 questions on traffic rules and traffic insight on a touchscreen, plus 2 unscored test questions, after 2 practice questions. You have 30 minutes, or 45 minutes with extra time or an individually guided exam, and you pass with at least 41 of the 50 correct. The result appears straight after the exam. You can sit it from age 17. The exam is in Dutch; for another language you book an exam with an approved interpreter. Questions come in several formats, often on a picture. After the theory exam come the practical exams AVB (vehicle control) and AVD (traffic participation).",
    rows: [
      { label: "Run by", value: "CBR (Centraal Bureau Rijvaardigheidsbewijzen)" },
      { label: "Questions", value: "50 scored, plus 2 unscored test questions" },
      { label: "Time", value: "30 minutes (45 with extra time)" },
      { label: "Pass mark", value: "41 of 50 correct" },
      { label: "Minimum age", value: "17" },
      { label: "Language", value: "Dutch, other languages with an interpreter" },
      { label: "Covers", value: "A1, A2 and A (one theory exam)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch, 41 to pass" },
    ],
    basedOn: "CBR exam pages and Theorie-examenplan motor, RDW licence categories, RVV 1990 and Wegenverkeerswet 1994 as in force, checked November 2026",
    source: { name: "CBR: theory exam for the motorcycle", url: "https://www.cbr.nl/nl/rijbewijs-halen/motor/theorie-examen-motor/hoe-gaat-het-theorie-examen-motor" },
  },
  nlvca: {
    answer:
      "B-VCA (Basisveiligheid VCA, VCA Basic Safety) is the basic personal safety diploma of the VCA scheme, owned by SSVV in the Netherlands and managed by BeSaCC-VCA in Belgium. Contractors in construction, industry, petrochemicals and installation work, and many staffing agencies, ask operational workers to hold it. The exam is taken at a recognised exam centre and has 40 closed questions in 60 minutes (75 minutes for the read-aloud version). You pass with 2,580 of 4,000 points, 64.5%, which exam centres describe as 65%. It is offered in Dutch, English and several other languages. The diploma is valid for 10 years and is recorded in the Central Diploma Register.",
    rows: [
      { label: "Questions", value: "40 closed questions (multiple choice, multiple response, matrix, matching)" },
      { label: "Time", value: "60 minutes; 75 minutes read aloud" },
      { label: "Pass mark", value: "2,580 of 4,000 points (64.5%)" },
      { label: "Languages", value: "Dutch, English and several other languages" },
      { label: "Diploma", value: "Valid 10 years, recorded in the CDR" },
      { label: "Content", value: "SSVV eindtermen and toetstermen (ETT 2026)" },
      { label: "Scheme owner", value: "SSVV (NL), BeSaCC-VCA (BE)" },
    ],
    basedOn: "SSVV B-VCA toetsmatrijs 2026, the SSVV exams page and FAQ, and the PBNA VCA Basis exam page and exam rules 2024-01, checked November 2026",
    source: { name: "SSVV: VCA exams", url: "https://ssvv.nl/examens/" },
  },
  nlwft: {
    answer:
      "Anyone in the Netherlands who advises consumers on financial products must be professionally competent under the Financial Supervision Act (Wft), shown by a professional qualification made of one or more exam modules. The Basis module is the first step for every qualification except health insurance adviser. The initial Basis exam lasts 120 minutes and has 42 questions worth 63 points: 21 knowledge and understanding questions of 1 point, 2 professional conduct questions of 2 points and 19 skills and competences questions of 2 points, often built on a case. You pass with 68% of the points. The exam is in Dutch only and is taken at an exam institute recognised by the CDFD; DUO sends the result within two working days and records the diploma in Mijn Wft. Exams follow the law in force on 1 January from each 1 April. From April to September 2026, 56.1% of Basis exams were passed (CDFD, all attempts).",
    rows: [
      { label: "Exam owner", value: "CDFD for the Minister of Finance; recognised exam institutes" },
      { label: "Questions", value: "42 questions, 63 points" },
      { label: "Question types", value: "21 knowledge, 2 professional conduct, 19 skills and competences" },
      { label: "Time", value: "120 minutes" },
      { label: "Pass mark", value: "68% of the points" },
      { label: "Language", value: "Dutch only" },
      { label: "Results", value: "DUO, within two working days, diploma in Mijn Wft" },
      { label: "Content updates", value: "Each 1 April (law of 1 January)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch, 34 to pass" },
    ],
    basedOn: "CDFD exam characteristics for the initial Basis exam (from 1 April 2026), the CDFD final and test objectives for the Basis module, the CDFD candidate brochure for initial Wft exams, CDFD statistics April to September 2026, and DUO's Wft pages, checked November 2026",
    source: { name: "CDFD: Initieel examen Basis", url: "https://cdfd.nl/initieel-examen-basis/" },
  },
  apitalian: {
    answer:
      "The AP Italian Language and Culture Exam is a College Board exam of about 2 hours 30 minutes, fully digital in Bluebook from May 2027. Half the score is a free-response section (a project presentation, a project Q&A and an argumentative essay); the other half is 55 multiple-choice questions in Italian in 80 minutes: 25 listening questions in 40 minutes and 30 reading questions in 40 minutes, in sets of five on one text each. Scores are reported from 1 to 5.",
    rows: [
      { label: "Owner", value: "College Board (Advanced Placement Program)" },
      { label: "Format", value: "Fully digital in Bluebook from May 2027; about 2 hours 30 minutes" },
      { label: "Multiple choice", value: "55 questions in 80 minutes, 50% of the score: Listening 25 in 40 minutes, Reading 30 in 40 minutes" },
      { label: "Reading part", value: "Six sets of five questions on an article, an article and chart, a literary text or promotional material" },
      { label: "Free response", value: "Project presentation (20%), project Q&A (15%), argumentative essay (15%)" },
      { label: "Wrong answers", value: "No penalty for wrong answers" },
      { label: "Score", value: "1 to 5; the composite cut points are set each year" },
      { label: "Next exam", value: "Monday, May 3, 2027" },
      { label: "Course units", value: "Families and Communities, Language and Culture, Art and Creativity, Science and Technology, Contemporary Life, Global Contexts" },
    ],
    basedOn: "The College Board's AP Italian Language and Culture Course and Exam Description, effective fall 2026, and AP Central exam page, checked November 2026",
    source: { name: "College Board, AP Italian Language and Culture Course and Exam Description, effective fall 2026", url: "https://apcentral.collegeboard.org/media/pdf/ap-italian-course-and-exam-description-effective-fall-2026.pdf" },
  },
  dkindfoed: {
    answer:
      "The Danish citizenship test (indfødsretsprøven) is a written test for people applying for Danish citizenship by statute. It has 45 multiple-choice questions in Danish and lasts 45 minutes. 35 questions come from the official free learning material on Danish society, culture and history (Læremateriale til indfødsretsprøven, in text and audio), 5 are about current affairs from the months before the test, and 5 are about Danish values. To pass you need at least 36 correct answers, including at least 4 of the 5 values questions. Most questions have three options and some are yes or no. The test is run by SIRI (the Danish Agency for International Recruitment and Integration) and held twice a year, in May or June and in November or December, at language centres across Denmark; SIRI publishes each test and its answers afterwards. In May 2025, 58.2% of candidates passed.",
    rows: [
      { label: "Run by", value: "SIRI, under the Ministry of Immigration and Integration" },
      { label: "Questions", value: "45 (35 learning material, 5 current affairs, 5 values)" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "36 of 45, with at least 4 of 5 values questions" },
      { label: "Language", value: "Danish" },
      { label: "When", value: "Twice a year, May/June and November/December" },
      { label: "Tigertest mock tests", value: "8 x 40 questions in Danish, 36 to pass" },
    ],
    basedOn: "Lex (Den Store Danske) and Lovguiden on the indfødsretsprøve, and the topics of SIRI's learning material, checked November 2026",
    source: { name: "Lex: Indfødsretsprøve (in Danish)", url: "https://lex.dk/indf%C3%B8dsretspr%C3%B8ve" },
  },
  dkmedborger: {
    answer:
      "The Danish active citizenship test (medborgerskabsprøven) is a written test on democracy and everyday life in Denmark. Passing it meets the citizenship requirement, one of four supplementary conditions for permanent residence (tidsubegrænset opholdstilladelse), of which applicants must meet two. It has 25 multiple-choice questions in Danish with two or three options each, answered on paper in 30 minutes with no aids. You pass with at least 20 correct answers, and all questions count equally. The questions are written within SIRI's official free learning material (Læremateriale til medborgerskabsprøven, 26 fact sheets on school, work, welfare, health, family life, democracy, rights and duties, geography, history and culture). The test is run by SIRI (the Danish Agency for International Recruitment and Integration) through approved language centres, twice a year in May or June and November or December; SIRI publishes each test afterwards.",
    rows: [
      { label: "Run by", value: "SIRI, through approved language centres" },
      { label: "Questions", value: "25 multiple choice (2 or 3 options)" },
      { label: "Time", value: "30 minutes, no aids" },
      { label: "Pass mark", value: "20 of 25, all questions equal" },
      { label: "Language", value: "Danish" },
      { label: "When", value: "Twice a year, May/June and November/December" },
      { label: "Used for", value: "1 of 4 supplementary conditions for permanent residence" },
      { label: "Tigertest mock tests", value: "8 x 25 questions in Danish, 20 to pass" },
    ],
    basedOn: "Executive order no. 452 of 13 May 2024 on the medborgerskabsprøve, the May 2025 test booklet and SIRI's learning material (August 2024), checked November 2026",
    source: { name: "Retsinformation: Bekendtgørelse om medborgerskabsprøven (in Danish)", url: "https://www.retsinformation.dk/eli/lta/2024/452" },
  },
  dkjagt: {
    answer:
      "The Danish hunting test (jagtprøven) is the test for a first Danish hunting licence (jagttegn). It has a written part and a practical part, and the written part must be passed first. The written test has 40 questions in 30 minutes; you pass with at least 36 correct, and unanswered questions count as errors. Questions are yes/no or multiple choice, some with a picture of a species or a hunting situation, and they can be read aloud. Topics come from the official guidelines: species identification and game biology, game management, hunting weapons and ammunition, hunting law, handling shot game, hunting ethics, hunting methods and leadership, and shooting. The practical test covers safe shotgun handling in the field, judging distances to six game figures and shooting at four clay targets. To sign up you must have finished the compulsory hunting course (at least four days) and turn 16 in the calendar year of the test; you may take up to three written and three practical tests within 18 months of finishing the course. The test is run by the Danish Agency for Green Land Conversion and Aquatic Environment and held by Naturstyrelsen, in Danish.",
    rows: [
      { label: "Run by", value: "Styrelsen for Grøn Arealomlægning og Vandmiljø, held by Naturstyrelsen" },
      { label: "Written test", value: "40 questions in 30 minutes" },
      { label: "Pass mark", value: "36 of 40; unanswered questions count as errors" },
      { label: "Practical test", value: "Shotgun handling, distance judging, 4 clay targets" },
      { label: "Before the test", value: "Compulsory hunting course; turn 16 in the calendar year" },
      { label: "Attempts", value: "Up to 3 written and 3 practical within 18 months of the course" },
      { label: "Language", value: "Danish" },
      { label: "Tigertest mock tests", value: "5 x 40 questions in Danish, 36 to pass" },
    ],
    basedOn: "Instruks for jagtprøven 2026, the 2025 guidelines for questions in the written hunting test, the 2025 guide to hunting licence teaching and Executive Order no. 238 of 27 February 2025 on hunting licences, checked November 2026",
    source: { name: "SGAV: Instruks for jagtprøven 2026 (PDF, in Danish)", url: "https://sgavmst.dk/media/ttndlsbs/instruks-for-jagtproeven-2026.pdf" },
  },
  sehp: {
    answer:
      "Högskoleprovet (the Swedish Scholastic Aptitude Test, SweSAT) is Sweden's university admission test, set by the Swedish Council for Higher Education (UHR) and given by the universities each spring and autumn. It has five passes of 40 multiple-choice items, 55 minutes each: two verbal, two quantitative and one unscored try-out pass, so 160 items count. The verbal part has ORD (vocabulary), LÄS (Swedish reading), MEK (sentence completion) and ELF (English reading); the quantitative part has XYZ (problem solving), KVA (quantitative comparisons), NOG (data sufficiency) and DTK (diagrams, tables and maps). There are no penalties for wrong answers. Each part is normed separately to a 0.00 to 2.00 scale, and the result is their mean, given in steps of 0.05. Results are valid for eight years and the best valid result counts. The test is in Swedish, with ELF in English.",
    rows: [
      { label: "Set by", value: "UHR; sittings run by the universities" },
      { label: "Passes", value: "5 x 40 items, 55 minutes each; 4 count" },
      { label: "Scored items", value: "160 (80 verbal, 80 quantitative)" },
      { label: "Verbal pass", value: "ORD 10, LÄS 10, MEK 10, ELF 10" },
      { label: "Quantitative pass", value: "XYZ 12, KVA 10, NOG 6, DTK 12" },
      { label: "Scoring", value: "1 point per correct answer, no penalty" },
      { label: "Result", value: "0.00 to 2.00 in steps of 0.05, mean of the two normed parts" },
      { label: "Valid", value: "8 years; the best result counts" },
      { label: "Tigertest mock tests", value: "2 x 80 items in Swedish, one verbal and one quantitative pass" },
    ],
    basedOn: "studera.nu (UHR): the test's description, how the result is calculated, and the 18 October 2026 test booklets' instructions, checked November 2026",
    source: { name: "studera.nu: Vad är högskoleprovet?", url: "https://www.studera.nu/hogskoleprov/om/intro/" },
    tigertest:
      "Tigertest has 218 original practice items in Swedish (ELF in English), two practice tests and eight drills, one per subtest, all free with no account required. The result shown is an estimate, not a UHR norm table.",
  },
  fitheory: {
    answer:
      "The Finnish category B theory test (teoriakoe) is taken on a tablet at an Ajovarma service point, run for Traficom by A-Katsastus. It has three parts in 30 minutes: 15 multiple choice questions, 50 picture questions about traffic situations and 5 risk recognition questions, and you must reach the minimum in each part (11, 43 and 4). The test is offered in Finnish, Swedish and English, with an oral test of 60 minutes in some cases. You can take it one month before reaching the licence age, normally 18. A passed theory test is valid for one year, and you take it before the driving test.",
    rows: [
      { label: "Run by", value: "Traficom, at Ajovarma (A-Katsastus) service points" },
      { label: "Format", value: "15 multiple choice, 50 traffic picture questions, 5 risk recognition" },
      { label: "Pass marks", value: "11 of 15, 43 of 50 and 4 of 5, each part separately" },
      { label: "Time", value: "30 minutes (60 for an oral test)" },
      { label: "Languages", value: "Finnish, Swedish, English" },
      { label: "Valid for", value: "One year after passing" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 86% target" },
      { label: "Minimum age (car)", value: "18 (17 with an age exception permit)" },
    ],
    basedOn: "Traficom regulation on the driving theory test (TRAFICOM/523973/03.04.03.00/2019), Traficom's driving examination page and Driving Licence Act reform page, and the Road Traffic Act 729/2018 as consolidated to April 2026, checked November 2026",
    source: { name: "Traficom: Driving examination", url: "https://traficom.fi/en/drivers-and-vehicles/driving-licenses/driving-examination" },
  },
  fimoto: {
    answer:
      "The Finnish motorcycle theory test (teoriakoe) for categories A1, A2 and A is taken on a tablet at an Ajovarma service point, run for Traficom by A-Katsastus. It has three parts in 30 minutes: 20 multiple choice questions, 50 picture questions about traffic situations and 5 risk recognition questions, and you must reach the minimum in each part (14, 43 and 4). The test is offered in Finnish, Swedish and English, with an oral test of 60 minutes in some cases. A passed theory test is valid for one year; a handling test and a driving test follow. A1 is open from 16, A2 from 18 and A from 24, or 20 after two years on A2.",
    rows: [
      { label: "Run by", value: "Traficom, at Ajovarma (A-Katsastus) service points" },
      { label: "Format", value: "20 multiple choice, 50 traffic picture questions, 5 risk recognition" },
      { label: "Pass marks", value: "14 of 20, 43 of 50 and 4 of 5, each part separately" },
      { label: "Time", value: "30 minutes (60 for an oral test)" },
      { label: "Languages", value: "Finnish, Swedish, English" },
      { label: "Valid for", value: "One year after passing" },
      { label: "Then", value: "Handling test and driving test" },
      { label: "Minimum age", value: "A1 16, A2 18, A 24 (20 after two years on A2)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 86% target" },
    ],
    basedOn: "Traficom regulation on the driving theory test (TRAFICOM/523973/03.04.03.00/2019), Traficom's driving examination, motorcycle licence and upgrade pages, and the Road Traffic Act 729/2018 as consolidated to April 2026, checked November 2026",
    source: { name: "Traficom: Driving examination", url: "https://traficom.fi/en/drivers-and-vehicles/driving-licenses/driving-examination" },
  },
  fitruck: {
    answer:
      "The Finnish theory test for truck and bus categories C, CE, D and DE (teoriakoe) is taken on a tablet at an Ajovarma service point, run for Traficom by A-Katsastus. It has three parts in 30 minutes: 20 multiple choice questions, 30 picture questions about traffic situations and 5 risk recognition questions, and you must reach the minimum in each part (14, 26 and 4). Traficom's rules name Finnish, Swedish and English as the test languages; check the language for your category when you book. You need a valid category B licence, and you can take the test one month before the minimum age (21 for C and CE, or 18 with a basic professional qualification; 24 for D and DE). A passed theory test is valid for one year. Drivers in commercial transport also need professional competence (code 95).",
    rows: [
      { label: "Run by", value: "Traficom, at Ajovarma (A-Katsastus) service points" },
      { label: "Format", value: "20 multiple choice, 30 traffic picture questions, 5 risk recognition" },
      { label: "Pass marks", value: "14 of 20, 26 of 30 and 4 of 5, each part separately" },
      { label: "Time", value: "30 minutes (60 for an oral test)" },
      { label: "Languages", value: "Finnish, Swedish, English (check for your category)" },
      { label: "Valid for", value: "One year after passing" },
      { label: "Minimum age", value: "C and CE 21 (18 with a professional qualification), D and DE 24" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 80% target" },
    ],
    basedOn: "Traficom regulation on the driving theory test (TRAFICOM/523973/03.04.03.00/2019), Traficom's driving examination, lorry licence and bus licence pages, the Road Traffic Act 729/2018 and EU Regulation 561/2006 as amended, checked November 2026",
    source: { name: "Traficom: Driving examination", url: "https://traficom.fi/en/drivers-and-vehicles/driving-licenses/driving-examination" },
  },
  fihygiene: {
    answer:
      "The Finnish Hygiene Passport test (hygieniapassitesti) proves basic food hygiene knowledge. Anyone who handles unpackaged, easily perishable food on food premises, in cafes, restaurants, shops or food factories, needs a Hygiene Passport once they have done such work for three months. The test has 40 statements, each marked true or false, in 45 minutes, and you need at least 34 correct answers to pass. It covers microbes and contamination, food poisoning and hygienic working methods, personal hygiene, cleaning, self-monitoring, and food law and authorities. The normal test is on paper in Finnish, Swedish or English; an oral test, an interpreter or another language can be arranged with the examiner in advance. Tests are held by examiners approved by Ruokavirasto (the Finnish Food Authority), who issue the passport as a certificate and a card. Hygiene certificates from other countries are not accepted in Finland.",
    rows: [
      { label: "Set by", value: "Ruokavirasto (Finnish Food Authority)" },
      { label: "Held by", value: "Examiners approved by Ruokavirasto" },
      { label: "Format", value: "40 true/false statements, on paper" },
      { label: "Pass mark", value: "34 of 40 correct" },
      { label: "Time", value: "45 minutes (no limit in a special situation test)" },
      { label: "Languages", value: "Finnish, Swedish, English; others by arrangement" },
      { label: "Who needs it", value: "Anyone handling unpackaged perishable food, within 3 months" },
      { label: "Tigertest mock tests", value: "5 x 40 questions, 85% (34 of 40)" },
    ],
    basedOn: "Ruokavirasto regulation 7/2021 on hygiene proficiency, the Food Act 297/2021 (sections 19 and 20) and hygieniapassi.fi, checked November 2026",
    source: { name: "Ruokavirasto: Hygiene Passport", url: "https://www.ruokavirasto.fi/en/foodstuffs/hygiene-passport/" },
  },
  fihunt: {
    answer:
      "The Finnish hunter's examination (metsästäjätutkinto) must be passed before you pay the game management fee (riistanhoitomaksu) and get a Finnish hunting card for the first time. It has 60 multiple-choice questions written by the Finnish Wildlife Agency (Suomen riistakeskus): first 15 species-identification questions from pictures, with 15 minutes for that part, then 45 theory questions, with at most an hour and a half in all. You pass with no more than 8 wrong answers, 52 points of 60, and unanswered questions count as wrong. The exam covers hunting law, species knowledge, game ecology and management, ethical and sustainable hunting, firearms and cartridges, hunting safety, hunting equipment and methods, and handling the game. Local game management associations (riistanhoitoyhdistykset) hold the exam, electronically on your own phone, tablet or computer or on paper, and advance registration is compulsory. From 1 January 2026 it can be taken in Finnish, Swedish, English or Sámi. Anyone who paid the fee in one of the five previous hunting years, and foreigners entitled to hunt in their own country, do not need it.",
    rows: [
      { label: "Questions written by", value: "Suomen riistakeskus (Finnish Wildlife Agency)" },
      { label: "Held by", value: "Riistanhoitoyhdistykset (local game management associations)" },
      { label: "Questions", value: "60: 15 species pictures, 45 theory" },
      { label: "Pass mark", value: "At most 8 wrong, 52 of 60" },
      { label: "Time", value: "At most 1.5 hours; species part 15 minutes" },
      { label: "Languages", value: "Finnish, Swedish, English or Sámi (from 2026)" },
      { label: "Needed for", value: "The first hunting card (riistanhoitomaksu)" },
      { label: "Tigertest mock tests", value: "3 x 60 questions in Finnish, 52 to pass" },
    ],
    basedOn: "Suomen riistakeskus's instruction on the hunter's examination (1 January 2026), MMMa 1160/2014 on the hunter's examination, the Hunting Act 615/1993 and Hunting Decree 666/1993, checked November 2026",
    source: { name: "Suomen riistakeskus: metsästäjätutkinto", url: "https://riista.fi/tietoa-metsastyksesta/haluatko-metsastajaksi/metsastajatutkinto/" },
  },
  grdriving: {
    answer:
      "The Greek driving theory test is a computer-based multiple-choice test taken at a Transport Directorate exam centre before the practical driving test. Its questions are drawn at random from the Ministry of Infrastructure and Transport's question bank, and Greek law makes the questionnaires available in foreign languages, English among them, as well as in Greek with audio and in Greek Sign Language. Guides describe the category B test as 30 questions in 35 minutes with a pass at 29 correct. You train through a licensed driving school; a full licence is issued at 18, and since 2021 a 17-year-old who passes can drive accompanied on a provisional licence.",
    rows: [
      { label: "Run by", value: "Ministry of Infrastructure and Transport (Transport Directorates)" },
      { label: "Format", value: "Multiple choice on a computer, random draw from the question bank" },
      { label: "Questions and time", value: "30 questions, 35 minutes (as guides report)" },
      { label: "Pass mark", value: "29 of 30 (as guides report)" },
      { label: "Languages", value: "Greek, English and other foreign languages; Greek with audio; Greek Sign Language" },
      { label: "Minimum age (category B)", value: "18, or 17 for accompanied driving" },
      { label: "Rules tested", value: "Greek Highway Code (Law 5209/2025) and road signs" },
      { label: "Tigertest mock tests", value: "6 x 30 questions, 29 to pass" },
    ],
    basedOn: "The Ministry of Infrastructure and Transport's computer theory test page, Law 4850/2021 article 6, the 2025 Highway Code (Law 5209/2025) and Greek motoring press on the test format, checked November 2026",
    source: { name: "Ministry of Infrastructure and Transport: computer theory test (ΜΣΘΕΥΟ)", url: "https://www.yme.gov.gr/metafores/adeies-odigisis/theoritiki-exetasi-ypopsifion-odigon-meso-i-y-mstheyo" },
  },  grmoto: {
    answer:
      "The Greek motorcycle theory test is the computer-based multiple-choice test for categories A1, A2 and A, taken at a Transport Directorate exam centre before the practical riding test. The Ministry of Infrastructure and Transport runs its computer theory test in four licence groups, car, motorcycle, lorry and bus, and draws each candidate's questionnaire at random from its question bank. Greek law makes the questionnaires available in foreign languages as well as in Greek, in Greek with audio and in Greek Sign Language. Guides describe the motorcycle test like the car test, 30 questions with a pass at 29 correct; check the time and the current rule with your driving school or Transport Directorate. A1 covers motorcycles up to 125 cc and 11 kW, A2 up to 35 kW, and A any motorcycle.",
    rows: [
      { label: "Run by", value: "Ministry of Infrastructure and Transport (Transport Directorates)" },
      { label: "Format", value: "Multiple choice on a computer, random draw from the question bank, motorcycle licence group" },
      { label: "Questions", value: "30 (as guides report)" },
      { label: "Pass mark", value: "29 of 30 (as guides report)" },
      { label: "Languages", value: "Greek and foreign languages; Greek with audio; Greek Sign Language" },
      { label: "Categories", value: "A1 (125 cc, 11 kW), A2 (35 kW), A (no limit)" },
      { label: "Rules tested", value: "Greek Highway Code (Law 5209/2025) and safe riding" },
      { label: "Tigertest mock tests", value: "6 x 30 questions, 29 to pass" },
    ],
    basedOn: "The Ministry of Infrastructure and Transport's computer theory test page, Law 4850/2021 article 6, the 2025 Highway Code (Law 5209/2025) articles 21, 33, 37, 38 and 44, EU Directive 2006/126/EC category limits and guides on the test format, checked November 2026",
    source: { name: "Ministry of Infrastructure and Transport: computer theory test (ΜΣΘΕΥΟ)", url: "https://www.yme.gov.gr/metafores/adeies-odigisis/theoritiki-exetasi-ypopsifion-odigon-meso-i-y-mstheyo" },
  },  grcitizen: {
    answer:
      "The Certificate of Adequate Knowledge for Naturalisation (Πιστοποιητικό Επάρκειας Γνώσεων για Πολιτογράφηση, PEGP) is required before you can apply for Greek citizenship by naturalisation. The General Secretariat for Citizenship of the Ministry of the Interior runs the exam, usually twice a year, in Greek only. It has three parts. Part A, up to 150 minutes on paper, holds the thematic units, 20 questions (4 on geography, 4 on culture, 6 on history and 6 on the institutions of the polity) worth 2 points each, and the written Greek section (18 questions and a short text of 80 to 100 words). Parts B and C test listening (10 questions) and speaking (up to 15 minutes). You pass with at least 70 of 100 points, provided you score at least 20 of 40 in the thematic units and 40 of 60 in Greek. Questions are drawn on the day from the official question bank, which is published on the exam platform. Candidates over 62 or with a learning difficulty answer the same questions orally.",
    rows: [
      { label: "Run by", value: "General Secretariat for Citizenship, Ministry of the Interior" },
      { label: "Thematic units", value: "20 questions: 4 geography, 4 culture, 6 history, 6 institutions" },
      { label: "Scoring", value: "2 points per correct thematic answer, 40 in all" },
      { label: "Greek language", value: "Written, listening and speaking, 60 points" },
      { label: "Pass mark", value: "70/100 overall, with at least 20/40 and 40/60" },
      { label: "Time", value: "Part A up to 150 minutes" },
      { label: "Language", value: "Greek only" },
      { label: "Tigertest mock tests", value: "8 x 20 thematic questions in Greek, 14 as a target" },
    ],
    basedOn: "The General Secretariat for Citizenship's exam procedure guides for written and oral candidates (April 2026) and the Ministry of Education's call for examiners of 3 March 2026, checked November 2026",
    source: { name: "PEGP exam platform, General Secretariat for Citizenship (in Greek)", url: "https://exetaseis-ithageneia.ypes.gr/" },
  },
  grinsure: {
    answer:
      "Anyone who distributes insurance in Greece, as an insurance agent, coordinator of agents, broker or an insurer's distribution staff, needs a certificate of professional knowledge from the Bank of Greece. There are three certificates: insurance agent, insurance and reinsurance broker, and insurance-based investment products (IBIPs, such as unit-linked policies), the last needed on top of the first two to sell those products. The exams are written and multiple choice. Each exam has at least 60 questions drawn from a question bank that the Bank of Greece publishes with the correct answers, and you pass by answering 90% correctly. Only the list of successful candidates is published, not scores. The syllabus follows Annex XIII of Law 4583/2018, which transposed the EU Insurance Distribution Directive, with emphasis on distribution and conduct rules. Exams are held several times a year in Athens, Thessaloniki and other cities, in Greek.",
    rows: [
      { label: "Run by", value: "Bank of Greece (private insurance supervision)" },
      { label: "Certificates", value: "Insurance agent, broker, insurance-based investment products" },
      { label: "Questions", value: "At least 60, multiple choice" },
      { label: "Pass mark", value: "90% correct" },
      { label: "Question bank", value: "Published by the Bank of Greece with answers" },
      { label: "Syllabus", value: "Annex XIII of Law 4583/2018 (IDD)" },
      { label: "Language", value: "Greek" },
      { label: "Tigertest mock tests", value: "3 x 60 questions in Greek, 54 to pass" },
    ],
    basedOn: "Bank of Greece Executive Committee Act 153/2/08.01.2019 on the certification of professional knowledge for insurance distribution, Law 4583/2018 and the Bank's 2026 exam schedule as reported by the insurance press, checked November 2026",
    source: { name: "Bank of Greece Act 153/2/2019 (text on taxheaven, in Greek)", url: "https://www.taxheaven.gr/circulars/30155/153-2-2019" },
  },
  grsecurity: {
    answer:
      "To work in private security in Greece you need a work permit (άδεια εργασίας) from the Hellenic Police under Law 2518/1997, and for a Category A permit (guarding, close protection, cash transport, events and port or airport screening) a vocational training certificate from ΕΟΠΠΕΠ, Greece's national qualifications body. You first complete KEMEA's 105-hour Basic Training Programme for Private Security Personnel at a contracted training centre, then sit ΕΟΠΠΕΠ's certification exam, held in several periods a year, each with its own call. The exam has a theory part, a written test of 20 equivalent multiple-choice questions drawn electronically from the published list of topics, and a practical part, an oral test in groups of three before a three-member committee; both are compulsory. The final grade runs from 1 to 20 and 10 or more is a pass. The exam is in Greek. The work permit then lasts five years and is renewed at least one month before it expires.",
    rows: [
      { label: "Certified by", value: "ΕΟΠΠΕΠ (Greece)" },
      { label: "Before the exam", value: "KEMEA Basic Training Programme, 105 hours" },
      { label: "Theory part", value: "20 multiple-choice questions, drawn from the published list" },
      { label: "Practical part", value: "Oral test in groups of three before a committee" },
      { label: "Pass mark", value: "Final grade 10 of 20 or more" },
      { label: "Language", value: "Greek" },
      { label: "Work permit", value: "Hellenic Police, valid five years" },
      { label: "Tigertest mock tests", value: "8 x 20 theory questions in Greek, 14 as a target" },
    ],
    basedOn: "ΕΟΠΠΕΠ certification exam notices and results for private security personnel (2022 to 2026, as published by alfavita.gr), the KEMEA programme description (ΕΟΠΠΕΠ decision ΔΠ/11556/2022) and Law 2518/1997 as amended, checked November 2026",
    source: { name: "ΕΟΠΠΕΠ (in Greek)", url: "https://www.eoppep.gr/" },
  },
  bemoto: {
    answer:
      "The Belgian motorcycle theory exam covers categories A1, A2 and A and is separate from the car exam. It is taken at an approved exam centre in Flanders, Wallonia or Brussels and has 50 multiple-choice questions on a computer, on the Highway Code and safe motorcycle riding; you need at least 41 of 50 to pass. A pass is valid for three years. Brussels lets you sit it from 17 years and 9 months; Flanders sets the age by category (17 years 9 months for A1, 19 years 9 months for A2, 23 years 9 months for A). Holding A2 for at least two years exempts you from the category A theory exam. In Brussels the exam is in Dutch or French, with English or German only in booked sessions with an interpreter; ask your centre about English elsewhere. Licences: A1 from 18, A2 from 20, A from 24, or from 22 after two years on A2.",
    rows: [
      { label: "Run by", value: "Approved exam centres in Flanders, Wallonia and Brussels" },
      { label: "Questions", value: "50 multiple choice" },
      { label: "Pass mark", value: "41 of 50" },
      { label: "In English", value: "Brussels: booked sessions with an interpreter; elsewhere ask your centre" },
      { label: "Pass valid for", value: "3 years" },
      { label: "Exempt", value: "With A2 held for 2 years (for category A)" },
      { label: "Licence ages", value: "A1 from 18, A2 from 20, A from 24 (22 after 2 years of A2)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 41 to pass" },
    ],
    basedOn: "The Brussels A1/A2/A licence page (be.brussels), Vlaanderen.be's step-by-step page for licences A1, A2 and A, Autosécurité's category A guide (February 2026) and the Belgian Highway Code (Royal Decree of 1 December 1975), checked November 2026",
    source: { name: "be.brussels: training and exams for licence A1/A2/A", url: "https://be.brussels/nl/transport-mobiliteit/rijbewijs-en-kentekenbewijs/rijbewijs-behalen/rijopleiding-en-rijexamen-voor-rijbewijs-a1a2a" },
  },
  bevracht: {
    answer:
      "In Belgium the theory exam for a truck licence is taken on a computer at an approved exam centre (GOCA members such as Autoveiligheid and Autosécurité). For category C or C1 alone it is 50 multiple-choice questions in at most 50 minutes, and you pass with at least 41 correct; you can sit it from 17 years and 9 months. A professional driver also needs the certificate of professional competence (vakbekwaamheid, code 95): the combined theory exam is 100 questions in at most 100 minutes, 50 on the licence and 50 on professional competence, with at least 80 of 100 to pass, and 40 of 50 on one half exempts that half for three years. It is followed by a case-study test (8 case studies of 5 questions, 32 of 40) and an oral test of 10 questions (80 of 100). Each question has 2 or 3 options. The exam is in Dutch, French or German; for another language a sworn interpreter appointed by the centre can be booked at the candidate's cost.",
    rows: [
      { label: "Run by", value: "Approved exam centres (GOCA) in Flanders, Wallonia and Brussels" },
      { label: "C or C1 alone", value: "50 questions, max. 50 minutes, 41 to pass" },
      { label: "With professional competence (code 95)", value: "100 questions (50 + 50), max. 100 minutes, 80 to pass" },
      { label: "Case studies", value: "8 x 5 questions, max. 80 minutes, 32 of 40" },
      { label: "Oral test", value: "10 questions, max. 60 minutes, 80 of 100" },
      { label: "Answer options", value: "2 or 3 per question" },
      { label: "Languages", value: "Dutch, French, German (interpreter for others)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch, 40 to pass" },
    ],
    basedOn: "GOCA brochures for categories C/C1 and C/C1 with professional competence (16.11.2022), Vlaanderen.be's C and D licence page, the Belgian Highway Code and EU Regulations 561/2006 and 165/2014, checked November 2026",
    source: { name: "Vlaanderen.be: truck and bus licence step by step (in Dutch)", url: "https://www.vlaanderen.be/rijbewijs-c-en-d-stap-voor-stap" },
  },
  betoelating: {
    answer:
      "Anyone who wants to study medicine or dentistry at a Flemish university must first pass the admission exam (toelatingsexamen arts or tandarts) run by the Flemish government. It has two parts. In the morning, Knowledge and Insight in the Sciences (KIW) has 40 multiple-choice questions, 10 each in biology, physics, chemistry and mathematics, in 3.5 hours, with a formula sheet and a simple calculator supplied. In the afternoon, Generic Competences (GC) has 15 questions on empathy and communication (EMCO) and 25 on short scientific texts about health (VAARDIG), in 1.5 hours. Every question has four options; a right answer earns 3 points, a wrong one costs 1 and a blank scores 0, so each part is out of 120. Candidates need at least 60 out of 120 on each part and are then ranked against a fixed quota for all of Flanders: in 2026, 1,881 of 6,123 medicine candidates got a place. The exam is in Dutch only, on paper, once a year; in 2027 the medicine exam is on 2 July and the dentistry exam on 3 July.",
    rows: [
      { label: "Run by", value: "Flemish government (Department of Education)" },
      { label: "Science part (KIW)", value: "40 questions, 10 per subject, 3.5 hours" },
      { label: "Generic competences (GC)", value: "15 EMCO and 25 VAARDIG, 1.5 hours" },
      { label: "Marking", value: "+3 right, -1 wrong, 0 blank" },
      { label: "Pass mark", value: "At least 60/120 on each part, then a quota ranking" },
      { label: "Language", value: "Dutch only, on paper" },
      { label: "2027 dates", value: "Medicine 2 July, dentistry 3 July" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch, 35 as the target" },
    ],
    basedOn: "Flemish government pages on the admission exams (exam parts, answer sheet, schedule, 2026 FAQ), the KIW 2026 syllabus and the University of Antwerp's guidance, checked November 2026",
    source: { name: "Vlaamse overheid: Toelatingsexamens arts, tandarts en dierenarts (Dutch)", url: "https://www.vlaanderen.be/toelatingsexamens" },
  },
  befsmavz: {
    answer:
      "Anyone who distributes insurance in Belgium, whether as a broker, agent, sub-agent, bank employee or other person in contact with the public, must prove their professional knowledge with an exam recognised by the FSMA. Since 1 January 2021 it is split into four modules: module 1 basic knowledge (the insurance market and the insurance contract, and other legislation), module 2 non-life (liability and legal expenses, motor and assistance, property, and personal insurance other than life), module 3 life, and module 4 life insurance with an investment component. Each submodule is a separate exam of 20 multiple-choice questions with no guessing correction, taking about 30 minutes, and you pass with at least 60% per submodule. A person in contact with the public takes module 1; the person responsible for distribution also takes the modules for the products the firm sells, and module 4 counts only with module 3. Febelfin Academy, one recognised organiser, runs the exams in Dutch, French and English, in person or online with remote supervision.",
    rows: [
      { label: "Recognised by", value: "FSMA (Febelfin Academy and other recognised organisers)" },
      { label: "Modules", value: "1 basic knowledge, 2 non-life, 3 life, 4 life with investment component" },
      { label: "Per submodule", value: "20 multiple-choice questions, about 30 minutes" },
      { label: "Pass mark", value: "At least 60% per submodule" },
      { label: "Guessing correction", value: "None" },
      { label: "Who takes what", value: "Module 1 for everyone; modules 2 to 4 by product" },
      { label: "Languages", value: "Dutch, French and English (Febelfin Academy)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Dutch across all modules, 30 to pass" },
    ],
    basedOn: "Royal Decree of 18 June 2019 on professional knowledge in insurance distribution, FSMA communication FSMA_2019_14, Febelfin Academy's IDD exam pages and the Insurance Act of 4 April 2014, checked November 2026",
    source: { name: "Febelfin Academy: knowledge requirements under the IDD", url: "https://www.febelfin-academy.be/en/faq/insurances/what-are-knowledge-requirements-context-european-insurance-distribution-directive" },
  },
  rodrpciv: {
    answer:
      "The Romanian driving licence theory exam for category B is a computer test of 26 questions in 30 minutes, and you need at least 22 correct answers to pass. It is set nationally by the Ministry of Internal Affairs' driving licence directorate (DGPCI, formerly DRPCIV) and taken at your county's driving licence service. Three warm-up questions come first and do not count. Each question has three answers, and one, two or all three can be correct. The test is in Romanian; foreigners and citizens of other EU and EEA countries and Switzerland may ask for English, French or German, and Romanian citizens of the Hungarian and German minorities may use their mother tongue. You must be 18 and have trained at an authorised driving school.",
    rows: [
      { label: "Run by", value: "DGPCI (formerly DRPCIV), Ministry of Internal Affairs" },
      { label: "Questions", value: "26, after 3 unscored warm-up questions" },
      { label: "Time", value: "30 minutes" },
      { label: "Pass mark", value: "22 correct (at most 4 wrong)" },
      { label: "Answer format", value: "3 options, one to three correct" },
      { label: "Languages", value: "Romanian; English, French or German on request; Hungarian or German for minorities" },
      { label: "Minimum age (car)", value: "18" },
      { label: "Tigertest mock tests", value: "7 x 26 questions, 22 to pass" },
    ],
    basedOn: "Order MAI 268/2010 on the driving licence examination procedure (art. 5, 10 and 11, as amended to 2014), OUG 195/2002 (Codul rutier) and its implementing regulation, checked November 2026",
    source: { name: "DGPCI (Direcția Generală Permise de Conducere și Înmatriculări)", url: "https://dgpci.mai.gov.ro/" },
  },
  rocpi: {
    answer:
      "The CPI (certificat de pregătire profesională inițială) is Romania's Driver CPC initial qualification, needed to drive trucks (CPI marfă) or buses and coaches (CPI persoane) professionally. The exam is run by the Romanian Road Authority (ARR) through its county agencies after a course at an authorised training centre. The theory exam has a 2-hour paper of 100 multiple-choice questions, each with four options and one correct answer, and a 2-hour paper of six case studies; you need 70% on each before you may sit the practical exam. Since 2025 ARR also runs the CPI theory exam in English, in Bucharest only, and publishes its English question base on testare.arr.ro. A driver who already holds one CPI can add the other kind of transport with a 20-question short CPI questionnaire and the full practical exam.",
    rows: [
      { label: "Run by", value: "ARR (Autoritatea Rutieră Română) and its county agencies" },
      { label: "Theory questionnaire", value: "100 questions, 4 options, one correct, 2 hours" },
      { label: "Case studies", value: "6 cases in 2 hours, two per chapter" },
      { label: "Pass mark", value: "70% of the questions and 70% of the case-study marks" },
      { label: "Then", value: "Practical exam (a driving part and a second part)" },
      { label: "Short CPI", value: "20 questions plus the full practical, to add goods or passengers" },
      { label: "Languages", value: "Romanian; English in Bucharest on ARR's dates" },
      { label: "Tigertest mock tests", value: "4 x 50 questions at the real pace, 70% to pass" },
    ],
    basedOn: "Norms approved by Order of the Minister of Transport 1214/2015 (Annex 2, art. 4) and ARR's communiqué on exams in English (December 2024), checked November 2026",
    source: { name: "Autoritatea Rutieră Română (ARR)", url: "https://www.arr.ro/" },
  },
  rotaxi: {
    answer:
      "Every taxi driver in Romania, and every driver in rental mode (închiriere), which includes Uber and Bolt-style ride-hailing drivers under OUG 49/2019, needs a certificate of professional attestation from the Romanian Road Authority (ARR). It is issued after a 30-hour course at an authorised driving school and a written multiple-choice test (test-grilă) of 20 questions at the ARR county agency, with at least 70 percent, 14 correct answers, needed to pass. The test can be taken in Romanian or English. You must be at least 21, have held a category B licence for at least two years, be medically and psychologically fit and have a clean criminal record for the offences Law 38/2003 lists. The certificate has no end date but must be endorsed every five years.",
    rows: [
      { label: "Run by", value: "ARR (Autoritatea Rutieră Română), county agencies" },
      { label: "Questions", value: "20 multiple choice (test-grilă)" },
      { label: "Pass mark", value: "70% (14 correct)" },
      { label: "Languages", value: "Romanian or English" },
      { label: "Before the test", value: "30-hour course at an authorised driving school" },
      { label: "Minimum age", value: "21, with a B licence held 2 years" },
      { label: "Certificate", value: "No end date; endorsed every 5 years" },
      { label: "Tigertest mock tests", value: "8 x 20 questions, 14 to pass" },
    ],
    basedOn: "Law 38/2003 on taxi and rental transport (art. 26-28), the ARR training and attestation norms (Annex 7^1 to OMT 1214/2015, as amended), the ARR's 2025 notice on exams in English and OUG 49/2019 on alternative transport, checked November 2026",
    source: { name: "Autoritatea Rutieră Română (ARR)", url: "https://www.arr.ro/" },
  },
  roadmed: {
    answer:
      "There is no single national medical school entrance exam in Romania: each state university of medicine and pharmacy (UMF Carol Davila Bucharest, Iuliu Hațieganu Cluj-Napoca, Grigore T. Popa Iași, Victor Babeș Timișoara and the others) sets its own written multiple-choice test (grile) on a syllabus and textbook list it publishes each year. At UMF Carol Davila in 2026 the Medicine test had 100 questions in 2 hours 30 minutes: 60 on biology (human anatomy and physiology, compulsory) and 40 on chemistry or physics by the candidate's choice, each with one correct answer and worth one point; places go to the highest scores, with a minimum grade of 5. UMF Cluj's 2026 test covered biology and chemistry in 2 hours with multiple-answer questions. The tests are in Romanian and are usually held in July.",
    rows: [
      { label: "Run by", value: "Each university of medicine and pharmacy (UMF)" },
      { label: "Example: UMF Carol Davila 2026", value: "100 questions, 2 h 30 min" },
      { label: "Subjects (Carol Davila)", value: "Biology 60 + Chemistry or Physics 40" },
      { label: "Example: UMF Cluj 2026", value: "Biology and Chemistry, 2 hours, multiple answers" },
      { label: "Ranking", value: "By score; minimum grade 5 at Carol Davila" },
      { label: "Language", value: "Romanian" },
      { label: "Tigertest mock tests", value: "4 x 50 in Romanian (30 biology, 20 chemistry), 40 to pass" },
    ],
    basedOn: "UMF Carol Davila admission regulation 2026 (Senate, 22 January 2026) and UMF Iuliu Hațieganu Cluj admission guide 2026, checked November 2026",
    source: { name: "UMF Carol Davila: admission regulation 2026", url: "https://umfcd.ro/wp-content/uploads/2026/ADMITERE_2026/REGULAMENTUL_DE_ADMITERE/UMFCD_Regulament%20admitere%20licenta%202026_SENAT%2022.01.2026.pdf" },
  },
  rorezid: {
    answer:
      "Romania's national residency entrance exam (concursul de Rezidențiat) is run by the Ministry of Health through the Central Residency Commission at six university centres: Bucharest, Cluj-Napoca, Craiova, Iasi, Targu Mures and Timisoara. The 2026 session is on Sunday 15 November 2026, with the same model and reading list as 2025. Each domain (Medicine, Dentistry, Pharmacy) sits one national multiple-choice test of 200 questions in 4 hours, in Romanian: a quarter are single-answer questions (one correct of five, 4 points) and three quarters are multiple-answer questions (two to four correct of five, 5 points), for a maximum of 950 points. Candidates learn their score on the spot. You pass with at least 60% of the highest score achieved nationally in your domain, and residency places are chosen in score order. For Medicine the syllabus covers set chapters of Kumar and Clark's Clinical Medicine, Lawrence's General Surgery and Surgical Specialties and Sinopsis de medicina.",
    rows: [
      { label: "Run by", value: "Ministry of Health, Central Residency Commission" },
      { label: "2026 session", value: "Sunday 15 November 2026" },
      { label: "Questions", value: "200 in 4 hours, one national test per domain" },
      { label: "Question types", value: "50 single-answer, 150 multiple-answer, 5 options each" },
      { label: "Maximum score", value: "950 points (4 per single, 5 per multiple)" },
      { label: "Pass mark", value: "60% of the national top score in the domain" },
      { label: "Language", value: "Romanian" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Romanian, single answer, 60% to pass" },
    ],
    basedOn: "Ministry of Health announcements for the 2025 and 2026 sessions, the Central Residency Commission's 2025 instructions for candidates and the 2025 Medicine syllabus (kept for 2026), checked November 2026",
    source: { name: "Ministerul Sănătății: Rezidențiat", url: "https://rezidentiat.ms.ro/" },
  },
  hukresz: {
    answer:
      "Hungary's category B theory exam, officially Közlekedési alapismeretek and widely called the KRESZ exam, is taken on a computer at a centre of the KAV, the national transport exam centre. It has 55 multiple-choice questions and lasts 55 minutes, one minute per question. The questions are worth 75 points in total and you need at least 65 to pass; guides say 10 questions are worth 3 points and 45 are worth 1. Guides and driving schools say the exam is offered in Hungarian, English, German and Romanian. You may sit it from 16 years and 9 months after a driving school course, and a pass stays valid for two years while you complete the driving test, which you may take from 17.",
    rows: [
      { label: "Run by", value: "KAV Közlekedési Alkalmassági és Vizsgaközpont" },
      { label: "Questions", value: "55 multiple choice" },
      { label: "Time", value: "55 minutes" },
      { label: "Pass mark", value: "65 of 75 points" },
      { label: "Languages", value: "Hungarian, English, German, Romanian (guides)" },
      { label: "Minimum age", value: "16 years 9 months (theory), 17 (driving test)" },
      { label: "Pass valid for", value: "2 years" },
      { label: "Tigertest tests", value: "3 x 55 questions, 87% target" },
    ],
    basedOn: "KRESZ (1/1975. (II. 5.) KPM-BM decree) as in force in November 2026 and the KAV's category B exam requirements as quoted by driving schools, checked November 2026",
    source: { name: "KAV Közlekedési Alkalmassági és Vizsgaközpont", url: "https://www.vizsgakozpont.hu/" },
  },  hukreszmoto: {
    answer:
      "Motorcycle and moped learners in Hungary sit the computer-based theory exam Közlekedési alapismeretek at a centre of the KAV, the national transport exam centre, with questions for their category. For categories A1, A2 and A it has 55 multiple-choice questions in 55 minutes, worth 75 points, and you need at least 65. For the AM moped category it has 25 questions in 25 minutes, worth 35 points, and you need 30. Guides say the motorcycle and car exams can be taken in Hungarian, English, German and Romanian. AM is open from 14, A1 from 16, A2 from 18, and A from 20 after two years on A2 or from 24 without it.",
    rows: [
      { label: "Run by", value: "KAV Közlekedési Alkalmassági és Vizsgaközpont" },
      { label: "A1, A2, A", value: "55 questions, 55 minutes, 65 of 75 points to pass" },
      { label: "AM (moped)", value: "25 questions, 25 minutes, 30 of 35 points to pass" },
      { label: "Languages", value: "Hungarian, English, German, Romanian (guides)" },
      { label: "Minimum age", value: "AM 14, A1 16, A2 18, A 20 (after two years on A2) or 24" },
      { label: "Then", value: "Handling and road riding tests" },
      { label: "Tigertest tests", value: "3 x 55 questions, 87% target" },
    ],
    basedOn: "KAV curriculum and exam requirements for categories A2 (2020), A after A1/A2 (2023) and AM (2023), Government Decree 326/2011 Annex 7 and the KRESZ (1/1975. (II. 5.) KPM-BM decree) as in force in November 2026, checked November 2026",
    source: { name: "KAV Közlekedési Alkalmassági és Vizsgaközpont", url: "https://www.vizsgakozpont.hu/" },
  },
  hugki: {
    answer:
      "The GKI (gépjárművezetői képesítési igazolvány) is Hungary's EU Driver CPC, which truck and bus drivers need to drive for work. After a compulsory course of at least 44 hours (66 for truck and bus together), you sit three computer-based theory exams at a KAV centre: safe and rational driving, applying the regulations, and health, safety, service and logistics. Each has 40 multiple-choice questions in 40 minutes, and you need 30 of 40 points in each. A 120-minute written case study (60 of 100 points to pass) and practical exams follow, and everything must be passed within a year of starting the course. According to the trade press, since September 2022 the theory exams can be taken in English or Russian without an interpreter. The GKI card carries the EU code 95, is valid for five years and is renewed by periodic training of at least 35 hours.",
    rows: [
      { label: "Run by", value: "KAV Közlekedési Alkalmassági és Vizsgaközpont" },
      { label: "Theory exams", value: "3 subjects, 40 multiple-choice questions each" },
      { label: "Time", value: "40 minutes per subject" },
      { label: "Pass mark", value: "30 of 40 points in each subject" },
      { label: "Case study", value: "120 minutes, 60 of 100 points (not modelled)" },
      { label: "Languages", value: "Hungarian, English, Russian, Serbian, Ukrainian (trade press)" },
      { label: "Card valid for", value: "5 years, code 95 on the licence" },
      { label: "Tigertest tests", value: "4 x 40 questions, 75% target" },
    ],
    basedOn: "the KAV-published GKI curriculum and exam requirements (in force 17 March 2025), Decree 24/2005 GKM and EU Regulations 561/2006 and 165/2014, checked November 2026",
    source: { name: "KAV Közlekedési Alkalmassági és Vizsgaközpont", url: "https://vizsgakozpont.hu/" },
  },
  huelsoseg: {
    answer:
      "Every first driving licence in Hungary needs proof of road first aid knowledge (közúti elsősegélynyújtási ismeretek), examined only by the county and Budapest organisations of the Hungarian Red Cross (Magyar Vöröskereszt). The exam is mainly practical: you perform one-rescuer CPR, examine a casualty and put an unconscious casualty in the recovery position, then solve an \"A\" and a \"B\" task from a drawn card, such as controlling bleeding, splinting or treating a burn. The theory is asked orally, or in writing at some county organisations. There is no question count or pass mark: the examiner grades you pass or fail, and a fail-level error (for example wrong CPR depth or rate, a pressure bandage on the neck, or removing a helmet without holding the neck) or anything that would worsen the casualty fails. A course is optional; the exam is based on the book Elsősegélynyújtás mindenkinek by István Hornyák. Health professionals are exempt with their diploma, and secondary-school students with the certificate of the online first aid exam. The exam is in Hungarian.",
    rows: [
      { label: "Run by", value: "Hungarian Red Cross county and Budapest organisations" },
      { label: "Practical part", value: "CPR, casualty examination, recovery position" },
      { label: "Drawn task", value: "One \"A\" and one \"B\" task (bleeding, splints, burns...)" },
      { label: "Theory", value: "Oral, or written at some counties" },
      { label: "Result", value: "Pass or fail, no points" },
      { label: "Course", value: "Optional" },
      { label: "Language", value: "Hungarian" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Hungarian, 40 to pass" },
    ],
    basedOn: "Decree 31/1992 (XII. 19.) NM, the Hungarian Red Cross first aid exam rules (MVK-SZ-036, examinee extract 2022) and the ERC 2025 first aid and BLS guidelines as summarised for Hungary (Orvosi Hetilap 2026), checked November 2026",
    source: { name: "Decree 31/1992 (XII. 19.) NM on net.jogtar.hu (in Hungarian)", url: "https://net.jogtar.hu/jogszabaly?docid=99200031.nm" },
  },
  hubizt: {
    answer:
      "To sell insurance in Hungary as a tied agent (ügynök or többes ügynök) you need, among the routes the Insurance Act (Bit.) allows, the official exam of the Magyar Nemzeti Bank (MNB), taken after the compulsory course at a training body registered with the MNB. The exam is a Hungarian-language multiple-choice computer test, sat in the training body's exam room or online from your own computer with video and sound recording. The dependent intermediary exam has 40 questions in 40 minutes and you pass with 30 points. The independent (broker) exam has 60 questions in 60 minutes with 45 points to pass, and the differential exam that takes a tied agent to broker level has 20 questions in 20 minutes with 15 points to pass. Each test sheet is drawn from the MNB's question bank, revised most recently from 2 June 2026. The dependent exam covers three subjects set by decree 40/2015 NGM: financial and insurance market players and authorities, basic insurance concepts, and insurance contract law. Once you move on from a question you cannot change its answer.",
    rows: [
      { label: "Run by", value: "Magyar Nemzeti Bank, through registered training bodies" },
      { label: "Dependent exam", value: "40 questions, 40 minutes, pass at 30" },
      { label: "Independent exam", value: "60 questions, 60 minutes, pass at 45" },
      { label: "Differential exam", value: "20 questions, 20 minutes, pass at 15" },
      { label: "Format", value: "Multiple-choice computer test, exam room or online" },
      { label: "Language", value: "Hungarian" },
      { label: "Question bank", value: "MNB bank, revised from 2 June 2026" },
      { label: "Tigertest mock tests", value: "5 x 40 questions in Hungarian, 30 to pass" },
    ],
    basedOn: "the MNB exam rules (Vizsgaszabályzat, in force 12 June 2025), annexes 2 and 3 of decree 40/2015 (XII. 30.) NGM, and the MNB notice on the question bank of 14 May 2026, checked November 2026",
    source: { name: "MNB exam rules (Vizsgaszabályzat, in Hungarian)", url: "https://www.mnb.hu/letoltes/vizsgaszabalyzat.pdf" },
  },

  mttheory: {
    answer:
      "The Malta driving theory test is run by Transport Malta at its Theory Test Centre. It is a multiple-choice test on a touch-screen computer: 35 questions in 45 minutes, and you need at least 30 correct to pass. You must be at least 18 and hold a learner's permit for the licence category, and you show your ID card before the test. It is offered in English or Maltese. After passing, you take the practical driving test. Malta drives on the left, and the questions follow Malta's own road rules and Highway Code.",
    rows: [
      { label: "Run by", value: "Transport Malta" },
      { label: "Questions", value: "35 multiple choice, on a touch screen" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "30 of 35" },
      { label: "Languages", value: "English or Maltese" },
      { label: "Minimum age (category B)", value: "18, with a learner's permit" },
      { label: "Tigertest mock tests", value: "5 x 35 questions, 30 to pass" },
      { label: "Study material", value: "Transport Malta's Highway Code (updated July 2025)" },
    ],
    basedOn: "Transport Malta's licensing guidance and the Highway Code of Malta (updated 25 July 2025), checked November 2026",
    source: { name: "Transport Malta: Obtaining your driving licence", url: "https://www.transport.gov.mt/land/licence/obtaining-your-driving-licence-786" },
  },
  chtheory: {
    answer:
      "The Swiss basic theory test (Basis-Theorieprüfung) is the first test for a learner licence in category B (car) and categories A1 and A, taken at your canton's road traffic office. English is offered for this test only, alongside German, French and Italian. As the Aargau office describes it, there are 50 questions on a computer in 45 minutes out of 150 points, and you may collect at most 15 error points; Zurich's page lists 55 questions and 17 errors, the same 10%. Each question scores 1 to 3 error points and some have more than one right answer. If you fail, you can retake it after at least one day.",
    rows: [
      { label: "Run by", value: "Cantonal road traffic offices (Strassenverkehrsämter)" },
      { label: "Questions", value: "About 50, three options, one or two right" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass rule", value: "At most 15 error points of 150 (Zurich lists 17)" },
      { label: "Languages", value: "German, French, Italian and English" },
      { label: "Who sits it", value: "First-time learner licence applicants (A1, A, B)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 45 to pass" },
      { label: "Study material", value: "SVG, VRV and SSV (federal traffic law)" },
    ],
    basedOn: "the cantonal road traffic office pages of Zurich and Aargau and the Swiss federal road traffic law (SVG, VRV, SSV), checked November 2026",
    source: { name: "Canton of Zurich: Theorieprüfung", url: "https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/fahren-lernen/theoriepruefung.html" },
  },
  mtmoto: {
    answer:
      "The Malta motorcycle theory test is Transport Malta's theory test for a moped or motorcycle licence in categories AM, A1, A2 and A, taken on a touch-screen computer at the Theory Test Centre. Transport Malta gives the theory test as 35 multiple-choice questions in 45 minutes, with 30 correct to pass, in English or Maltese. Malta's driving licence regulations add compulsory questions for motorcycle categories on protective clothing and helmets, how visible riders are, slippery surfaces such as drain covers and road markings, and the engine cut-out switch, oil and chain. For category AM the theory test is the whole test; for A1, A2 and A a practical test follows.",
    rows: [
      { label: "Run by", value: "Transport Malta" },
      { label: "Categories", value: "AM, A1, A2 and A" },
      { label: "Questions", value: "35 multiple choice, on a touch screen" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "30 of 35" },
      { label: "Languages", value: "English or Maltese" },
      { label: "Theory test age", value: "18, or 16 for category AM (S.L. 65.18 reg. 18)" },
      { label: "Tigertest mock tests", value: "5 x 35 questions, 30 to pass" },
    ],
    basedOn: "the Motor Vehicles (Driving Licences) Regulations (S.L. 65.18), the Motor Vehicles Regulations (S.L. 65.11) and Transport Malta's licensing guidance, checked November 2026",
    source: { name: "Motor Vehicles (Driving Licences) Regulations, S.L. 65.18", url: "https://legislation.mt/eli/sl/65.18/eng" },
  },
  mtcpc: {
    answer:
      "The Driver CPC (Certificate of Professional Competence) theory test is part of the initial qualification every professional bus, coach and truck driver in Malta needs as well as the licence. Under the Motor Vehicles (Driving Licences) Regulations the theory test lasts at least four hours and has multiple-choice questions and case studies, followed by practical tests, run by Transport Malta or a body it designates. Transport Malta's guidelines for training providers describe the multiple-choice module as 80 questions in 100 minutes and the case study module as six case studies in 100 minutes, each with a 60% pass mark. The CPC lasts five years, then 35 hours of periodic training renews it.",
    rows: [
      { label: "Who needs it", value: "Drivers of buses, coaches and trucks (C1, C, D1, D) for work" },
      { label: "Theory", value: "At least 4 hours: multiple choice plus case studies" },
      { label: "Multiple-choice module", value: "80 questions in 100 minutes, 60% to pass (training-provider guidelines)" },
      { label: "Case studies", value: "6 case studies in 100 minutes, 60% to pass (training-provider guidelines)" },
      { label: "Practical", value: "Driving test of at least 90 minutes plus a 30-minute practical test" },
      { label: "Valid", value: "5 years, renewed by 35 hours of periodic training" },
      { label: "On your licence", value: "Code 95" },
      { label: "Run by", value: "Transport Malta or a designated body; courses by approved training providers" },
    ],
    basedOn: "S.L. 65.18 (Motor Vehicles (Driving Licences) Regulations) and Transport Malta's guidelines for approved training providers, checked November 2026",
    source: { name: "Motor Vehicles (Driving Licences) Regulations, S.L. 65.18", url: "https://legislation.mt/eli/sl/65.18/eng" },
  },
  mttaxi: {
    answer:
      "The Malta taxi driver theory test is the theory examination for the Taxi Driver and Area Knowledge Certificate, which you need with a practical test and 40 hours accompanying a working taxi driver to get a taxi driver permit and the driver's tag from Transport Malta. You first attend a taxi driver course of at least 46 hours with a training provider approved by Transport Malta. The Taxi Services Regulations set the theory examination at 45 minutes; Transport Malta's guidance gives 35 multiple-choice questions with 30 correct to pass, in Maltese or English.",
    rows: [
      { label: "Run by", value: "Transport Malta (Land Transport Directorate)" },
      { label: "Questions", value: "35 multiple choice (Transport Malta guidance)" },
      { label: "Time", value: "45 minutes" },
      { label: "Pass mark", value: "30 of 35 (about 85%)" },
      { label: "Course first", value: "At least 46 hours with an approved provider" },
      { label: "Then", value: "Practical test and 40 accompanied hours, 10 at night" },
      { label: "Permit age", value: "19 or over" },
      { label: "Permit and tag", value: "Up to five years, refresher course every five years" },
    ],
    basedOn: "the Taxi Services Regulations (S.L. 499.59) and Transport Malta's taxi driver guidance, checked November 2026",
    source: { name: "Taxi Services Regulations, S.L. 499.59", url: "https://legislation.mt/eli/sl/499.59/eng" },
  },
  mtguard: {
    answer:
      "In Malta no one may act as a private guard, and no agency may provide one, without a licence from the Commissioner of Police under the Private Guards and Community Officers Act (Cap. 389). Under the Private Guards Regulations an applicant shows a certificate from a training course the Commissioner has approved, such as the Award in Private Security Guard Services, unless he has served with the police, the armed forces or the prison services. Jobsplus describes that course as 40 hours in two 20-hour modules, each ending with a 1-hour written paper of true or false, multiple choice and short answer questions, with a 45% pass mark. Training providers write their own papers, so there is no fixed question count. 70% is Tigertest's readiness line for these mock tests.",
    rows: [
      { label: "Course", value: "Award in Private Security Guard Services (MQF Level 2, 4 ECTS)" },
      { label: "Modules", value: "Two of 20 hours: legislation and occupational skills; security risk and practices" },
      { label: "Assessment", value: "1-hour paper per module: true or false, multiple choice, short answers" },
      { label: "Pass mark", value: "45% per module (70% is Tigertest's target)" },
      { label: "Questions", value: "Set by the training provider; not published" },
      { label: "Entry", value: "Age 18 to 65, MQF Level 2 maths and English, clean conduct certificate (Jobsplus)" },
      { label: "Licence", value: "Private guard licence from the Commissioner of Police (Cap. 389)" },
    ],
    basedOn: "Jobsplus course sheet (June 2025), Cap. 389 and S.L. 389.01, checked November 2026",
    source: { name: "Jobsplus: Award in Private Security Guard Services", url: "https://jobsplus.gov.mt/media/jysd0buh/award-in-private-security-guard-services.pdf" },
  },
  detheorie: {
    answer:
      "The German theory test (theoretische Fahrerlaubnisprüfung) for a first class B car licence has 30 questions, answered on screen at a TÜV or DEKRA test centre: 20 from the basic material that applies to every licence class (Grundstoff) and 10 class B questions (Zusatzstoff). Each question carries 2 to 5 error points depending on its importance for road safety, 110 in all. You pass with no more than 10 error points, but two wrong 5-point questions always fail. There is no fixed time limit; the guide time is 45 minutes. The test is in German and can also be taken in several foreign languages (the FeV now lists 14), including English, Turkish, Russian and Arabic. Questions come from the official catalogue published by TÜV | DEKRA arge tp 21, revised each April and October; some have several correct answers, some ask for a number, and up to three are short videos. A reform with a smaller catalogue and equal weighting is planned for 2027.",
    rows: [
      { label: "Run by", value: "TÜV and DEKRA test centres (official test bodies)" },
      { label: "Questions", value: "30 (20 basic, 10 class B)" },
      { label: "Scoring", value: "2 to 5 error points per question, 110 in all" },
      { label: "Pass mark", value: "At most 10 error points, not two 5-point errors" },
      { label: "Time", value: "No fixed limit, guide time 45 minutes" },
      { label: "Languages", value: "German and several foreign languages incl. English" },
      { label: "Catalogue updates", value: "Each 1 April and 1 October" },
      { label: "Tigertest mock tests", value: "7 x 30 questions in German, 28 to pass" },
    ],
    basedOn: "Fahrerlaubnis-Verordnung Anlage 7, TÜV NORD and TÜV | DEKRA arge tp 21 guidance on the theory test, StVO, StVZO and StVG as in force, checked November 2026",
    source: { name: "TÜV | DEKRA arge tp 21: driving licence test", url: "https://fahrerlaubnis.tuev-dekra.de/en/" },
  },
  demotorrad: {
    answer:
      "The German motorcycle theory test (theoretische Fahrerlaubnisprüfung for classes A, A1 and A2) is taken on screen at a TÜV or DEKRA test centre. For a first licence it has 30 questions, 20 from the basic material shared by every class (Grundstoff) and 10 motorcycle questions (Zusatzstoff), each worth 2 to 5 error points, 110 in all; you pass with no more than 10 error points, but two wrong 5-point questions always fail. If you already hold another licence, such as class B, the extension test has 20 questions, 72 points and at most 6 error points. There is no fixed time limit. Moving up from A1 to A2 or from A2 to A after two years needs only a practical test, and the B196 entitlement for light motorcycles needs a training course, not a test. The test is in German and can also be taken in several foreign languages, including English.",
    rows: [
      { label: "Run by", value: "TÜV and DEKRA test centres (official test bodies)" },
      { label: "Questions, first licence", value: "30 (20 basic, 10 motorcycle)" },
      { label: "Questions, extension (e.g. from B)", value: "20, at most 6 error points" },
      { label: "Scoring", value: "2 to 5 error points per question" },
      { label: "Pass mark, first licence", value: "At most 10 of 110 error points, not two 5-point errors" },
      { label: "Time", value: "No fixed limit" },
      { label: "Languages", value: "German and several foreign languages incl. English" },
      { label: "Tigertest mock tests", value: "7 x 30 questions in German, half motorcycle topics, 28 to pass" },
    ],
    basedOn: "Fahrerlaubnis-Verordnung Anlage 7, §§ 6, 6b and 15 FeV, TÜV NORD and TÜV | DEKRA arge tp 21 guidance on the theory test, StVO and StVZO as in force, checked November 2026",
    source: { name: "TÜV | DEKRA arge tp 21: driving licence test", url: "https://fahrerlaubnis.tuev-dekra.de/en/" },
  },
  deaevo: {
    answer:
      "The German trainer aptitude exam (Ausbildereignungsprüfung) under the Ausbilder-Eignungsverordnung (AEVO) proves that someone may train apprentices in Germany's dual system. It has a written and a practical part, and each must be graded at least 'ausreichend' (sufficient). The written part covers case-based tasks from all four fields of action (check requirements and plan training, prepare training and hire apprentices, carry out training, complete training) and is meant to last three hours. At the chambers of commerce (IHKs) it is about 80 programmed multiple-choice tasks built around several case situations; each task states how many answers are correct and scores only if all of them are marked, and 50 of 100 points pass. Many IHKs now run it on a tablet or notebook. In the practical part the candidate presents a training situation (at most 15 minutes) or carries it out, followed by a technical discussion, at most 30 minutes in all. A failed exam can be repeated twice. The exam is in German and is taken at the competent chamber, usually the IHK or the Handwerkskammer; a master craftsman's exam already includes it.",
    rows: [
      { label: "Run by", value: "Competent chamber, usually IHK or Handwerkskammer" },
      { label: "Parts", value: "Written and practical, each at least 'ausreichend'" },
      { label: "Written part", value: "Case-based tasks from all four fields of action, 3 hours" },
      { label: "Tasks at the IHKs", value: "About 80, multiple answers possible, all or nothing" },
      { label: "Pass mark (written)", value: "50 of 100 points" },
      { label: "Practical part", value: "Presentation or demonstration (up to 15 min) plus discussion, up to 30 min" },
      { label: "Retakes", value: "Two" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in German, 35 to pass" },
    ],
    basedOn: "Ausbilder-Eignungsverordnung § 4, the BIBB Rahmenplan of July 2023 and the exam guidance of several IHKs (Darmstadt, Bonn/Rhein-Sieg, Gießen-Friedberg), checked November 2026",
    source: { name: "Ausbilder-Eignungsverordnung (AEVO), gesetze-im-internet.de", url: "https://www.gesetze-im-internet.de/ausbeignv_2009/" },
  },
  de34a: {
    answer:
      "The Sachkundeprüfung under § 34a of the German Trade Regulation Act (GewO) is the competence exam for security work, taken before a chamber of commerce (IHK). It is compulsory for security business owners and managers and for guards on patrols in public spaces or publicly accessible private areas, store detectives, door staff at discotheques, and those in charge at refugee accommodation and access-controlled major events. The written part lasts 120 minutes and is digital multiple choice; since 1 July 2025 it has 82 tasks for 120 points (older guides give 72 questions), and a task can have up to two correct answers. You pass the written part with at least 50 percent of the points and then take an oral exam of about 15 minutes, with up to five candidates, also passed at 50 percent. The exam is in German, no aids are allowed, and you may retake it as often as you need. Subjects follow § 7 of the Bewachungsverordnung: public security law and trade law, data protection, the civil code, criminal law and procedure with weapons, the accident prevention rules for guarding services, dealing with people, and security technology.",
    rows: [
      { label: "Run by", value: "IHK (German chambers of commerce)" },
      { label: "Written part", value: "120 minutes, digital multiple choice" },
      { label: "Tasks", value: "82 tasks, 120 points (since 1 July 2025; 72 before)" },
      { label: "Pass mark", value: "50 percent of the points in each part" },
      { label: "Oral part", value: "About 15 minutes, up to 5 candidates" },
      { label: "Language", value: "German" },
      { label: "Retakes", value: "Unlimited" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in German, 25 to pass" },
    ],
    basedOn: "§ 34a GewO, the Bewachungsverordnung (BewachV) of 2019, the DIHK Rahmenplan for the Sachkundeprüfung and the exam pages of IHK Hannover and IHK Emden, checked November 2026",
    source: { name: "IHK Hannover: Sachkundeprüfung Bewachungsgewerbe", url: "https://www.ihk.de/hannover/hauptnavigation/ausbildung-und-weiterbildung/pruefungen-und-unterrichtungen/sach-und-fachkundepruefungen-unterrichtungen/sachkundepruefung-bewachungsgewerbe-5137130" },
  },
  deheilpr: {
    answer:
      "In Germany anyone who wants to practise medicine without a doctor's licence (Approbation) needs a permit under the Heilpraktikergesetz. Before it is granted, the local health office checks in a knowledge test (Heilpraktikerüberprüfung) whether the candidate would be a danger to public health or to patients. The written part has 60 multiple-choice questions in 120 minutes; at least 45 correct answers (75 percent) admit the candidate to the oral and practical part, chaired by a public health doctor (Amtsarzt) with assessors, which decides the result. The content follows the federal health ministry's guidelines of 7 December 2017: law (Heilpraktikergesetz, Infection Protection Act, patients' rights, advertising law), hygiene, emergencies, medical terminology, anatomy, physiology and pathology, and recognising physical and mental illness in all age groups. Dates and deadlines are set by the states and authorities; in Bavaria the written part is held on fixed days in March and October. A licence limited to psychotherapy has its own shorter written test.",
    rows: [
      { label: "Run by", value: "Local health office (Gesundheitsamt) or district authority" },
      { label: "Written part", value: "60 multiple-choice questions, 120 minutes" },
      { label: "Pass mark", value: "At least 45 correct (75 percent)" },
      { label: "Then", value: "Oral and practical part chaired by an Amtsarzt" },
      { label: "Content", value: "Federal guidelines of 7 December 2017" },
      { label: "Tigertest mock tests", value: "3 x 60 questions in German, 45 to pass" },
    ],
    basedOn: "Heilpraktikergesetz and its implementing regulation, the BMG guidelines of 7 December 2017 and the guidance sheets of the Landratsamt München (July 2025) and Fürstenfeldbruck (September 2025), checked November 2026",
    source: { name: "Landratsamt München: guidance sheet on the Heilpraktiker knowledge test (PDF, German)", url: "https://www.landkreis-erding.de/media/23374/merkblatt-heilpraktiker-stand-juli-2023.pdf" },
  },

  dejagd: {
    answer:
      "A first German hunting licence (Jagdschein) needs a passed Jägerprüfung under § 15 of the Federal Hunting Act. It has a written, an oral and a practical part, and each state (Land) sets the details. In Bavaria, whose format Tigertest follows, the written part is 100 multiple-choice questions in 100 minutes: 16 each from hunting weapons and traps, game biology, law, game management and hunting practice, and hunting dogs, and 20 from conservation, farming, forestry and damage prevention. A candidate fails with more than 25 questions wrong, incomplete or unanswered; a question can have more than one correct answer. Then come an oral exam in all six subject areas and a practical part with weapon handling and rifle shooting (four shots at a roe buck target at 100 m, at least three hits). Bavaria's Landesamt für Maß und Gewicht runs the exam four times a year; the minimum age is 15 and candidates must prove theoretical and practical training. A licence from any state is valid throughout Germany.",
    rows: [
      { label: "Run by", value: "Each Land; in Bavaria the Landesamt für Maß und Gewicht" },
      { label: "Written part (Bavaria)", value: "100 multiple-choice questions in 100 minutes" },
      { label: "Pass mark (Bavaria)", value: "At most 25 wrong, incomplete or unanswered" },
      { label: "Subject areas", value: "Six, 16 questions each, conservation 20" },
      { label: "Then", value: "Oral exam and practical part with rifle shooting" },
      { label: "Language", value: "German" },
      { label: "Tigertest mock tests", value: "2 x 100 questions in German, 75 to pass" },
    ],
    basedOn: "Bundesjagdgesetz § 15, the Bavarian Jäger- und Falknerprüfungsordnung (JFPO §§ 10 to 15) and the Bayernportal page on the Jägerprüfung, checked November 2026",
    source: { name: "BAYERN.RECHT: Jäger- und Falknerprüfungsordnung (JFPO, in German)", url: "https://www.gesetze-bayern.de/Content/Document/BayJFPO/true" },
  },

  ptmoto: {
    answer:
      "Portugal's motorcycle theory exam is the IMT's computer theory test (exame de código) for categories A1, A2 and A, taken at an exam centre after enrolling at a driving school. A candidate with no licence answers 40 multiple-choice questions in 40 minutes: 30 on the rules common to all vehicles and 10 on the motorcycle programme (protective gear, being seen, handling, road surfaces and the machine), and passes with at least 36 correct. A holder of a car licence (B or B1) seeking A2 or A answers only the 10 motorcycle questions in 10 minutes and needs 9 right. The test is in Portuguese; a candidate without enough Portuguese can ask the IMT for a translated test. A pass is valid for one year. Minimum ages are 16 for A1 (with a parent's consent under 18), 18 for A2, and 24 for A, or 20 after two years with A2.",
    rows: [
      { label: "Set by", value: "IMT (Instituto da Mobilidade e dos Transportes)" },
      { label: "Questions", value: "40 (30 common + 10 motorcycle)" },
      { label: "Time", value: "40 minutes" },
      { label: "Pass mark", value: "36 of 40 (90%)" },
      { label: "Car licence holders (A2 or A)", value: "10 motorcycle questions, 10 minutes, 9 to pass" },
      { label: "Language", value: "Portuguese; a translated test (including English) on request" },
      { label: "Theory pass valid", value: "1 year" },
      { label: "Minimum age", value: "A1 16, A2 18, A 24 (20 after 2 years of A2)" },
      { label: "Tigertest mock tests", value: "5 x 40 questions, 36 to pass" },
    ],
    basedOn: "Regulamento da Habilitação Legal para Conduzir (Decreto-Lei 138/2012), arts. 20, 43, 44 (as amended by Decreto-Lei 114/2026), 46 and 47 and Annex VII, the IMT's motorcycle licence page and the Código da Estrada as amended to Lei 24/2025, checked November 2026",
    source: { name: "IMT, cartas de condução de motociclos", url: "https://www.imt-ip.pt/condutores/informacoes-gerais/quero-ser-condutor/cartas-de-conducao-de-motociclos/" },
  },
  ptcam: {
    answer:
      "The CAM exam (exame do Certificado de Aptidão para Motorista) is the written test that Portugal's IMT sets at the end of the Driver CPC initial qualification course, common or accelerated, which professional truck (C, CE) and bus (D, DE) drivers must complete at a recognised training provider. It has 60 questions, four-option multiple choice, direct answer or a mix of the two, in 2 hours. Every question carries equal weight on a 0 to 100 scale and you pass with at least 60%. Only candidates who finished the course less than two years earlier are admitted, and the training provider registers them. The CAM is valid for five years, renewed with periodic training, and for drivers resident in Portugal the qualification is shown by code 95 on the driving licence. The test is in Portuguese.",
    rows: [
      { label: "Run by", value: "IMT (Instituto da Mobilidade e dos Transportes)" },
      { label: "Questions", value: "60, multiple choice and/or direct answer" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "60% (36 of 60), equal weight per question" },
      { label: "Admission", value: "Initial qualification course finished less than 2 years earlier" },
      { label: "CAM valid", value: "5 years; code 95 on the licence" },
      { label: "Language", value: "Portuguese" },
      { label: "Tigertest mock tests", value: "3 x 60 questions in Portuguese, 36 to pass" },
    ],
    basedOn: "Despacho IMTT n.º 26482/2009 (CAM exam conditions), Decreto-Lei 126/2009 as republished by Decreto-Lei 102-C/2020, and gov.pt, checked November 2026",
    source: { name: "IMT: Driver CPC training and certification", url: "https://www.imt-ip.pt/?p=5600" },
  },
  pttvde: {
    answer:
      "To drive for a TVDE operator in Portugal (ride-hailing booked through an electronic platform), you need the TVDE driver certificate (certificado de motorista de TVDE) issued by the IMT (Instituto da Mobilidade e dos Transportes). You first complete an initial course of at least 50 hours at a driving school or IMT-recognised training entity, attending at least 80% of each module, and then pass the final assessment at the IMT or an IMT-authorised exam centre: 30 multiple-choice questions, passed with at least 27 correct. Press reports give 60 minutes and one retake on request within 10 working days. The test is in Portuguese, and since Lei 59/2026 (in force 1 September 2026) the course also checks functional command of Portuguese. You need a category B licence held for more than three years with the group 2 endorsement and a clean record. The certificate is valid for five years and is renewed with an 8-hour continuing course. Holders of a valid taxi driver certificate need neither the course nor the exam. The IMT publishes the list of questions the final assessment draws on.",
    rows: [
      { label: "Run by", value: "IMT or an IMT-authorised exam centre" },
      { label: "Before the exam", value: "Initial course, at least 50 hours" },
      { label: "Questions", value: "30 multiple choice" },
      { label: "Pass mark", value: "27 of 30 (90%)" },
      { label: "Time", value: "60 minutes (press reports)" },
      { label: "Language", value: "Portuguese" },
      { label: "Certificate valid", value: "5 years, renewable" },
      { label: "Tigertest mock tests", value: "5 x 30 questions in Portuguese, 27 to pass" },
    ],
    basedOn: "Lei 45/2018 as republished by Lei 59/2026 (arts. 10, 10-A, 11 to 15 and 19), Portaria 293/2018 as amended by Portaria 344/2024, and the IMT page on TVDE driver certification, checked November 2026",
    source: { name: "IMT: TVDE driver certification", url: "https://www.imt-ip.pt/?p=10228" },
  },
  ptvigil: {
    answer:
      "To get the professional card of a private security guard (vigilante) in Portugal, candidates complete training at an authorised training provider (the base module common to every speciality, with first aid and fire prevention units, plus the vigilante module, under Portaria 148/2014) and then pass the PSP's theory exam at the Centro Nacional de Exames de Segurança Privada (CNESP). The training provider books the exam through the PSP's SIGESP system. It is taken on computer in an approved exam room: 20 questions in 40 minutes, either multiple choice with two to four options and one correct answer, or true/false, some with figures or images. You pass with at least 10 correct answers. A candidate without sufficient Portuguese is not admitted. After a fail a review can be requested within 48 hours, and a pass counts for six months toward the card application. The card is issued by the PSP and is valid for five years. The test is in Portuguese.",
    rows: [
      { label: "Run by", value: "PSP, Departamento de Segurança Privada (CNESP)" },
      { label: "Questions", value: "20, multiple choice (2 to 4 options) or true/false" },
      { label: "Time", value: "40 minutes" },
      { label: "Pass mark", value: "At least 10 correct (50%)" },
      { label: "Where", value: "On computer in a CNESP exam room" },
      { label: "Booking", value: "By the training provider, through SIGESP" },
      { label: "Pass counts for", value: "6 months toward the card application" },
      { label: "Professional card", value: "Issued by the PSP, valid 5 years" },
      { label: "Language", value: "Portuguese" },
      { label: "Tigertest mock tests", value: "8 x 20 questions in Portuguese, 10 to pass" },
    ],
    basedOn: "Despacho n.º 8270/2019 of the PSP (regulation of the private security theory exam), Lei 34/2013 as amended by Lei 46/2019 and Portaria 148/2014 as amended by Portaria 114/2015, checked November 2026",
    source: { name: "Diário da República: Despacho n.º 8270/2019", url: "https://diariodarepublica.pt/dr/detalhe/despacho/8270-2019-124780748" },
  },
  escapcond: {
    answer:
      "Spain's Driver CPC initial qualification (certificado de aptitud profesional, CAP inicial) is required by Real Decreto 284/2021 for professional drivers of trucks (licence categories C1 and C) and buses (D1 and D). Candidates first complete a course at an approved centre, 280 hours in the ordinary route or 140 in the accelerated one, and must then pass the exam within a year. Each comunidad autónoma's transport department runs the exam, at least six times a year. It has 100 multiple-choice questions with four options and one correct answer, and lasts at least two hours. A right answer scores 1 point, a wrong one loses 0.5 and a blank scores nothing; the pass is half the possible points, 50. 25 of the 100 questions are on the candidate's speciality, goods or passengers; a holder adding the other speciality takes only that course part and that part of the exam. The common syllabus covers the driveline and fuel-efficient driving, brakes and safety systems, traffic hazards, drivers' hours (Regulation 561/2006), the tachograph, health, emergencies and crime prevention; goods add loading, transport documents, CMR and cabotage, passengers add passenger safety, school transport and passenger rights. Tigertest's questions are in Spanish.",
    rows: [
      { label: "Run by", value: "Each comunidad autónoma's transport department" },
      { label: "Before the exam", value: "Course of 280 h (ordinary) or 140 h (accelerated)" },
      { label: "Questions", value: "100, four options, one correct (25 on goods or passengers)" },
      { label: "Marking", value: "+1 right, -0.5 wrong, blank 0" },
      { label: "Pass mark", value: "50 points, half the possible" },
      { label: "Time", value: "At least 2 hours" },
      { label: "Sittings", value: "At least six a year in each region" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Spanish, 34 to pass" },
    ],
    basedOn: "Real Decreto 284/2021 (arts. 5, 6, 16, 17 and Annexes I and V) as amended by Real Decreto 487/2026, Regulation (EC) 561/2006 and Regulation (EU) 165/2014 as in force, checked November 2026",
    source: { name: "BOE: Real Decreto 284/2021 (Driver CPC qualification), consolidated", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-6624" },
  },
  espolicia: {
    answer:
      "The knowledge test (prueba de conocimientos) is the first stage of the competitive entrance exam (oposición) for the Escala Básica, rank of Policía, of Spain's National Police. Under the 2026 call (Resolución de 7 de julio de 2026, BOE of 10 July 2026) it is a written paper of 100 questions with three options, one correct, answered in 50 minutes, on an official syllabus of 45 topics in three blocks: legal sciences, social sciences and technical-scientific subjects. The score is [correct − wrong/(options − 1)] × 10 / questions, so each wrong answer cancels half a right one and blanks score nothing, on a 0 to 10 scale. Candidates need at least 3 points, and only the best go on, up to 1.75 per open place, so the real cut-off is higher. The test is eliminatory and taken in the same sitting as the psychometric aptitude tests; physical tests, a medical and an interview follow. The 2026 call offers 2,704 places (2,163 open, 541 reserved for professional soldiers and sailors). The exam is in Spanish; candidates must hold Spanish nationality, a Bachiller, a car licence and at least A2 in English or French.",
    rows: [
      { label: "Run by", value: "Dirección General de la Policía (Ministry of the Interior)" },
      { label: "Questions", value: "100, three options each" },
      { label: "Time", value: "50 minutes" },
      { label: "Scoring", value: "Each wrong answer takes off half a correct one; 0 to 10" },
      { label: "To go on", value: "At least 3, then ranked: best 1.75 per open place" },
      { label: "Syllabus", value: "45 topics: legal, social, technical-scientific" },
      { label: "Language", value: "Spanish" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Spanish, 35 to pass" },
    ],
    basedOn: "the 2026 call for the Escala Básica of the Policía Nacional (Resolución de 7 de julio de 2026, BOE-A-2026-15055) and the laws on its syllabus as in force, checked November 2026",
    source: { name: "BOE: 2026 call for the Policía Nacional Escala Básica", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-15055" },
  },
  esguardia: {
    answer:
      "The Guardia Civil entrance exam (oposiciones a la Escala de Cabos y Guardias) is called each year by the Dirección General de la Guardia Civil in Spain's official gazette, the BOE; the 2026 call offered 3,240 places and its first test was held on 11 July 2026 at 20 venues. The knowledge test lasts 140 minutes in all and has four parts: a spelling test and a grammar test of 20 sentences, both pass or fail (six or more errors fail); 100 multiple-choice questions on the official syllabus, each with four options and one correct answer, scored 0 to 100 with a minimum of 50; and 20 English questions, with a minimum of 8. Wrong answers are penalised (each cancels a third of a right one) and blank answers are not. The same day candidates take a psychotechnical test; physical tests, an interview, a medical and a merit assessment follow. The syllabus has 25 topics: human rights, equality, the Constitution, EU law, criminal and procedural law, administrative and data protection law, immigration, public and private security, the Guardia Civil's own laws and history, ethics, juvenile justice, gender violence, arms and explosives, customs, civil protection, ICT and topography, English and Spanish. The exam is in Spanish.",
    rows: [
      { label: "Run by", value: "Dirección General de la Guardia Civil (Ministry of the Interior), call in the BOE" },
      { label: "Knowledge questions", value: "100, four options, one correct" },
      { label: "Marking", value: "Wrong answers cost a third; blanks score nothing" },
      { label: "Minimum", value: "50 of 100 points" },
      { label: "Time", value: "140 minutes for the whole knowledge test" },
      { label: "Other parts", value: "Spelling, grammar (pass/fail), English (8 of 20)" },
      { label: "Places (2026)", value: "3,240" },
      { label: "Language", value: "Spanish" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Spanish, 32 to pass" },
    ],
    basedOn: "Resolución 160/38243/2026 (BOE 8 May 2026), the Guardia Civil temario of 3 October 2022 as updated on 29 May 2023, and the laws it lists as in force, checked November 2026",
    source: { name: "BOE: Guardia Civil Escala de Cabos y Guardias call, 2026", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-9982" },
  },
  esvigilante: {
    answer:
      "To work as a private security guard (vigilante de seguridad) in Spain you need a licence (habilitación) and the professional ID card (TIP) issued through the Ministry of the Interior, which means passing the selection tests the Secretaría de Estado de Seguridad calls each year and the Policía Nacional runs. In 2026 there are three calls (01, 02 and 03/2026) under rules published in the BOE on 14 January 2026. Candidates first need the diploma of a pre-licence training course of at least 180 hours at an accredited centre. The knowledge test is 100 multiple-choice questions in 50 minutes on the official common programme, each with three options and one correct answer. Each wrong answer cancels half a right one and blank answers score nothing; the result is out of 10 and 5 is the pass mark. There are also eliminatory physical tests (pass or fail). The programme covers the Constitution, criminal law and procedure, the Private Security Act (Ley 5/2014), employment law, professional conduct and communication, security systems, access control and alarms, and fire, first aid, radio and firearms safety. The test is in Spanish.",
    rows: [
      { label: "Run by", value: "Ministry of the Interior (Secretaría de Estado de Seguridad), tests run by the Policía Nacional" },
      { label: "Questions", value: "100, three options, one correct" },
      { label: "Time", value: "50 minutes" },
      { label: "Marking", value: "Each wrong answer cancels half a right one; blanks score nothing" },
      { label: "Pass mark", value: "5 out of 10" },
      { label: "Other tests", value: "Physical tests, pass or fail" },
      { label: "Before the test", value: "Training course of at least 180 hours" },
      { label: "Calls (2026)", value: "Three: 01, 02 and 03/2026" },
      { label: "Language", value: "Spanish" },
      { label: "Tigertest mock tests", value: "4 x 50 questions in Spanish, 34 to pass" },
    ],
    basedOn: "Resolución de 9 de enero de 2026 of the Secretaría de Estado de Seguridad (BOE 14 January 2026), Ley 5/2014 de Seguridad Privada and the laws in the Anexo III programme as in force, checked November 2026",
    source: { name: "BOE: rules for the 2026 security guard tests", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-813" },
  },
  sbipo: {
    answer:
      "The SBI PO Preliminary Examination is an online objective test of 100 marks in one hour, with separate timing for each section: English Language 40 questions in 20 minutes, Quantitative Aptitude 30 questions in 20 minutes and Reasoning Ability 30 questions in 20 minutes. This is the pattern in SBI's 2026 advertisement; earlier cycles had 30, 35 and 35 questions. A quarter of a question's marks is deducted for every wrong answer. There is no sectional cut-off in the Prelims: candidates are ranked by category on their total marks and about ten times the vacancies are called for the Main Examination. Prelims marks are not counted in the final merit list.",
    rows: [
      { label: "Questions", value: "100" },
      { label: "Time", value: "1 hour, 20 minutes per section" },
      { label: "Sections", value: "English 40, Quantitative Aptitude 30, Reasoning Ability 30" },
      { label: "Marks", value: "100 in all" },
      { label: "Negative marking", value: "1/4 of the question's marks per wrong answer" },
      { label: "Cut-off", value: "No sectional cut-off; about 10 times the vacancies per category go to the Mains" },
      { label: "Given by", value: "State Bank of India (CRPD), online" },
      { label: "Next stages", value: "Main Examination, then psychometric test, group exercise and interview" },
    ],
    basedOn: "the SBI advertisement CRPD/PO/2026-27/09 (Recruitment of Probationary Officers, 18 June 2026), section 8, Selection Procedure",
    source: { name: "SBI Careers", url: "https://sbi.bank.in/web/careers/current-openings" },
  },
  sbiclerk: {
    answer:
      "The SBI Clerk (Junior Associates) Preliminary Examination is one online objective test of 100 questions for 100 marks in one hour, with each section timed separately: English Language 30 questions in 20 minutes, Numerical Ability 35 in 20 minutes and Reasoning Ability 35 in 20 minutes. A quarter of a question's marks is deducted for each wrong answer. There are no minimum qualifying marks for any section or for the total: SBI shortlists about ten times the vacancies in each category for the Main exam by aggregate marks, and only Main exam marks count in the final merit list. The 2026 advertisement set the Prelims tentatively for September 2026.",
    rows: [
      { label: "Questions", value: "100 (five options each in past papers)" },
      { label: "Time", value: "1 hour, 20 minutes per section" },
      { label: "Sections", value: "English 30, Numerical Ability 35, Reasoning Ability 35" },
      { label: "Marks", value: "1 per question, 100 in all" },
      { label: "Negative marking", value: "1/4 mark per wrong answer" },
      { label: "Result", value: "No sectional cutoff; about 10 times the vacancies called to the Mains by total marks" },
      { label: "Given by", value: "State Bank of India (CRPD), online" },
      { label: "Medium", value: "English test in English; the others in English, Hindi and, in many states, the state's language" },
    ],
    basedOn: "SBI's Recruitment of Junior Associates (Customer Support & Sales) advertisement CRPD/CR/2026-27/17 (registration 11 to 31 August 2026), section 4, Selection Procedure",
    source: { name: "State Bank of India Careers", url: "https://sbi.bank.in/web/careers/current-openings" },
  },
  iimcat: {
    answer:
      "CAT 2026, the Common Admission Test of the Indian Institutes of Management, is a 120-minute computer-based test held on Sunday, 29 November 2026 in three sessions, convened this year by IIM Indore. It has three sections in a fixed order, Verbal Ability and Reading Comprehension, Data Interpretation and Logical Reasoning, and Quantitative Ability, with exactly 40 minutes for each and no switching between sections. A correct answer earns 3 marks; a wrong multiple-choice answer loses 1 mark, while non-MCQ questions, where you type the answer, carry no penalty. An on-screen calculator is available, CAT has no defined syllabus, and the IIMs do not publish the number of questions. The score is valid until 31 December 2027, and each IIM sets its own cut-offs and selection process.",
    rows: [
      { label: "Duration", value: "120 minutes" },
      { label: "Sections", value: "VARC, DILR and QA, in a fixed order, 40 minutes each" },
      { label: "Question types", value: "Multiple choice, and non-MCQ items where you type the answer" },
      { label: "Marking", value: "+3 correct; -1 for a wrong MCQ; 0 for a wrong non-MCQ or a skipped question" },
      { label: "Calculator", value: "On-screen calculator only" },
      { label: "Test date", value: "29 November 2026, three sessions, about 170 cities" },
      { label: "Fee", value: "Rs 2,700; Rs 1,350 for SC, ST and PwBD candidates" },
      { label: "Score valid", value: "Until 31 December 2027" },
    ],
    basedOn: "the CAT 2026 press release of IIM Indore (26 July 2026), the CAT 2026 Information Bulletin and the CAT 2026 FAQs on iimcat.ac.in",
    source: { name: "CAT 2026 official website", url: "https://iimcat.ac.in" },
  },
  ibpsrrb: {
    answer:
      "The IBPS RRB Office Assistant (Multipurpose) Preliminary Examination, often called IBPS RRB Clerk, is one online objective paper of 80 questions in 45 minutes, with each test timed separately: Reasoning 40 questions in 25 minutes and Numerical Ability 40 questions in 20 minutes. Each question carries one mark and a quarter of a mark is deducted for every wrong answer. Candidates must clear a minimum cutoff set by IBPS in both tests; Prelims is qualifying for the Main examination, and only Main marks count for the final merit list and provisional allotment to a Regional Rural Bank. Under the CRP RRBs-XV notification of 1 September 2026, the Prelims is scheduled for November or December 2026.",
    rows: [
      { label: "Questions", value: "80 (five options each in past papers)" },
      { label: "Time", value: "45 minutes: Reasoning 25, Numerical Ability 20" },
      { label: "Sections", value: "Reasoning 40, Numerical Ability 40" },
      { label: "Marks", value: "1 per question, 80 in all" },
      { label: "Negative marking", value: "1/4 mark per wrong answer" },
      { label: "Result", value: "A cutoff in both tests, set by IBPS, then the Mains" },
      { label: "Given by", value: "Institute of Banking Personnel Selection (IBPS), online" },
      { label: "Medium", value: "English, Hindi or the state's listed language" },
    ],
    basedOn: "the IBPS CRP RRBs-XV notification of 1 September 2026, section D (Online Examination Structure) and E (Penalty for Wrong Answers)",
    source: { name: "IBPS", url: "https://www.ibps.in" },
  },
  delhipolice: {
    answer:
      "The Delhi Police Constable (Executive) Computer Based Examination (CBE) is conducted by the Staff Selection Commission for Delhi Police. It is one objective paper of 100 multiple-choice questions for 100 marks in 90 minutes: General Knowledge and Current Affairs 50, Reasoning 25, Numerical Ability 15, and Computer Fundamentals, MS Excel, MS Word, Communication, Internet, WWW and Web Browsers 10, at matriculation level, in English and Hindi. Each wrong answer loses 0.25 marks. Candidates who reach the cut-off marks are shortlisted for the Physical Endurance and Measurement Test and document verification with Delhi Police, and the final merit list follows the CBE marks.",
    rows: [
      { label: "Questions", value: "100 (GK 50, Reasoning 25, Numerical Ability 15, Computer 10)" },
      { label: "Time", value: "90 minutes, no sectional timing" },
      { label: "Marks", value: "1 per right answer, 100 in all" },
      { label: "Negative marking", value: "0.25 per wrong answer" },
      { label: "Cut-off for PE&MT", value: "UR 35, SC/ST/OBC/EWS 30, ex-servicemen 25 (normalised marks)" },
      { label: "Level", value: "Matriculation (Class 10)" },
      { label: "Language", value: "English and Hindi" },
      { label: "Next stages", value: "PE&MT and document verification by Delhi Police, medical examination" },
      { label: "Given by", value: "Staff Selection Commission, computer-based, for Delhi Police" },
    ],
    basedOn: "the SSC notice for the Constable (Executive) Male and Female in Delhi Police Examination, 2025 (22 September 2025)",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in" },
    tigertest:
      "Tigertest has two full Delhi Police Constable mock tests of 100 questions in 90 minutes and eight topic drills: four for general knowledge, two for reasoning, one for numerical ability and one for computer. It is free to start with no account required; scores are percent correct, with negative marking explained rather than applied.",
  },
  biharpolice: {
    answer:
      "The Bihar Police Constable written exam is set by the Central Selection Board of Constable (CSBC), Bihar, for Constable posts in Bihar Police and the Bihar Special Armed Police. Under Advertisement No. 01/2025 (19,838 posts) it is one objective OMR paper of 100 questions in 2 hours, one mark each, at Class 10 (Matric) level on Hindi, English, Mathematics, Social Science, Science and General Knowledge with current affairs. The advertisement mentions no deduction for wrong answers. Candidates under 30% are out; the written exam only shortlists about five times the vacancies for the physical efficiency test, whose marks make the final merit list.",
    rows: [
      { label: "Questions", value: "100 objective (1 mark each, 100 marks), OMR sheet" },
      { label: "Time", value: "2 hours" },
      { label: "Subjects", value: "Hindi, English, Maths, Social Science, Science, GK and current affairs (Class 10 level)" },
      { label: "Negative marking", value: "None mentioned in Advt. 01/2025; check your notice" },
      { label: "Minimum", value: "30% to stay in; written exam is qualifying only" },
      { label: "Latest exam", value: "16 July to 3 August 2025 (Advt. 01/2025, 19,838 posts)" },
      { label: "Next stage", value: "Physical efficiency test (final merit on its marks)" },
      { label: "Given by", value: "Central Selection Board of Constable (CSBC), Bihar" },
    ],
    basedOn: "CSBC Advertisement No. 01/2025 and its exam notice of 12 June 2025, checked November 2026",
    source: { name: "Central Selection Board of Constable, Bihar", url: "https://csbc.bihar.gov.in" },
  },
  rajpolice: {
    answer:
      "The Rajasthan Police Constable written exam is set by Rajasthan Police for constable posts. As guides report the 2025 notification, it has 150 objective questions in 2 hours, in three parts: logical ability, reasoning and basic computer knowledge 60; general knowledge, general science, social science, current affairs and laws on crimes against women and children 45; and Rajasthan's history, culture, geography, economy and polity 45. A quarter of a question's marks is taken off for each wrong answer. There is no Hindi language section; the paper is set in Hindi and English. The latest written exam was held on 13 and 14 September 2025; candidates who clear it go on to physical tests and document checks.",
    rows: [
      { label: "Questions", value: "150 objective (1 mark each, per guides)" },
      { label: "Time", value: "2 hours" },
      { label: "Parts", value: "Reasoning and computer 60, GK with laws on women and children 45, Rajasthan GK 45" },
      { label: "Negative marking", value: "A quarter of a question's marks per wrong answer (per guides)" },
      { label: "Latest exam", value: "13 and 14 September 2025 (notification of 9 April 2025)" },
      { label: "Next stages", value: "Physical efficiency and standards tests, documents and medical" },
      { label: "Given by", value: "Rajasthan Police" },
    ],
    basedOn: "the Rajasthan Police constable recruitment of 2025 as reported by exam guides, checked November 2026",
    source: { name: "Rajasthan Police", url: "https://police.rajasthan.gov.in" },
  },
  mppolice: {
    answer:
      "The MP Police Constable written exam is the Police Constable Recruitment Test of the Madhya Pradesh Employees Selection Board (MPESB). Guides report 100 objective questions worth 1 mark each, 100 marks in all, in 2 hours, with no negative marking, in three parts: General Knowledge and Reasoning 40, Intellectual and Mental Ability 30, and Science and Simple Arithmetic 30. The latest recruitment, for 7,500 posts, held its online written exam from 30 October 2025; candidates shortlisted on written marks go on to the physical tests.",
    rows: [
      { label: "Questions", value: "100 objective (1 mark each, 100 marks)" },
      { label: "Time", value: "2 hours" },
      { label: "Parts", value: "GK and Reasoning 40, Intellectual and Mental Ability 30, Science and Simple Arithmetic 30" },
      { label: "Negative marking", value: "None (per guides)" },
      { label: "Latest exam", value: "From 30 October 2025, online (7,500 posts)" },
      { label: "Next stages", value: "Physical tests, document verification and medical" },
      { label: "Given by", value: "Madhya Pradesh Employees Selection Board (MPESB)" },
    ],
    basedOn: "the MPESB Police Constable Recruitment Test 2025 as reported by exam guides, checked November 2026",
    source: { name: "Madhya Pradesh Employees Selection Board", url: "https://esb.mp.gov.in" },
  },
  jkssbja: {
    answer:
      "The JKSSB Junior Assistant written test is set by the Jammu and Kashmir Services Selection Board. Its syllabus (notice of 23 December 2025) is one objective paper of 80 marks in 80 minutes in four units of 20 marks: General English, General Awareness with special reference to J&K UT, Numerical and Reasoning Ability, and Basic Concepts of Computers. JKSSB's Junior Assistant instructions give 80 multiple-choice questions with 0.25 marks taken off for each wrong answer. The written test counts for 80 of the 100 selection points; a type test at 35 words a minute counts for the other 20. The latest test, for Advertisement No. 08 of 2025, was held on OMR sheets on 19 April 2026.",
    rows: [
      { label: "Questions", value: "80 objective (80 marks)" },
      { label: "Time", value: "80 minutes" },
      { label: "Units", value: "General English 20, General Awareness (J&K) 20, Numerical and Reasoning 20, Computers 20" },
      { label: "Negative marking", value: "0.25 per wrong answer (JKSSB's Junior Assistant instructions)" },
      { label: "Selection", value: "Written test 80 points, type test (35 wpm) 20 points" },
      { label: "Qualification", value: "Graduate, with typing at 35 words a minute" },
      { label: "Latest test", value: "19 April 2026, OMR (Advertisement No. 08 of 2025)" },
      { label: "Given by", value: "Jammu and Kashmir Services Selection Board (JKSSB)" },
    ],
    basedOn: "the JKSSB Junior Assistant syllabus notice of 23.12.2025 (Advertisement No. 08 of 2025) and the board's notice of 24.03.2026",
    source: { name: "Jammu and Kashmir Services Selection Board", url: "https://jkssb.nic.in/Pdf/Syllabus_JrAsstt_Steno_23122025.pdf" },
  },
  tgsi: {
    answer:
      "The Telangana Police Sub-Inspector Preliminary Written Test is set by the Telangana State Level Police Recruitment Board (TSLPRB, www.tgprb.in). Its 2026 notification (29 July 2026, 275 SI and equivalent posts) sets one 3-hour paper of 200 objective questions for 200 marks: Arithmetic and Test of Reasoning / Mental Ability 100 and General Studies 100, including the Telangana Movement and State Formation. A wrong answer, or more than one bubble marked, costs 20% of the question's marks, and a blank scores zero. To qualify you need 30% (OC and EWS), 25% (BC) or 20% (SC, ST and Ex-Servicemen). Questions are set in English-Telugu and English-Urdu, with the English version final. The board has tentatively scheduled the SI test for 29 November 2026; qualifiers go on to the physical tests and a Final Written Examination of four papers.",
    rows: [
      { label: "Questions", value: "200 objective (1 mark each, 200 marks)" },
      { label: "Time", value: "3 hours, one paper on an OMR sheet" },
      { label: "Parts", value: "Arithmetic and Reasoning / Mental Ability 100, General Studies 100" },
      { label: "Negative marking", value: "20% of a question's marks for each wrong answer" },
      { label: "Qualifying marks", value: "30% OC and EWS, 25% BC, 20% SC, ST and Ex-Servicemen" },
      { label: "Languages", value: "English-Telugu and English-Urdu (English version final)" },
      { label: "Next test", value: "SI test tentatively 29 November 2026 (2026 recruitment)" },
      { label: "Next stages", value: "PMT and PET, then a Final Written Examination of four papers" },
      { label: "Given by", value: "Telangana State Level Police Recruitment Board (TSLPRB)" },
    ],
    basedOn: "the TSLPRB notification Rc. No. 225/Rect./Rect.1/2026 of 29 July 2026 and its press note of 17 September 2026, checked November 2026",
    source: { name: "Telangana State Level Police Recruitment Board", url: "https://www.tgprb.in" },
  },
  apush: {
    answer:
      "The AP U.S. History Exam is a fully digital, 3 hour 15 minute exam from the College Board. Section I has 55 multiple-choice questions in 55 minutes (40% of the score), usually in sets of three or four that share a primary or secondary source, plus 3 short-answer questions in 40 minutes (20%). Section II has a document-based question in 60 minutes (25%) and a long essay in 40 minutes (15%). The course runs from 1491 to the present in nine periods; Periods 3 to 8 are each 10% to 17% of the multiple-choice section. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "55 questions, 55 minutes, 40% of score" },
      { label: "Short answer", value: "3 questions, 40 minutes, 20%" },
      { label: "Essays", value: "DBQ 60 minutes (25%), long essay 40 minutes (15%)" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Periods", value: "9, from 1491 to the present" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP U.S. History Course and Exam Description (effective fall 2026) and AP Central exam page",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-united-states-history/exam" },
    tigertest:
      "Tigertest has two full 55-question AP U.S. History multiple-choice sections and seven drills by period, all free with no account required. The short-answer questions and essays are not included.",
  },
  apbio: {
    answer:
      "The AP Biology Exam is a 3-hour exam from the College Board, given in May. Section I has 60 multiple-choice questions with four choices in 90 minutes (50% of the score), some in sets of typically four to five that share a stimulus; Section II has 6 free-response questions in 90 minutes (50%). The exam is hybrid digital: multiple choice in the Bluebook app, free responses handwritten. A calculator is allowed and a formula sheet is provided. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "60 questions, 90 minutes, 50% of score" },
      { label: "Free response", value: "6 questions (2 long, 4 short), 90 minutes, 50%" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Units", value: "8, from 8-11% (Chemistry of Life) to 13-20% (Natural Selection)" },
      { label: "Calculator", value: "Four-function, scientific or graphing; formula sheet provided" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
    ],
    basedOn: "the College Board AP Biology exam page and Course and Exam Description (effective fall 2025)",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-biology/exam" },
    tigertest:
      "Tigertest has two full 60-question AP Biology multiple-choice sections and eight drills, one per unit, all free with no account required. The free-response section is not included.",
  },
  staarbio: {
    answer:
      "STAAR Biology is the Texas end-of-course test for high school Biology, given by the Texas Education Agency. On the blueprint effective beginning with the Spring 2026 administration it has 33 to 35 questions worth 40 points in four strands: Biological Structures, Functions, and Processes (12 to 14 questions), Mechanisms of Genetics (7 to 9), Biological Evolution (7 to 9) and Interdependence within Environmental Systems (5 to 7). Question types include multiple choice, multiselect, drag and drop, hot spot, inline choice, match table grid, text entry and short constructed response, and some come in cluster sets that share a scenario. There is no fixed time limit: students are expected to finish in about three to four hours, within the school day. A calculator is required. On the Spring 2026 test, Approaches Grade Level began at a scale score of 3550, Meets at 4000 and Masters at 4570.",
    rows: [
      { label: "Questions", value: "33 to 35, worth 40 points" },
      { label: "Strands", value: "Structures and processes 12-14, Genetics 7-9, Evolution 7-9, Interdependence 5-7" },
      { label: "Time", value: "Untimed; about 3 to 4 hours, up to 7 in one school day" },
      { label: "Calculator", value: "Required (built-in tool online)" },
      { label: "Score", value: "Scale score; Approaches 3550, Meets 4000, Masters 4570 (Spring 2026)" },
      { label: "Given by", value: "Texas Education Agency" },
    ],
    basedOn: "TEA's Biology STAAR Blueprint (effective Spring 2026), the Biology assessed curriculum (2025-2026), the 2026-2027 STAAR Test Administrator Manual and the Spring 2026 Biology raw score conversion table",
    source: { name: "Texas Education Agency", url: "https://tea.texas.gov/data-reports/staar/biology-blueprint-2026.pdf" },
    tigertest:
      "Tigertest has two full 35-question STAAR Biology practice tests, untimed and split by strand like the real blueprint, and nine drills by tested standard, all free with no account required. Only multiple choice and choose-two questions are included.",
  },
  phcse: {
    answer:
      "The Civil Service Exam (Career Service Examination, Pen and Paper Test or CSE-PPT) is the Civil Service Commission's test for eligibility for permanent government positions in the Philippines. It has two levels. Both test verbal ability (in English and Filipino), numerical ability and general information on the Philippine Constitution, R.A. 6713, peace and human rights, and the environment; the Professional level adds analytical ability and the Subprofessional level adds clerical ability. For the 2026 sittings the Professional level had 170 items in 3 hours and 10 minutes and the Subprofessional level 165 items in 2 hours and 40 minutes. You need a general rating of at least 80.00 to pass. Professional eligibility covers first and second level positions; Subprofessional covers first level positions only.",
    rows: [
      { label: "Professional", value: "170 items, 3 hours 10 minutes (2026)" },
      { label: "Subprofessional", value: "165 items, 2 hours 40 minutes (2026)" },
      { label: "Both levels", value: "Verbal, numerical, general information" },
      { label: "Level-specific", value: "Analytical (Professional), clerical (Subprofessional)" },
      { label: "Passing", value: "General rating of 80.00" },
      { label: "2026 dates", value: "8 March and 9 August 2026" },
      { label: "Run by", value: "Civil Service Commission (CSC)" },
    ],
    basedOn: "the CSC examination announcements for the March and August 2026 CSE-PPT (No. 08, s. 2025 and No. 03, s. 2026) as reported, checked November 2026",
    source: { name: "Civil Service Commission", url: "https://csc.gov.ph" },
  },
  upscse: {
    answer:
      "The UPSC Civil Services Preliminary Examination is the screening stage for the IAS, IPS, IFS and other central services. It has two compulsory objective papers of 200 marks each, two hours each, set in Hindi and English. General Studies Paper I decides who qualifies for the Main examination; Paper II (CSAT) is qualifying, with 33% needed. Every question has four options, and one-third of a question's marks is deducted for each wrong answer. Guides list 100 questions in Paper I and 80 in Paper II. Prelims marks are not counted in the final ranking.",
    rows: [
      { label: "Papers", value: "GS Paper I and GS Paper II (CSAT), 200 marks each" },
      { label: "Time", value: "2 hours per paper" },
      { label: "Questions", value: "Paper I 100, Paper II 80 (as guides list)" },
      { label: "Negative marking", value: "One-third of the question's marks per wrong answer" },
      { label: "CSAT", value: "Qualifying, 33% needed" },
      { label: "Languages", value: "Hindi and English" },
      { label: "Given by", value: "Union Public Service Commission (UPSC)" },
    ],
    basedOn: "UPSC Examination Notice No. 05/2026-CSE (4 February 2026); the 2027 Preliminary is scheduled for 23 May 2027",
    source: { name: "Union Public Service Commission", url: "https://upsc.gov.in" },
  },
  ssccpo: {
    answer:
      "SSC CPO Paper-I is the first stage of the Staff Selection Commission's Sub-Inspector in Delhi Police and Central Armed Police Forces exam. From the 2026 notice it is a computer-based test of 100 multiple-choice questions in 1 hour, four parts of 25 (General Intelligence and Reasoning, General Knowledge and General Awareness, Quantitative Aptitude, English Comprehension), each with its own 15-minute timer. Each question carries 1 mark and a wrong answer loses 0.25. Paper-I shortlists candidates for the physical tests; the final merit list is made from Paper-II.",
    rows: [
      { label: "Questions", value: "100 (25 in each of four parts)" },
      { label: "Time", value: "1 hour, 15 minutes per part" },
      { label: "Marks", value: "1 per right answer, 100 in all" },
      { label: "Negative marking", value: "0.25 per wrong answer (0.50 in Paper-II)" },
      { label: "Parts", value: "Reasoning, General Knowledge, Quantitative Aptitude, English" },
      { label: "Qualifying marks", value: "30% UR, 25% OBC/EWS, 20% others" },
      { label: "Languages", value: "Hindi and English (English part in English)" },
      { label: "Given by", value: "Staff Selection Commission, computer-based" },
    ],
    basedOn: "the SSC notice for the Sub-Inspector in Delhi Police and Central Armed Police Forces Examination, 2026 (10 September 2026), paragraphs 12 and 16",
    source: { name: "Staff Selection Commission", url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_capf_2026.pdf" },
  },
  rrbalp: {
    answer:
      "RRB ALP CBT 1 is the first-stage Computer Based Test that the Railway Recruitment Boards hold for Assistant Loco Pilot posts. Under CEN 01/2026 it has 75 multiple-choice questions in 60 minutes on Mathematics, General Intelligence and Reasoning and General Science at class 10 level; General Awareness, part of earlier ALP CBT 1 papers, was dropped. One third of a mark is deducted for each wrong answer. CBT 1 is a screening test: its marks do not count in the final merit, and shortlisted candidates go on to CBT 2 and a computer based aptitude test.",
    rows: [
      { label: "Questions", value: "75 multiple choice" },
      { label: "Time", value: "60 minutes" },
      { label: "Subjects", value: "Mathematics, General Intelligence and Reasoning, General Science (class 10)" },
      { label: "Negative marking", value: "1/3 mark per wrong answer" },
      { label: "Qualifying marks (reported)", value: "UR and EWS 40%, OBC and SC 30%, ST 25%" },
      { label: "Next stages", value: "CBT 2 (Part A and trade Part B), computer based aptitude test" },
      { label: "Given by", value: "Railway Recruitment Boards (RRBs)" },
    ],
    basedOn: "the RRB Assistant Loco Pilot notice CEN 01/2026 (11,127 posts), as summarised by exam guides",
    source: { name: "Railway Recruitment Boards", url: "https://www.rrbcdg.gov.in" },
  },
  inrrn: {
    answer:
      "RRB JE CBT 1 is the first-stage Computer Based Test that the Railway Recruitment Boards hold for Junior Engineer and Depot Material Superintendent posts. Under CEN 04/2026 it has 100 multiple-choice questions in 90 minutes: Mathematics 30, General Intelligence and Reasoning 25, General Awareness 15 and General Science 30 (physics, chemistry and life sciences up to the 10th standard CBSE syllabus); the notice calls the split indicative. One third of a mark is deducted for each wrong answer, and calculators are not allowed. CBT 1 is a screening test: its normalised marks are used only to shortlist candidates, 15 times the vacancies in each community, for CBT 2, which adds technical abilities in the candidate's engineering group.",
    rows: [
      { label: "Questions", value: "100 multiple choice, one mark each" },
      { label: "Time", value: "90 minutes (120 with a scribe)" },
      { label: "Subjects", value: "Mathematics 30, Reasoning 25, General Awareness 15, General Science 30" },
      { label: "Negative marking", value: "1/3 mark per wrong answer" },
      { label: "Minimum marks", value: "UR and EWS 40%, OBC (NCL) and SC 30%, ST 25%" },
      { label: "Next stage", value: "CBT 2: 150 questions in 120 minutes, 100 on technical abilities" },
      { label: "Languages", value: "English, Hindi and 13 regional languages" },
      { label: "Given by", value: "Railway Recruitment Boards (RRBs)" },
    ],
    basedOn: "the RRB Junior Engineer and Depot Material Superintendent notice CEN 04/2026, para 13",
    source: { name: "Railway Recruitment Boards", url: "https://rrb.indianrailways.gov.in/" },
  },
  rpfconst: {
    answer:
      "The RPF Constable exam is the Computer Based Test for Constable (Executive) posts in the Railway Protection Force and the Railway Protection Special Force. In the last recruitment, CEN RPF 02/2024 run by the Railway Recruitment Boards (CBT held in March 2025), it had 120 multiple-choice questions in 90 minutes: exam guides give 50 on General Awareness, 35 on Arithmetic and 35 on General Intelligence and Reasoning. One third of a mark is deducted for each wrong answer, and guides report minimum qualifying marks of 35 percent for UR, EWS and OBC and 30 percent for SC and ST. Shortlisted candidates then take the Physical Efficiency and Physical Measurement Tests (qualifying) and document verification. The next notice had not been published as of November 2026.",
    rows: [
      { label: "Questions", value: "120 multiple choice" },
      { label: "Time", value: "90 minutes" },
      { label: "Sections", value: "General Awareness 50, Arithmetic 35, Reasoning 35 (as reported by guides)" },
      { label: "Negative marking", value: "1/3 mark per wrong answer" },
      { label: "Qualifying marks", value: "UR, EWS and OBC 35%, SC and ST 30% (as reported by guides)" },
      { label: "Next stages", value: "PET and PMT (qualifying), document verification" },
      { label: "Given by", value: "Railway Recruitment Boards (CEN RPF 02/2024)" },
    ],
    basedOn: "the RRB notice CEN RPF 02/2024 (Constable) and its March 2025 CBT",
    source: { name: "Railway Recruitment Boards", url: "https://www.rrbcdg.gov.in" },
  },
  nda: {
    answer:
      "The NDA and NA exam is the Union Public Service Commission's written test, held twice a year, for entry to the National Defence Academy (Army, Navy and Air Force wings) and the Naval Academy. It has two objective papers of 2.5 hours each: Mathematics, 120 questions for 300 marks, and the General Ability Test, 150 questions for 600 marks, made up of English (200 marks) and General Knowledge (400 marks). A third of a question's marks is deducted for each wrong answer. Candidates who qualify go on to the 900-mark SSB interview.",
    rows: [
      { label: "Papers", value: "Mathematics; General Ability Test" },
      { label: "Questions", value: "120 in Mathematics, 150 in the GAT" },
      { label: "Time", value: "2.5 hours per paper" },
      { label: "Marks", value: "Mathematics 300, GAT 600 (English 200, General Knowledge 400)" },
      { label: "Negative marking", value: "One third of a question's marks per wrong answer" },
      { label: "Next stage", value: "SSB interview, 900 marks" },
      { label: "Sittings", value: "Twice a year: NDA (I) in April, NDA (II) in September" },
      { label: "Given by", value: "Union Public Service Commission" },
    ],
    basedOn: "UPSC Examination Notice No. 10/2026-NDA-II of 20 May 2026 (exam 13 September 2026); question counts per the question papers",
    source: { name: "Union Public Service Commission", url: "https://upsc.gov.in" },
  },
  agniveer: {
    answer:
      "The Agniveer (General Duty) Common Entrance Exam is the online written test that is the first step of Indian Army recruitment under the Agnipath scheme. Guides describe the GD paper as 50 multiple-choice questions for 100 marks in 60 minutes: 15 on General Knowledge, 15 on General Science, 15 on Mathematics and 5 on Logical Reasoning, 2 marks each with half a mark deducted for a wrong answer, and a pass mark of 35. The Army holds the CEE in 13 languages; shortlisted candidates then go to a recruitment rally for physical tests and a medical examination.",
    rows: [
      { label: "Questions", value: "50 multiple choice, 2 marks each (guides)" },
      { label: "Time", value: "60 minutes (guides)" },
      { label: "Sections", value: "GK 15, General Science 15, Maths 15, Reasoning 5 (guides)" },
      { label: "Negative marking", value: "0.5 mark per wrong answer (guides)" },
      { label: "Pass mark", value: "35 out of 100 for GD (guides)" },
      { label: "Languages", value: "13 languages" },
      { label: "Next stages", value: "Recruitment rally (physical tests), then medical" },
      { label: "Given by", value: "Indian Army" },
    ],
    basedOn: "the Army's 2025-26 recruiting press release and the 2026 cycle notice (registration 13 February to 1 April 2026, extended to 10 April per news reports, CEE from June 2026), with the GD paper pattern as reported by guides",
    source: { name: "Join Indian Army", url: "https://joinindianarmy.nic.in" },
  },
  agniveervayu: {
    answer:
      "The Agniveervayu Science subjects test is the Phase I online test for the Indian Air Force's Agnipath entry for candidates with Physics, Mathematics and English in Class 12. It lasts 60 minutes and covers English, Physics and Mathematics to the 10+2 CBSE syllabus; guides report 70 questions, 20 English, 25 Physics and 25 Mathematics. Each right answer earns 1 mark and each wrong answer loses 0.25. Questions are in English and Hindi except the English paper. Marks are normalised, and the cut-off for Phase II (fitness and adaptability tests) is set state by state.",
    rows: [
      { label: "Time", value: "60 minutes (Science subjects)" },
      { label: "Subjects", value: "English, Physics, Mathematics (10+2 CBSE)" },
      { label: "Questions", value: "70 as guides report: English 20, Physics 25, Maths 25" },
      { label: "Marking", value: "+1 right, -0.25 wrong, 0 unattempted" },
      { label: "Language", value: "English and Hindi, except the English paper" },
      { label: "Cut-off", value: "Normalised marks; state-wise cut-offs for Phase II" },
      { label: "Next stages", value: "Physical Fitness Test, Adaptability Tests I and II, medical" },
      { label: "Given by", value: "Indian Air Force (CASB), online" },
    ],
    basedOn: "the IAF notification for Agniveervayu intake 01/2027 (January 2026), paragraphs 26 to 37",
    source: { name: "Indian Air Force, CASB", url: "https://iafrecruitment.edcil.co.in" },
  },
  apworld: {
    answer:
      "The AP World History: Modern Exam is a fully digital, 3 hour 15 minute exam from the College Board. Section I has 55 multiple-choice questions in 55 minutes (40% of the score), usually in sets of three or four that share a primary or secondary source, plus 3 short-answer questions in 40 minutes (20%). Section II has a document-based question in 60 minutes (25%) and a long essay in 40 minutes (15%). The course runs from c. 1200 to the present in nine units; Units 3 to 6 are each 12% to 15% of the multiple-choice section and the other five units 8% to 10% each. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "55 questions, 55 minutes, 40% of score" },
      { label: "Short answer", value: "3 questions, 40 minutes, 20%" },
      { label: "Essays", value: "DBQ 60 minutes (25%), long essay 40 minutes (15%)" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Units", value: "9, from c. 1200 to the present" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP World History: Modern Course and Exam Description (effective fall 2026) and AP Central exam page",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-world-history/exam" },
    tigertest:
      "Tigertest has two full 55-question AP World History: Modern multiple-choice sections and six drills by unit, all free with no account required. The short-answer questions and essays are not included.",
  },
  aplang: {
    answer:
      "The AP English Language and Composition Exam is a fully digital, 3 hour 15 minute exam from the College Board. Section I has 45 multiple-choice questions in 60 minutes (45% of the score): 23 to 25 reading questions on nonfiction passages and 20 to 22 writing questions that ask how a draft could be revised, in five sets. Section II has three essays, synthesis, rhetorical analysis and argument, in 2 hours 15 minutes including a 15-minute reading period (55%). Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "45 questions, 60 minutes, 45% of score" },
      { label: "Question types", value: "23-25 reading, 20-22 writing (revision)" },
      { label: "Essays", value: "3 (synthesis, rhetorical analysis, argument), 2 hr 15 min, 55%" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Skill categories", value: "Rhetorical situation, claims and evidence, reasoning and organization, style" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP English Language and Composition Course and Exam Description (effective fall 2024) and AP Central exam page",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-english-language-and-composition/exam" },
    tigertest:
      "Tigertest has two full 45-question AP English Language multiple-choice sections and eight drills by skill category, all free with no account required. The essays are not included.",
  },
  phlet: {
    answer:
      "The Licensure Examination for Teachers (LET), officially the Licensure Examination for Professional Teachers (LEPT), is given by the Professional Regulation Commission (PRC) through the Board for Professional Teachers; a license is required to teach in Philippine schools. The elementary exam has two parts on one Sunday: General Education, 150 items from 8 to 10 a.m., and Professional Education, 150 items from 11 a.m. to 2 p.m. For elementary examinees without a specialization General Education is 40% of the rating and Professional Education 60%; secondary examinees, and elementary examinees with an early childhood or special needs specialization, also take a specialization part (20/40/40). To pass you need a general average of at least 75% with no rating below 50% in any part.",
    rows: [
      { label: "Run by", value: "PRC, Board for Professional Teachers" },
      { label: "Elementary parts", value: "General Education 150 items, Professional Education 150 items" },
      { label: "Time", value: "GenEd 2 hours (8 to 10 a.m.), ProfEd 3 hours (11 a.m. to 2 p.m.)" },
      { label: "Weights (elementary)", value: "General Education 40%, Professional Education 60% (with a specialization, guides report 20/40/40)" },
      { label: "Pass mark", value: "General average 75%, no part below 50%" },
      { label: "Biggest area", value: "Curriculum, methods and educational technology, 45 of 150 ProfEd items" },
      { label: "Sittings", value: "Usually twice a year (March and September); check PRC" },
      { label: "Not modelled here", value: "Secondary and elementary specialization subjects" },
    ],
    basedOn: "PRC enhanced Table of Specifications for the LEPT (Board Resolution No. 11, s. 2022, Annex A, amended by Board Resolution No. 11, s. 2025), the PRC LEPT examination program and BPT Resolution No. 228, s. 1996, checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phnle: {
    answer:
      "The Philippine Nurse Licensure Examination (NLE or PNLE, the nursing board exam) is the written exam every applicant for a nursing license must pass under the Philippine Nursing Act of 2002 (R.A. 9173). The Professional Regulation Commission gives it through the Professional Regulatory Board of Nursing. It has five parts over two days, Nursing Practice I to V, each two hours: community health nursing; care of the mother and adolescent, and human growth and development; surgery, oxygenation, fluids and electrolytes, infection and immunity, and cellular aberrations; nutrition, gastrointestinal, metabolism and endocrine, and perception and coordination; and maladaptive behavior plus life-threatening and emergency care. Guides report 100 items per part. To pass you need a general average of at least 75% with no subject below 60%.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Nursing" },
      { label: "Parts", value: "Nursing Practice I to V, over two days" },
      { label: "Time", value: "2 hours per part" },
      { label: "Items", value: "Guides report 100 per part (500 in all)" },
      { label: "Pass mark", value: "General average 75%, no subject below 60% (R.A. 9173)" },
      { label: "Format", value: "Pen and paper; calculators not allowed" },
      { label: "2026 sittings", value: "February 26-27 and August 29-30; check PRC for the next" },
      { label: "Not modelled here", value: "Situational item sets and the 60% subject floor" },
    ],
    basedOn: "PRC program of the Nurses Licensure Examination, August 29-30, 2026, Board of Nursing Resolution No. 10, s. 2025 and R.A. 9173, checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phmedtech: {
    answer:
      "The Medical Technologist Licensure Examination (MTLE), often called the MedTech board exam, is given by the Professional Regulation Commission (PRC) through the Professional Regulatory Board of Medical Technology under RA 5527; a license is required to practice as a medical technologist in the Philippines. It has six subjects over two days, each a two-hour session of 100 items: Clinical Chemistry, Microbiology and Parasitology, Hematology, and Blood Banking and Serology at 20% each, and Clinical Microscopy and Histopathologic Techniques, MT Laws and Ethics at 10% each. To pass you need a general weighted average of at least 75% with no major subject below 50%.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Medical Technology" },
      { label: "Subjects", value: "Six, 100 items each, over two days" },
      { label: "Time", value: "Two hours per subject, three subjects a day" },
      { label: "Weights", value: "Chemistry, Micro/Para, Hematology, Blood Bank/Serology 20% each; Clinical Microscopy, Histopath/Laws 10% each" },
      { label: "Pass mark", value: "General average 75%, no major subject below 50%" },
      { label: "Calculator", value: "Non-programmable calculators allowed (PRC list)" },
      { label: "Sittings", value: "March and August in 2026; check PRC" },
      { label: "Not modelled here", value: "The per-subject 50% floor and the 60%-of-subjects rule" },
    ],
    basedOn: "PRC Professional Regulatory Board of Medical Technology Resolution No. 13, s. 2023 and its Annex A tables of specifications, the PRC program for the August 15 and 16, 2026 MTLE, and RA 5527 (Philippine Medical Technology Act of 1969), checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phpharm: {
    answer:
      "The Pharmacist Licensure Examination (PhLE) is given by the Professional Regulation Commission (PRC) through the Professional Regulatory Board of Pharmacy; under R.A. 10918, the Philippine Pharmacy Act, you must pass it to practice as a pharmacist in the Philippines, and it is held twice a year. It has six subjects over two days. In the April 2026 program they are Pharmaceutical Chemistry 20%, Pharmacognosy and Biochemistry 15%, Practice of Pharmacy 17.5%, Pharmacology and Pharmacokinetics 15%, Pharmaceutics 17.5% (with jurisprudence and ethics) and Quality Control and Quality Assurance 15%. To pass you need a general weighted average of at least 75% with no subject below 50%. Only basic calculators are allowed.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Pharmacy" },
      { label: "Subjects", value: "Six, over two days (Saturday and Sunday)" },
      { label: "Weights", value: "Pharm Chem 20%, Pharmacognosy 15%, Practice 17.5%, Pharmacology 15%, Pharmaceutics 17.5%, QC/QA 15%" },
      { label: "Time per subject", value: "1.5 to 2 hours (April 2026 program)" },
      { label: "Pass mark", value: "General weighted average 75%, no subject below 50%" },
      { label: "Calculator", value: "Basic only (+, -, x, /, memory and square root)" },
      { label: "Sittings", value: "Twice a year; check PRC for dates" },
      { label: "Not modelled here", value: "The 50% per-subject floor" },
    ],
    basedOn: "PRC Professional Regulatory Board of Pharmacy, revised program of the Pharmacists Licensure Examination on April 18 and 19, 2026, and R.A. 10918 (Philippine Pharmacy Act) Sec. 15 to 17, checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phmidwife: {
    answer:
      "The Midwife Licensure Examination (the midwife board exam) is the written exam that the Professional Regulation Commission (PRC) and the Professional Regulatory Board of Midwifery give to graduates of midwifery; under R.A. 7392, the Philippine Midwifery Act of 1992, no one may practice midwifery without passing it. It has five subjects over two days, each a two-hour session: Obstetrics, Fundamentals of Health Care, and Infant Care and Feeding on day one, and Primary Health Care and Professional Growth and Development on day two. Sociology, bacteriology, anatomy and physiology, psychology, nutrition, parasitology, microbiology and pharmacology are integrated into those subjects. To pass you need a general rating of 75% with no grade below 50% in any subject.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Midwifery" },
      { label: "Subjects", value: "Obstetrics; Fundamentals of Health Care; Infant Care and Feeding; Primary Health Care; Professional Growth and Development" },
      { label: "Time", value: "2 hours per subject, over two days" },
      { label: "Pass mark", value: "General rating 75%, no subject below 50% (R.A. 7392, Sec. 16)" },
      { label: "Format", value: "Pen and paper; calculators not allowed" },
      { label: "Sittings", value: "Usually twice a year; check PRC for the next" },
      { label: "Not modelled here", value: "The 50% floor per subject" },
    ],
    basedOn: "PRC programs of the Midwife Licensure Examination (April 29-30, 2024 and April 14-15, 2026) and R.A. 7392, checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phpsychom: {
    answer:
      "The Psychometrician Licensure Examination (PmLE) is given by the Professional Regulation Commission (PRC) through the Professional Regulatory Board of Psychology; under the Philippine Psychology Act of 2009 (R.A. 10029) a license is needed to practice as a psychometrician, who administers, scores and interprets objective and structured personality tests (not projective tests) under a licensed psychologist's supervision. The PRC's 2024, 2025 and 2026 programs list four subjects over two days, each in a three-hour session: Developmental Psychology 20%, Abnormal Psychology 20%, Industrial-Organizational Psychology 20% and Psychological Assessment 40%. To pass you need a weighted general average of at least 75% with no subject below 60%.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Psychology" },
      { label: "Subjects", value: "Developmental 20%, Abnormal 20%, Industrial-Organizational 20%, Psychological Assessment 40%" },
      { label: "Time", value: "Two days, four 3-hour sessions (8 to 11 a.m. and 1 to 4 p.m.)" },
      { label: "Pass mark", value: "Weighted general average 75%, no subject below 60% (R.A. 10029, Sec. 18)" },
      { label: "Items per subject", value: "Not on the PRC program; guides report 150 for Assessment and 100 for the others" },
      { label: "Calculator", value: "Non-programmable calculators on PRC's approved list" },
      { label: "Law", value: "R.A. 10029, Philippine Psychology Act of 2009" },
      { label: "Not modelled here", value: "The 60% floor per subject" },
    ],
    basedOn: "PRC programs for the Psychometricians Licensure Examination of August 2024, September 2025 and August 2026, R.A. 10029 and the Code of Ethics and Professional Standards for Psychology Practitioners (Board Resolution No. 11, s. 2017), checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phnapolcom: {
    answer:
      "The PNP Entrance Examination (PNPE) is given nationwide by the National Police Commission (NAPOLCOM), the latest confirmed sitting was on April 19, 2026, when 9,224 examinees passed it. It is an objective, multiple-choice paper with three hours allotted (8:00 to 11:00 A.M.) on four areas: general information and uprightness (the Constitution, R.A. 6975 and R.A. 8551, the criminal justice system, values), verbal reasoning, quantitative reasoning and logical reasoning. Passing confers the police eligibility needed for appointment as Patrolman or Patrolwoman. Civilian applicants must have a bachelor's degree and be 21 to 30 years old on exam day. NAPOLCOM does not publish the number of items or the passing score; guides say 70%.",
    rows: [
      { label: "Run by", value: "National Police Commission (NAPOLCOM)" },
      { label: "Format", value: "Objective multiple choice" },
      { label: "Time", value: "3 hours (8:00 to 11:00 A.M.)" },
      { label: "Areas", value: "General information, verbal, quantitative, logical reasoning" },
      { label: "Number of items", value: "Not published" },
      { label: "Passing score", value: "Not published (guides: 70%)" },
      { label: "Tigertest mock exams", value: "4 x 50 questions, 70% target" },
      { label: "Civilian applicants", value: "Bachelor's degree, age 21 to 30 on exam day" },
      { label: "Passing gives", value: "Police eligibility for Patrolman/Patrolwoman" },
    ],
    basedOn: "NAPOLCOM's PNP Entrance and Promotional Examinations Announcement (June 30, 2024 exam) and NAPOLCOM's April 2026 results release, checked November 2026",
    source: { name: "National Police Commission", url: "https://www.napolcom.gov.ph/" },
  },
  phnat: {
    answer:
      "The Nursing Aptitude Test (NAT) is an admission test that Philippine colleges of nursing give to applicants for the Bachelor of Science in Nursing. Each school runs its own: Central Philippine University schedules it after its college aptitude test, West Visayas State University counts it toward its admission rating, and Filamer Christian University requires it of BS Nursing applicants. There is no national syllabus, date or passing score, and each school sets its own schedule, fee and cut-off. Examinees describe four subtests: verbal ability, numerical facility, science and health information, and a mental ability test. It is not the Nurse Licensure Examination, which graduates take after the degree.",
    rows: [
      { label: "Run by", value: "Each college of nursing (school-run, not national)" },
      { label: "For", value: "Applicants to the BS Nursing program" },
      { label: "Subtests (examinee reports)", value: "Verbal ability, numerical facility, science and health information, mental ability" },
      { label: "Items and time", value: "Set by each school; not published" },
      { label: "Passing score", value: "Set by each school, often as a rank or rating; not published" },
      { label: "Schedule and fee", value: "Announced by each school each admission season" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
    ],
    basedOn: "Admission advisories of Central Philippine University (SY 2026-2027), West Visayas State University and Filamer Christian University, and an examinee report of the test's four subtests, checked November 2026",
    source: { name: "Central Philippine University College of Nursing", url: "https://cpu.edu.ph/news/cpu-college-of-nursing-announces-application-deadline-for-incoming-bsn-students-sy-2026-2027/" },
  },
  afpsat: {
    answer:
      "The AFP Service Aptitude Test (AFPSAT) is the written aptitude test the Armed Forces of the Philippines uses as the first filter for applicants to the Philippine Army, the Philippine Navy (including the Marines) and the Philippine Air Force, for officer and enlisted programs. It is set out in AFP circulars and given in batches by the services' testing and recruitment offices around the country; applicants bring original documents such as a diploma or certificate, transcript of records or Form 137, PSA birth certificate and a government ID. The AFP does not publish the number of items, the time limit or a passing score, and guides say each service sets its own cut-off. Reviewers describe verbal, numerical, logical and abstract, spatial and mechanical reasoning and general information. Passing is followed by each service's own physical, medical and background screening.",
    rows: [
      { label: "Run by", value: "Armed Forces of the Philippines (service testing and recruitment offices)" },
      { label: "For", value: "Officer and enlisted applicants to the Army, Navy and Air Force" },
      { label: "Format", value: "Written aptitude test, multiple choice" },
      { label: "Items and time", value: "Not published (some reviewers quote about 150 items)" },
      { label: "Areas (guides)", value: "Verbal, numerical, logical and abstract, spatial and mechanical, general information" },
      { label: "Passing score", value: "Not published; guides say each service sets its own" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "Bring (2025 regional notice)", value: "Original diploma or certificate, TOR or Form 137, PSA birth certificate, valid ID" },
    ],
    basedOn: "AFP regional AFPSAT announcements as reported by RMN (April 2025) and the PIA (2023), and Gamos and Usona, Graduate Forum 18(1), 2024, which cites AFP Circulars on the AFPSAT of 2013, 2015 and 2020, checked November 2026",
    source: { name: "Armed Forces of the Philippines", url: "https://www.afp.mil.ph/" },
  },
  phcle: {
    answer:
      "The Licensure Examination for Criminologists (CLE) is given by the Professional Regulation Commission (PRC) through the Professional Regulatory Board of Criminology; passing it is required to register as a criminologist under R.A. 11131, the Philippine Criminology Profession Act of 2018. It covers six subjects over three days: Criminal Law and Jurisprudence 20%, Law Enforcement Administration 15%, Crime Detection and Investigation 20%, Forensic Science 15%, Criminology 20% and Correctional Administration 10%. To pass you need a weighted average of at least 75% with no grade below 60% in any subject; a subject below 60% with a 75% average is deferred and must be retaken within two years with at least 80%.",
    rows: [
      { label: "Run by", value: "PRC, Professional Regulatory Board of Criminology" },
      { label: "Subjects", value: "Six over three days, two a day" },
      { label: "Weights", value: "Criminal Law 20%, Law Enforcement 15%, Crime Detection 20%, Forensic Science 15%, Criminology 20%, Correctional Administration 10%" },
      { label: "Time", value: "Morning subjects 8:00 to 11:30 a.m., afternoon subjects 1:30 to 4:00 p.m." },
      { label: "Items", value: "100 in each 20% subject (Board table of specifications)" },
      { label: "Pass mark", value: "Weighted average 75%, no subject below 60%" },
      { label: "Sittings", value: "February and August in 2026; check PRC for later dates" },
      { label: "Not modelled here", value: "The 60% subject floor and the full exam length" },
    ],
    basedOn: "PRC programs of the February and August 2026 Licensure Examinations for Criminologists, Board of Criminology Resolution No. 05, s. 2022 (table of specifications) and R.A. 11131 Sec. 17, checked November 2026",
    source: { name: "Professional Regulation Commission", url: "https://www.prc.gov.ph/" },
  },
  phinsurance: {
    answer:
      "The Insurance Commission (IC) licensing exam for traditional life agents is the written qualifying exam a person must pass before the IC issues a license to sell traditional life insurance in the Philippines. Under the Amended Insurance Code (R.A. 10607), no one may act as an insurance agent or receive a commission without a license from the Insurance Commissioner, and applicants must pass a written examination. The life insurer you will represent registers you for the exam and endorses your license application; the IC runs it on paper and online. The IC does not publish the format on a page we could check: review guides report 50 multiple-choice and true or false items in about one hour, with 70% to pass. An agent's license is renewed every three years.",
    rows: [
      { label: "Run by", value: "Insurance Commission (attached to the Department of Finance)" },
      { label: "Who registers you", value: "The life insurance company you will represent" },
      { label: "Questions", value: "About 50, multiple choice and true or false (guides report)" },
      { label: "Time", value: "About 1 hour (guides report)" },
      { label: "Pass mark", value: "70% (guides report; not published by the IC)" },
      { label: "Format", value: "Paper at IC venues or online (Online ACE)" },
      { label: "License", value: "Renewed every 3 years (Insurance Code, Section 307)" },
    ],
    basedOn: "Amended Insurance Code (R.A. 10607) Sections 307 and 312, and IC Circular Letters 2021-01, 2021-08 and 2024-21, checked November 2026",
    source: { name: "Republic Act No. 10607 (Lawphil)", url: "https://lawphil.net/statutes/repacts/ra2013/ra_10607_2013.html" },
  },
  phrebroker: {
    answer:
      "The Real Estate Brokers Licensure Examination is the board exam that the Professional Regulation Commission gives through the Professional Regulatory Board of Real Estate Service under R.A. 9646, the Real Estate Service Act; a license is required to practice as a real estate broker in the Philippines. In the Board's recent exam programs it is given in one day in three subjects: General/Fundamentals of Real Estate Service (25%, two hours), Special and Technical Knowledge (25%, two hours) and Professional Practice (50%, four hours). To pass you need an average of at least 75% in all subjects with no rating below 50% in any subject.",
    rows: [
      { label: "Subjects", value: "General/Fundamentals 25%; Special and Technical Knowledge 25%; Professional Practice 50%" },
      { label: "Time", value: "2 h, 2 h and 4 h on one day" },
      { label: "Items", value: "100, 100 and 200 in the Board's 2011 table of specifications" },
      { label: "Pass mark", value: "Average 75%, no subject below 50% (R.A. 9646 Sec. 15)" },
      { label: "Run by", value: "PRC, Professional Regulatory Board of Real Estate Service" },
    ],
    basedOn: "the PRC exam program for the 22 April 2025 Real Estate Brokers Licensure Examination and R.A. 9646, checked November 2026",
    source: { name: "PRC: Real Estate Brokers Licensure Examination program (April 2025)", url: "https://prc.gov.ph/sites/default/files/041025%20EXAM%20PROGRAM%20REAL%20ESTATE%20BROKERS_Rev1.pdf" },
  },
  ppsc: {
    answer:
      "The Punjab Public Service Commission (PPSC), founded in 1937 and based in Lahore, recruits for posts in the Government of Punjab, Pakistan. Each advertisement links its own syllabus. Many posts use a one-paper MCQ written test, which guides describe as 100 questions in 90 minutes, with a general ability part covering general knowledge, Pakistan Studies, Islamic Studies (Ethics for non-Muslims), current affairs, geography, English, basic mathematics, everyday science and computers, often alongside questions on the post's own subject. The qualifying mark and whether wrong answers lose marks vary by post, so check the advertisement. Qualified candidates are usually interviewed.",
    rows: [
      { label: "Run by", value: "Punjab Public Service Commission, Lahore" },
      { label: "Format", value: "One-paper MCQ test (syllabus set per post)" },
      { label: "Questions and time (guides)", value: "Commonly 100 MCQs in 90 minutes" },
      { label: "General ability topics", value: "GK, Pakistan Studies, Islamiat, current affairs, English, maths, science, computers" },
      { label: "Pass mark", value: "Varies by post (not published as one figure)" },
      { label: "Negative marking", value: "Varies by post; check your advertisement" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "After the test", value: "Interview for qualified candidates" },
    ],
    basedOn: "Guides to PPSC one-paper MCQ tests and search listings of PPSC syllabus notices, checked November 2026 (ppsc.gop.pk did not load when checked)",
    source: { name: "Punjab Public Service Commission", url: "https://www.ppsc.gop.pk/" },
  },
  punjabpolice: {
    answer:
      "The Punjab Police in Pakistan recruits Constables and Lady Constables (BPS-7) district by district, through advertisements issued from the Central Police Office in Lahore. In its 2025 and 2026 advertisements, applicants in settled areas had to be 18 to 22 with a Matric certificate of at least 50% marks, a domicile of the district and minimum height (and, for men, chest) measurements, with wider limits in the de-excluded areas of Dera Ghazi Khan and Rajanpur. Candidates are measured, run 1.6 km (7 minutes for men, 10 for women), and those who pass take a written examination; those who pass that are called for interview. Punjab Police does not publish the number of questions, the time, the subjects or a pass mark for the written test.",
    rows: [
      { label: "Run by", value: "Punjab Police (district recruitment committees)" },
      { label: "Posts", value: "Constable, Lady Constable (BPS-7); Driver Constable" },
      { label: "Stages", value: "Height and chest, 1.6 km race, written test, interview" },
      { label: "Questions and time", value: "Not published" },
      { label: "Subjects", value: "Not published" },
      { label: "Pass mark", value: "Not published" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "Age (settled areas, 2025-2026)", value: "18 to 22" },
      { label: "Education", value: "Matric, at least 50% marks (settled areas)" },
    ],
    basedOn: "Punjab Police advertisements of 25 January 2025 and 31 October 2026 and its March 2025 notice on the written examinations, checked November 2026",
    source: { name: "Punjab Police", url: "https://punjabpolice.gov.pk/" },
  },
  pakarmy: {
    answer:
      "The Pakistan Army recruits soldiers (General Duty, Technical, Driver, Military Police, Clerk, Cook and other categories) through registration online at joinpakarmy.gov.pk or in person at an Army Selection and Recruitment Centre or regimental centre. The Associated Press of Pakistan's report on the 2025 drive listed the selection process as a written test, physical and medical tests and an interview at the selection and recruitment centres. The Army does not publish a syllabus, question count or pass mark for the written test; candidates and guides describe verbal and non-verbal intelligence sections and matric-level multiple-choice questions on English, mathematics, general knowledge, Islamiat and Pakistan studies. For the drive with registration from 1 September to 23 November 2026, most soldier categories took candidates aged 17½ to 23 with at least Matric (Intermediate for clerks), as reported in the news.",
    rows: [
      { label: "Run by", value: "Pakistan Army (Army Selection and Recruitment Centres)" },
      { label: "Registration", value: "Online at joinpakarmy.gov.pk or in person at an AS&RC" },
      { label: "Selection stages", value: "Written test, physical and medical tests, interview" },
      { label: "Written test content", value: "Not published; guides say verbal and non-verbal intelligence plus matric-level MCQs" },
      { label: "Pass mark", value: "Not published" },
      { label: "Age (most soldier categories, 2026 drive)", value: "17½ to 23, with relaxations for some areas" },
      { label: "Education (2026 drive)", value: "Matric for General Duty; Intermediate for Clerk" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
    ],
    basedOn: "the Associated Press of Pakistan's report on the 2025 soldier recruitment drive and news reports of the 2026 advertisement, checked November 2026 (joinpakarmy.gov.pk did not load)",
    source: { name: "Join Pak Army", url: "https://www.joinpakarmy.gov.pk" },
  },
  pkpaf: {
    answer:
      "The Pakistan Air Force recruits airmen through its official recruitment portal and its selection and recruitment centres, which announce each intake in an advertisement. The PAF does not publish a syllabus, question count or pass mark for the airman tests. Candidates and guides describe an academic test at matric or intermediate level (English, mathematics, and physics for technical trades) and intelligence tests with verbal and non-verbal parts, followed by a medical and an interview. Categories, ages and education rules are set in each advertisement, so check the current one.",
    rows: [
      { label: "Run by", value: "Pakistan Air Force (PAF selection and recruitment centres)" },
      { label: "Registration", value: "Through the PAF's official recruitment portal, per each advertisement" },
      { label: "Written test content", value: "Not published; guides say English, maths, physics and verbal and non-verbal intelligence" },
      { label: "Pass mark", value: "Not published" },
      { label: "Airman training", value: "PAF Airmen Academy, Korangi, Karachi (since 2019)" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
    ],
    basedOn: "the PAF's rank structure and training institutions as documented in November 2026; joinpaf.gov.pk and paf.gov.pk did not load when checked",
    source: { name: "Join PAF", url: "https://joinpaf.gov.pk" },
  },
  pknle: {
    answer:
      "The National Registration Examination (NRE), formerly called the National Licensing Examination (NLE), is the exam a Pakistani graduate of a foreign medical college must pass before the Pakistan Medical and Dental Council grants full registration, under section 18 of the PMDC Act 2022. It has two steps. Step 1 is a theory paper of 200 multiple-choice questions, 30 percent applied basic sciences and 70 percent clinical sciences, and Step 2 is a 20-station clinical skills OSCE. Each needs 60 percent, with no negative marking. NUMS, Rawalpindi conducts it for the PM&DC at least twice a year.",
    rows: [
      { label: "Run by", value: "PM&DC, conducted by NUMS Rawalpindi" },
      { label: "For", value: "Pakistani graduates of foreign medical colleges" },
      { label: "Step 1", value: "200 MCQs: 60 basic sciences, 140 clinical" },
      { label: "Step 1 length", value: "3 hours 30 minutes (June 2025 sitting)" },
      { label: "Pass mark", value: "60% in each step, no negative marking" },
      { label: "Step 2", value: "Clinical Skills Examination, 20 OSCE stations" },
      { label: "Next Step 1", value: "8 November 2026 (PMDC notice of 5 October 2026)" },
    ],
    basedOn: "PM&DC NRE (Medical) Standards, Structure and Syllabus 2024 and PMDC press releases and notices, checked November 2026",
    source: { name: "Pakistan Medical and Dental Council", url: "https://pmdc.pk/" },
  },
  pkpnmc: {
    answer:
      "The Pakistan Nursing and Midwifery Council (PNMC), formerly the Pakistan Nursing Council, registers and licenses nurses, midwives and Lady Health Visitors in Pakistan. The Pakistan Nursing and Midwifery Council (Amendment) Act, 2023 lists among its functions carrying out licensure examinations for the grant of a licence to practise. As of November 2026, PNMC does not publish a question count, time limit or pass mark for a registered nurse licensing exam on its website, and Generic BSN graduates must complete a one-year internship before registration.",
    rows: [
      { label: "Run by", value: "Pakistan Nursing and Midwifery Council" },
      { label: "Law", value: "PNC Act 1973, amended by the PNMC (Amendment) Act 2023" },
      { label: "Questions", value: "Not published by PNMC" },
      { label: "Pass mark", value: "Not published by PNMC" },
      { label: "BSN registration", value: "One-year internship required for Generic BSN graduates" },
      { label: "Programme exams", value: "Provincial Nursing Examination Boards (Punjab, KP, Sindh, Balochistan)" },
    ],
    basedOn: "PNMC website (Licensing Exams, PNMC Act, registration and examination boards pages) and the PNMC (Amendment) Act 2023, checked November 2026",
    source: { name: "Pakistan Nursing and Midwifery Council", url: "https://pnmc.gov.pk/" },
  },
  zak53moto: {
    answer:
      "The Code 1 learner's licence is South Africa's learner's licence for a motorcycle with or without a sidecar, a motor tricycle or a motor quadricycle, the step before a Code A1 (125 cc or less) or Code A (over 125 cc) motorcycle licence. You must be 16 on the day of the test for a bike of 125 cc or less and 18 for a bigger one. It is the same K53 learner's test as for a car, written at a driving licence testing centre (DLTC) after an eye test, in three sections: rules of the road, road signs and markings, and vehicle controls, the controls section being for a motorcycle. Study guides say the test is 64 questions (28, 28 and 8) with each section passed separately. The learner's licence is valid for 24 months and cannot be extended.",
    rows: [
      { label: "Covers", value: "Motorcycles, motor tricycles and quadricycles" },
      { label: "Minimum age", value: "16 up to 125 cc, 18 over 125 cc" },
      { label: "Sections", value: "Rules, signs and markings, vehicle controls (28/28/8, guides say)" },
      { label: "Pass mark", value: "Each section separately (guides say 22, 23 and 6)" },
      { label: "Valid for", value: "24 months, cannot be extended" },
      { label: "Leads to", value: "Code A1 or Code A motorcycle licence" },
      { label: "Run by", value: "Driving licence testing centres (DLTCs)" },
    ],
    basedOn: "gov.za learner's licence service page and the National Road Traffic Regulations as quoted by Arrive Alive, checked November 2026; section counts and marks from study guides",
    source: { name: "gov.za: Apply for a learner's licence", url: "https://www.gov.za/services/driving-licence/apply-learners-licence" },
  },
  zare5: {
    answer:
      "The RE5 is the regulatory examination for representatives in all categories of financial services providers under South Africa's Financial Advisory and Intermediary Services (FAIS) Act, part of the fit and proper requirements set by the Financial Sector Conduct Authority (FSCA). According to the FSCA's January 2026 preparation guide, it has 50 multiple-choice questions with four options, to be answered in 2 hours, and the pass mark is 66% with no negative marking. It is a closed-book paper exam drawn from a central question bank, covers eight tasks from the FAIS Act and the General Code of Conduct to the FIC Act, the Ombud for FSPs and debarment, and can be written as many times as needed.",
    rows: [
      { label: "Questions", value: "50 multiple choice, four options (2% each)" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "66%, no negative marking" },
      { label: "Content", value: "8 tasks on the FAIS Act, Codes of Conduct, FIC Act and Ombud" },
      { label: "Format", value: "Closed book, paper exam at a venue" },
      { label: "Attempts", value: "No limit" },
      { label: "Run by", value: "FSCA, through its mandated examination body" },
    ],
    basedOn: "FSCA Preparation Guide for Regulatory Examinations (RE 1 and RE 5), 17 January 2026, and the RE5 task map, checked November 2026",
    source: { name: "Preparation Guide for Regulatory Examinations (RE 1 and RE 5)", url: "https://www.moonstone.co.za/wp-content/uploads/library/Regulatory%20Exam%20Library/RE%20Preparation%20Guidelines/RE1%20and%20RE5%20Preparation%20Guideline.pdf" },
  },
  zasaps: {
    answer:
      "The South African Police Service (SAPS) recruits entry-level police trainees through advertised intakes; the 2026/2027 advertisement (reference TRA26/27) closes on 13 November 2026. Applicants must be South African citizens aged 18 to 35 at the closing date, hold a Grade 12 certificate, be proficient in English and one other official language and have no criminal convictions or pending cases. Every applicant faces fitness, psychometric and integrity testing, a medical evaluation and an interview, and vetting that includes fingerprint verification; trainees then attend a SAPS Training Academy. SAPS does not publish the number of questions, the time or a pass mark for the written assessment; guides describe literacy, numeracy and reasoning questions. Applying costs nothing. Tigertest practises the literacy, numeracy and reasoning part with four 50-question mock tests and a 70% target.",
    rows: [
      { label: "Run by", value: "South African Police Service (SAPS)" },
      { label: "Assessments", value: "Fitness, psychometric and integrity testing, medical, interview, vetting" },
      { label: "Written test content (guides)", value: "Literacy, numeracy and reasoning" },
      { label: "Questions and time", value: "Not published" },
      { label: "Pass mark", value: "Not published" },
      { label: "Age and education", value: "18 to 35 at the closing date, Grade 12" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "Cost", value: "Free to apply" },
    ],
    basedOn: "SAPS entry-level police trainee advertisement 2026/2027 (TRA26/27) and e-Recruitment FAQ, checked November 2026",
    source: { name: "South African Police Service", url: "https://www.saps.gov.za/careers/ptrainees.php" },
  },
  zapsira: {
    answer:
      "In South Africa, nobody may work as a security officer for pay without registering with the Private Security Industry Regulatory Authority (PSIRA), under section 20 of the Private Security Industry Regulation Act 56 of 2001. Section 23 requires an applicant to be a fit and proper person, a South African citizen or permanent resident, at least 18 and mentally sound, to have met the prescribed training requirements, and to have no conviction for an offence listed in the Act's Schedule (within 10 years before applying in the Act as published; the Amendment Act 18 of 2014 drops that limit once in operation). Security officer training is done in grades at PSIRA-accredited training centres, and each course ends in an assessment the centre sets. No official question count or pass mark was found; 70% is Tigertest's target.",
    rows: [
      { label: "Questions", value: "Set by the training centre; not published by PSIRA" },
      { label: "Pass mark", value: "Not published; 70% is Tigertest's target" },
      { label: "Grades covered", value: "E, D and C (Tigertest's grouping of the course topics)" },
      { label: "Before registering", value: "Prescribed training at a PSIRA-accredited centre" },
      { label: "Minimum age", value: "18" },
      { label: "Citizenship", value: "South African citizen or permanent resident" },
      { label: "Run by", value: "PSIRA-accredited training centres; registration by PSIRA" },
    ],
    basedOn: "Private Security Industry Regulation Act 56 of 2001, ss. 20 and 23 (Government Gazette 23051), checked November 2026; assessment format not confirmed",
    source: { name: "South African Government: Private Security Industry Regulation Act", url: "https://www.gov.za/documents/private-security-industry-regulation-act" },
  },
  iesafepass: {
    answer:
      "Safe Pass is a one-day construction health and safety awareness programme run by SOLAS. Under the Construction Regulations 2013, craft and general construction workers, apprentices and people doing on-site security work in Ireland must hold a valid Safe Pass card. The course is given by SOLAS-approved tutors and ends with a multiple-choice assessment that the tutor reads aloud; SOLAS does not publish its length or pass mark. Cards are valid for four years. To renew, you repeat the course or take the alternative renewal test on a computer at a Pearson test centre: 50 multiple-choice questions in 45 minutes, with 45 correct needed to pass.",
    rows: [
      { label: "Course", value: "One day, with a SOLAS-approved tutor" },
      { label: "Course assessment", value: "Multiple choice, read aloud by the tutor; length and pass mark not published" },
      { label: "Renewal test", value: "50 questions in 45 minutes at a Pearson centre" },
      { label: "Renewal pass mark", value: "45 of 50 (90%)" },
      { label: "Card", value: "Valid four years" },
      { label: "Minimum age", value: "16 on the day of the course" },
      { label: "Run by", value: "SOLAS" },
    ],
    basedOn: "SOLAS Safe Pass and constructioncourses.ie Safe Pass information pages, and the Construction Regulations 2013, checked November 2026",
    source: { name: "SOLAS: Safe Pass", url: "https://www.solas.ie/construction-lp/safe-pass" },
  },
  iespsv: {
    answer:
      "The SPSV Driver Entry Test is the National Transport Authority's computer test that everyone must pass before applying to An Garda Síochána for a licence to drive a taxi, hackney or limousine in Ireland (not needed for a local area hackney driver licence). It has two modules: Industry Knowledge, 54 multiple-choice questions on SPSV regulations and good practice from the NTA's Official Manual, and Area Knowledge, 36 questions on the county you want to work in. You need 75 percent in each module, and if you fail one you retake only that module, within 12 months.",
    rows: [
      { label: "Questions", value: "90: Industry Knowledge 54, Area Knowledge 36" },
      { label: "Time", value: "54 minutes and 36 minutes" },
      { label: "Pass mark", value: "75% in each module" },
      { label: "Format", value: "Multiple choice on a computer; a few ask for two answers" },
      { label: "Where", value: "Five NTA test locations around Ireland" },
      { label: "Study material", value: "NTA Official Manual for Operating in the SPSV Industry" },
      { label: "Pass one module", value: "Retake only the other, within 12 months" },
      { label: "Needed for", value: "An SPSV driver licence from An Garda Síochána" },
    ],
    basedOn: "the NTA's SPSV driver entry test page and the Official Manual for Operating in the SPSV Industry, Edition 8.1 (September 2026), checked November 2026",
    source: { name: "NTA: The SPSV driver entry test", url: "https://www.nationaltransport.ie/taxi/driver-licensing/applying-for-an-spsv-driver-licence/the-spsv-driver-entry-test/" },
  },
  ieqfa: {
    answer:
      "The Qualified Financial Adviser (QFA) designation is a professional qualification recognised by the Central Bank of Ireland under its Minimum Competency Code, which sets the minimum knowledge anyone must have to advise consumers on, or arrange, retail financial products in Ireland. The LIA's QFA programme has six modules: Regulation, Life Assurance, Investment, Loans, Pensions and a Financial Advice capstone. The LIA says most modules, Regulation included, are a 2-hour online multiple-choice exam of 100 questions, held with remote invigilation in January, May and September; the capstone is 2.5 hours and three case study questions. The pass mark is not published on the LIA's exam pages.",
    rows: [
      { label: "Questions", value: "100 multiple choice (QFA Regulation, LIA)" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "Not published; 70% is Tigertest's target" },
      { label: "Format", value: "Online, remotely invigilated" },
      { label: "Sittings", value: "January, May and September" },
      { label: "Modules", value: "Regulation, Life Assurance, Investment, Loans, Pensions, Financial Advice" },
      { label: "Standard set by", value: "Central Bank of Ireland, Minimum Competency Code 2017" },
    ],
    basedOn: "LIA QFA programme and exam pages, and the Central Bank's consolidated Minimum Competency Code (June 2026) and Consumer Protection Code 2025, checked November 2026; pass mark not published",
    source: { name: "LIA: QFA, Certificate in Professional Financial Advice", url: "https://www.lia.ie/courses/certificate-in-professional-financial-advice" },
  },
  iepsa: {
    answer:
      "In Ireland, a security guard must hold a licence from the Private Security Authority (PSA) under the Private Security Services Act 2004, and the PSA must refuse anyone under 18 or not a fit and proper person. Since 1 November 2022 the Private Security (Licensing and Qualifications) Regulations require QQI Level 4 minor award 4N20604 Security Guarding Skills, or an equivalent, for a security guard (guarding) licence. QQI's specification assesses it by a theory examination worth 50% and a skills demonstration worth 50%, both of which must be passed; the training provider writes the exam paper, so no official question count or time is published. The award is graded Pass 50 to 64%, Merit 65 to 79% and Distinction 80 to 100%. 70% is Tigertest's target for these mock tests.",
    rows: [
      { label: "Qualification", value: "QQI Level 4 minor award 4N20604 Security Guarding Skills (10 credits)" },
      { label: "Assessment", value: "Theory examination 50% and skills demonstration 50%; pass both" },
      { label: "Questions", value: "Set by the training provider; not published" },
      { label: "Grades", value: "Pass 50-64%, Merit 65-79%, Distinction 80-100% (70% is Tigertest's target)" },
      { label: "Licence", value: "PSA security guard (guarding) licence" },
      { label: "Minimum age", value: "18" },
      { label: "Run by", value: "QQI-validated training providers; licensing by the PSA" },
    ],
    basedOn: "QQI component specification 4N20604 and S.I. 574/2022 as amended by S.I. 204/2024, checked November 2026",
    source: { name: "QQI: Security Guarding Skills 4N20604", url: "https://qsearch.qqi.ie/WebPart/AwardDetails?awardCode=4N20604" },
  },
  nzmoto: {
    answer:
      "The Class 6 learner licence is the first step to riding a motorcycle in New Zealand. You must be at least 16 and pass a basic handling skills test with an approved motorcycle instructor, then a computer-based multi-choice theory test on the road rules for motorcyclists at a driver licensing agent. Published guidance gives it the same format as the car learner test, 35 questions with at least 32 right to pass (drive.govt.nz gives 30 minutes for that test). On a learner licence you ride with no passenger, show an L plate on the rear, stay off the road between 10 pm and 5 am, do not tow, and ride only a LAMS-approved motorcycle.",
    rows: [
      { label: "Questions", value: "35 multi-choice (as the car learner test)" },
      { label: "Pass mark", value: "32 of 35" },
      { label: "Minimum age", value: "16" },
      { label: "First", value: "Basic handling skills test with an instructor" },
      { label: "Learner conditions", value: "No pillion, rear L plate, no riding 10 pm to 5 am, LAMS bike" },
      { label: "Run by", value: "NZTA Waka Kotahi, at licensing agents" },
    ],
    basedOn: "drive.govt.nz learner test page, ACC Ride Forever licensing and LAMS pages, and Wikipedia's summary of NZ licensing, checked November 2026 (NZTA's motorcycle pages could not be read)",
    source: { name: "drive.govt.nz: Doing the learner licence test", url: "https://drive.govt.nz/learner-licence/doing-the-learner-licence-test" },
  },
  nzheavy: {
    answer:
      "The Class 2 theory test is the computer test you pass in New Zealand to get a learner licence for a medium rigid truck: a rigid vehicle over 6,000 kg and up to 18,000 kg gross laden weight or a combination up to 12,000 kg. You need a full Class 1 licence first. It covers the heavy vehicle Road Code, including work time and logbook rules. Tigertest's practice tests are 35 questions with 33 to pass, the pass mark reported for the heavy learner test; check the official count and pass mark with NZTA.",
    rows: [
      { label: "Licence", value: "Class 2 learner licence (medium rigid vehicles)" },
      { label: "You need first", value: "A full Class 1 (car) licence" },
      { label: "Vehicles covered", value: "Rigid over 6,000 kg up to 18,000 kg GLW; combinations up to 12,000 kg" },
      { label: "Practice target", value: "33 of 35 (reported; check with NZTA)" },
      { label: "Work time", value: "5.5 h then 30 min break; 13 h a work day; 70 h then 24 h off" },
      { label: "Run by", value: "NZTA Waka Kotahi" },
    ],
    basedOn: "New Zealand heavy vehicle rules as in force November 2026; NZTA's test page could not be read",
    source: { name: "NZTA Waka Kotahi heavy vehicle licences", url: "https://www.nzta.govt.nz/driver-licences/getting-a-licence/" },
  },
  nziqn: {
    answer:
      "The IQN theoretical examination is the first test of competence the Nursing Council of New Zealand (Te Kaunihera Tapuhi o Aotearoa) asks of internationally qualified nurses who need one before registration; the clinical competence assessment (OSCE) follows. The registered nurse exam is 120 computer-based multiple-choice questions, each with one correct answer, in 165 minutes at a Pearson test centre in New Zealand or overseas: Part A, Medication safety, 12 questions in 30 minutes including medicine calculations with an on-screen calculator, and Part B, Nursing knowledge, 108 questions in 135 minutes linked to the Council's standards of competence. Results come within 24 hours as Pass or Fail for each part; no pass mark is published. You have six months from the invitation and three attempts, and a failed part is re-sat on its own.",
    rows: [
      { label: "Questions", value: "120 multiple choice: 12 in Part A, 108 in Part B (registered nurse)" },
      { label: "Time", value: "165 minutes: 30 for Part A, 135 for Part B, no scheduled breaks" },
      { label: "Pass mark", value: "Not published; each part is reported Pass or Fail" },
      { label: "Calculator", value: "Provided in the software for calculation questions" },
      { label: "Attempts", value: "3, within 6 months of the invitation; re-sit only a failed part" },
      { label: "Where", value: "Pearson test centres in New Zealand and many other countries" },
      { label: "Enrolled nurse exam", value: "90 questions in 135 minutes (9 in Part A, 81 in Part B)" },
    ],
    basedOn: "the Nursing Council's IQN theoretical examination handbook (version 1.5, October 2026) and the 2025 standards of competence for registered nurses",
    source: { name: "Nursing Council of New Zealand", url: "https://nursingcouncil.org.nz/IQN/IQN/Competence-assessment-process.aspx" },
  },
  nzsfe: {
    answer:
      "The State Final Examination is the examination the Nursing Council of New Zealand (Te Kaunihera Tapuhi o Aotearoa) sets for graduates of approved nursing programmes before it registers them as registered or enrolled nurses. A New Zealand graduate applying for registration as a registered nurse supplies their State Final Examination results, support from the head of their school of nursing and two referees, and the Council registers successful applicants as soon as practicable after they pass. The Council's public website does not set out the number of questions, time or pass standard; candidates should ask their school of nursing or the Council for the current exam details.",
    rows: [
      { label: "Run by", value: "Nursing Council of New Zealand (Te Kaunihera Tapuhi o Aotearoa)" },
      { label: "Who sits it", value: "Graduates of approved NZ nursing programmes, before registration" },
      { label: "Standards", value: "Standards of competence for registered nurses 2025 (six pou), in force for all purposes from 1 January 2026" },
      { label: "Questions and time", value: "Not published on the Council's website; ask your school of nursing" },
      { label: "Pass standard", value: "Not published on the Council's website" },
      { label: "After passing", value: "Registration, then an annual practising certificate" },
    ],
    basedOn: "Nursing Council of New Zealand: Register as a nurse, Registered nurse scope of practice (January 2025) and Standards of competence for registered nurses (2025), checked November 2026",
    source: { name: "Nursing Council of New Zealand: Register as a nurse", url: "https://www.nursingcouncil.org.nz/Public/NCNZ/nursing-section/Register_as_a_nurse.aspx" },
  },
  nzensf: {
    answer:
      "The State Final Examination for enrolled nurses is the examination the Nursing Council of New Zealand (Te Kaunihera Tapuhi o Aotearoa) sets for graduates of the 18-month Diploma in Enrolled Nursing before it registers them in the enrolled nurse scope. The Council's handbook for nursing programmes describes it as 90 multiple-choice questions in 90 minutes, held in March, July and November, with an overall pass of 70% across the whole exam; the Council's FAQ adds that there is no pass mark for each category and that candidates have three attempts. The 2025 sample paper has two parts, Part A Medicine Calculations and Part B Nursing Knowledge, with four options a question, answered as an enrolled nurse would act. Part B is linked to the five pou of the Standards of competence for enrolled nurses (February 2025).",
    rows: [
      { label: "Run by", value: "Nursing Council of New Zealand (Te Kaunihera Tapuhi o Aotearoa)" },
      { label: "Who sits it", value: "Diploma in Enrolled Nursing graduates, before registration" },
      { label: "Questions", value: "90 multiple choice, four options each" },
      { label: "Time", value: "90 minutes" },
      { label: "Parts", value: "Part A Medicine Calculations, Part B Nursing Knowledge" },
      { label: "Pass mark", value: "70% overall, no pass mark for each category" },
      { label: "Attempts", value: "Three" },
      { label: "Sittings", value: "March, July and November" },
      { label: "Standards", value: "Enrolled nurse scope and standards of competence, 2025 (five pou)" },
    ],
    basedOn: "Nursing Council of New Zealand: Handbook for pre-registration nursing programmes (May 2022), State Final Examination FAQ (October 2024), EN sample questions 2025, Enrolled nurse scope of practice (January 2025) and Standards of competence for enrolled nurses (February 2025), checked November 2026",
    source: { name: "Nursing Council of New Zealand: Enrolled nurse", url: "https://www.nursingcouncil.org.nz/Public/NCNZ/nursing-section/Enrolled_nurse.aspx" },
  },
  sgrtt: {
    answer:
      "The Riding Theory Test (RTT) is the second theory test for a class 2B motorcycle licence in Singapore, taken after the Basic Theory Test and before the Practical Riding Test. The Traffic Police say it tests riding safety, proper riding techniques and your interaction with other road users, based on their Riding Theory Booklet. After passing it you must pass the Practical Riding Test within one year, or take the RTT again. The Traffic Police do not publish the question count or pass mark; Tigertest's mock tests use 50 questions with a target of 45, the format guides quote for the BTT and FTT.",
    rows: [
      { label: "Questions", value: "Not published (Tigertest mocks: 50)" },
      { label: "Pass mark", value: "Not published (Tigertest target: 45 of 50)" },
      { label: "Licence", value: "Class 2B (below 200 cc, or below 15 kW electric)" },
      { label: "Before it", value: "Basic Theory Test" },
      { label: "Next step", value: "Practical Riding Test, within one year" },
      { label: "Study material", value: "Riding Theory Booklet (2 Jan 2026)" },
      { label: "Practice sets", value: "English, Malay, Mandarin, Tamil (Traffic Police)" },
      { label: "Run by", value: "Traffic Police; booked through your driving centre" },
    ],
    basedOn: "Traffic Police Riding Theory Booklet, Official Handbook (published online 2.1.2026), the Online Learning Portal and the Practise Driving and Riding Theory Test page, checked November 2026",
    source: { name: "Singapore Police Force: Online Learning Portal", url: "https://www.police.gov.sg/Knowledge-Hub/Traffic/Traffic-Matters/Online-Learning-Portal" },
  },
  sgm5: {
    answer:
      "RES5, Rules, Ethics and Skills for Financial Advisory Services, is the CMFAS module set by the Singapore College of Insurance (SCI) that representatives of financial advisers in Singapore need under MAS Notice FAA-N26. It replaced CMFAS Module 5 (M5) when that notice took effect on 1 April 2024, and a valid M5 pass counts as a RES5 pass. The paper is 150 multiple-choice questions in 3 hours: 110 in Part I on rules and regulations, which needs 75%, and 40 in Part II on ethics and skills, which needs 80%. It is a closed-book computer screen examination in English at SCI, with no marks deducted for wrong answers.",
    rows: [
      { label: "Questions", value: "150 multiple choice (Part I 110, Part II 40)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "75% in Part I and 80% in Part II" },
      { label: "Marking", value: "1 mark each, no deduction for wrong answers" },
      { label: "Format", value: "Closed-book computer screen exam at SCI, in English" },
      { label: "Replaces", value: "CMFAS Module 5 (M5), from 1 April 2024" },
      { label: "Run by", value: "Singapore College of Insurance, under MAS Notice FAA-N26" },
    ],
    basedOn: "SCI's RES5 exam page and MAS Notice FAA-N26, checked November 2026",
    source: { name: "Singapore College of Insurance: RES5 exam details", url: "https://www.scicollege.org.sg/Exam/ExamDetails/RES5" },
  },
  sgm9: {
    answer:
      "CMFAS M9, Life Insurance and Investment-Linked Policies, is the module set by the Singapore College of Insurance (SCI) on life insurance products, investment-linked policies (ILPs) and how they work. MAS Notice FAA-N26 lists it, with RES5 and M9A, for representatives who advise on or arrange life policies, and the combined CM-LIP module covers M9 and M9A together. The paper is 100 multiple-choice questions in 2 hours with a passing grade of 70%, one mark for each correct answer and no marks taken off for wrong or blank answers. It is a closed-book computer screen examination in English, and its 17 chapters run from risk and premiums through traditional products, riders, participating policies and ILPs to claims, contract and agency law, income tax and nominations.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Marking", value: "1 mark each, no deduction for wrong or blank answers" },
      { label: "Format", value: "Closed-book computer screen exam, in English" },
      { label: "Syllabus", value: "17 chapters; study text 7th Edition for exams from 22 September 2026" },
      { label: "Run by", value: "Singapore College of Insurance, under MAS Notice FAA-N26" },
    ],
    basedOn: "SCI's M9 exam page, SCI's study text notice and MAS Notice FAA-N26, checked November 2026",
    source: { name: "Singapore College of Insurance: M9 exam details", url: "https://www.scicollege.org.sg/Exam/ExamDetails/M9" },
  },
  sgpgi: {
    answer: "SCI's Personal General Insurance (PGI) module is an English, closed-book computer-screen exam with 50 multiple-choice questions in 75 minutes and a 70% passing grade. It covers personal motor, property, accident, travel, liability, critical illness, hospital cash, domestic worker and golfer insurance. Tigertest provides 200 original questions in four nonoverlapping 50-question tests and four topic sets. Topic weights are editorial and the paid SCI eBook is not reproduced.",
    rows: [
      { label: "Real exam", value: "50 multiple-choice questions; closed book" },
      { label: "Time", value: "75 minutes" },
      { label: "Pass mark", value: "70% (35 of 50); no negative marking" },
      { label: "Practice", value: "200 questions; four 50-question tests and four topic sets" },
      { label: "Coverage", value: "Seven public outline areas; editorial topic weights" },
      { label: "Scope", value: "PGI module; BCP is a separate certification requirement" },
    ],
    basedOn: "SCI public CGINM outline and format, checked November 28, 2026",
    source: { name: "Singapore College of Insurance CGI examinations", url: "https://www.scicollege.org.sg/Exam/ExamDetails/CGINM" },
  },
  sgm8: {
    answer: "The Singapore College of Insurance sets CMFAS Module 8, Collective Investment Schemes. Its eight chapters cover investment assets, financial markets, risk and return, time value, investment considerations, unit trusts and fund products. The standalone English-language paper has 50 multiple-choice questions in one hour. The pass mark is 70%, or 35 correct answers.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Time", value: "1 hour" },
      { label: "Pass mark", value: "70% (35 of 50)" },
      { label: "Marking", value: "1 mark per correct answer, no deduction for a wrong or blank response" },
      { label: "Format", value: "Closed-book computer exam in English" },
      { label: "Exam owner", value: "Singapore College of Insurance" },
    ],
    basedOn: "SCI standalone Module 8 syllabus and exam format, checked November 2026",
    source: { name: "Singapore College of Insurance M8 exam details", url: "https://www.scicollege.org.sg/Exam/ExamDetails/M8" },
  },
  sgm9a: {
    answer:
      "CMFAS Module 9A (M9A), Life Insurance and Investment-Linked Policies II, is a paper set by the Singapore College of Insurance (SCI). Under MAS Notice FAA-N26, representatives who advise on or arrange investment-linked policies and other life policies that are Specified Investment Products need M9A as well as Module 9 and RES5, unless exempt (for example with a degree in finance, actuarial science or insurance, or the CFA charter). It covers structured products, their risks, derivatives, Structured ILPs, portfolio investments with an insurance and case studies. The paper is 50 multiple-choice questions in 1 hour, and the passing grade is 70%. It is a closed-book computer screen examination in English, with no marks deducted for wrong answers.",
    rows: [
      { label: "Questions", value: "50 multiple choice" },
      { label: "Time", value: "1 hour" },
      { label: "Pass mark", value: "70%" },
      { label: "Marking", value: "1 mark each, no deduction for wrong answers" },
      { label: "Format", value: "Closed-book computer screen exam, in English, on weekdays" },
      { label: "Needed for", value: "Advising on or arranging ILPs, with M9 and RES5 (or CM-LIP for M9 and M9A together)" },
      { label: "Run by", value: "Singapore College of Insurance, under MAS Notice FAA-N26" },
    ],
    basedOn: "SCI's M9A exam page and MAS Notice FAA-N26, checked November 2026",
    source: { name: "Singapore College of Insurance: M9A exam details", url: "https://www.scicollege.org.sg/Exam/ExamDetails/M9A" },
  },
  sgvl: {
    answer:
      "In Singapore, anyone who drives a taxi or private hire car for hire needs a vocational licence from the Land Transport Authority (LTA): a Taxi Driver's Vocational Licence (TDVL), which covers taxis and private hire cars, or a Private Hire Car Driver's Vocational Licence (PDVL), which covers private hire cars only. Applicants must be Singapore Citizens aged at least 30 who have held a class 3 or 3A licence for more than a year. After LTA approves the application they attend the vocational licence course at an LTA-listed provider and sit an e-test at an LTA-appointed test centre: three papers on road safety and passenger engagement, rules and regulations, and routes. LTA does not publish the question count or pass mark. The licence is valid for three years.",
    rows: [
      { label: "Papers", value: "A: road safety and passengers; B: rules and regulations; C: routes" },
      { label: "Questions", value: "Not published" },
      { label: "Pass mark", value: "Not published; 80% is Tigertest's target" },
      { label: "Format", value: "E-test at an LTA-appointed test centre" },
      { label: "Before the test", value: "Vocational licence course (TDVL course 16 hours)" },
      { label: "Licence", value: "Valid three years; refresher course every six years" },
      { label: "Run by", value: "LTA (Land Transport Authority), Singapore" },
    ],
    basedOn: "LTA's OneMotoring vocational licence application and renewal pages and the course providers' published paper outlines, checked November 2026",
    source: { name: "OneMotoring (LTA): Vocational Licence Application", url: "https://onemotoring.lta.gov.sg/content/onemotoring/home/driving/vocational_licence/vocational_licence_application.html" },
  },
  sgsnb: {
    answer:
      "The Singapore Nursing Board (SNB) Registered Nurse Licensure Examination is the test foreign-trained nurses sit before they can register as a registered nurse in Singapore. It is a computer-based multiple-choice exam, delivered at Pearson VUE test centres since 28 November 2024, with 60 minutes on the clock and an on-screen calculator. Applications are made by the nurse's employing Singapore healthcare institution through SNB's portal, not by the nurse. Each candidate has two attempts. SNB publishes a test plan listing four core competencies and their categories, but it does not publish the number of questions, the weights or the pass mark.",
    rows: [
      { label: "Core competencies", value: "Legal and ethical practice; professional nursing practice; collaborative practice and teamwork; continuing professional education" },
      { label: "Format", value: "Computer-based multiple choice at a Pearson VUE test centre" },
      { label: "Time", value: "60 minutes, with an on-screen calculator" },
      { label: "Questions and pass mark", value: "Not published; 70% is Tigertest's readiness target" },
      { label: "Attempts", value: "Two attempts per candidate" },
      { label: "Applied for by", value: "The employing healthcare institution, through SNB's portal" },
      { label: "Run by", value: "Singapore Nursing Board; delivered by Pearson VUE" },
    ],
    basedOn: "SNB RN Licensure Examination test plan (April 2026), SNB's licensure examination and CBT FAQ pages, and the Code for Nurses and Midwives (2018), checked November 2026",
    source: { name: "Singapore Nursing Board: SNB Licensure Examinations", url: "https://www.snb.gov.sg/for-professionals/becoming-a-nurse-or-midwife/apply-for-registration-enrolment/snb-licensure-examinations/" },
  },
  jeemain: {
    answer:
      "JEE (Main) Paper 1 is the National Testing Agency's computer-based entrance test for B.E. and B.Tech. admission to NITs, IIITs and other centrally funded institutes, and the qualifying test for JEE (Advanced). It has 75 questions for 300 marks in 3 hours: 25 each in Mathematics, Physics and Chemistry, of which 20 are multiple choice (Section A) and 5 need a numerical value typed as an integer (Section B). Every answer earns 4 marks if correct and loses 1 if wrong, in both sections. For 2027 it is held in two sessions, January and April, and the better NTA score counts.",
    rows: [
      { label: "Subjects", value: "Mathematics, Physics, Chemistry (equal weight)" },
      { label: "Questions", value: "75: per subject 20 multiple choice and 5 numerical value" },
      { label: "Time", value: "3 hours" },
      { label: "Marks", value: "300 (100 per subject)" },
      { label: "Marking", value: "+4 correct, -1 wrong in both sections, 0 unanswered" },
      { label: "Result", value: "NTA scores (percentiles); the better of two sessions counts" },
      { label: "2027 sessions", value: "20 to 24 and 28 January, and 2 to 7 April 2027" },
      { label: "Languages", value: "13, including English and Hindi" },
      { label: "Given by", value: "National Testing Agency" },
    ],
    basedOn: "JEE (Main) 2027 Information Bulletin and syllabus, National Testing Agency, published 24 October 2026",
    source: { name: "National Testing Agency", url: "https://jeemain.nta.nic.in" },
  },
  neet: {
    answer:
      "NEET (UG) is the National Testing Agency's entrance exam for MBBS, BDS, AYUSH and other undergraduate medical courses in India. Per the NEET (UG) 2026 information bulletin it is one pen-and-paper paper of 180 compulsory multiple-choice questions in 180 minutes: Physics 45, Chemistry 45 and Biology (Botany and Zoology) 90, for 720 marks. A correct answer earns 4 marks and a wrong one loses 1. It is offered in 13 languages, and admission needs at least the 50th percentile (40th for SC, ST and OBC candidates).",
    rows: [
      { label: "Questions", value: "180, all compulsory, four options each" },
      { label: "Subjects", value: "Physics 45, Chemistry 45, Biology (Botany and Zoology) 90" },
      { label: "Time", value: "180 minutes (2026 window 2:00 to 5:15 PM including formalities)" },
      { label: "Marks", value: "720" },
      { label: "Marking", value: "+4 correct, -1 wrong, 0 unanswered" },
      { label: "Mode", value: "Pen and paper, one shift" },
      { label: "Languages", value: "13, including English and Hindi" },
      { label: "Qualifying", value: "50th percentile (40th for SC, ST, OBC-NCL)" },
      { label: "Given by", value: "National Testing Agency" },
    ],
    basedOn: "NTA Information Bulletin for NEET (UG) 2026 and NTA notices of 15 May and 12 June 2026 (re-examination held 21 June 2026)",
    source: { name: "National Testing Agency", url: "https://neet.nta.nic.in" },
  },
  mhtcet: {
    answer:
      "MHT-CET is the Maharashtra State Common Entrance Test Cell's entrance test for first-year engineering, technology and pharmacy degrees in Maharashtra. In the PCM group it has two papers of multiple choice questions, each worth 100 marks in 90 minutes: Mathematics, 50 questions at 2 marks each, and Physics and Chemistry, 50 questions each at 1 mark each. Questions follow the Maharashtra State Board syllabus, about 20 percent Std XI and 80 percent Std XII, and there is no negative marking. In 2026 the PCM group could sit the exam twice, in April and in May.",
    rows: [
      { label: "Papers", value: "Mathematics; Physics and Chemistry" },
      { label: "Questions", value: "50 Mathematics, 50 Physics, 50 Chemistry" },
      { label: "Marks", value: "100 per paper (Mathematics 2 per question, Physics and Chemistry 1)" },
      { label: "Time", value: "90 minutes per paper" },
      { label: "Negative marking", value: "None" },
      { label: "Syllabus", value: "Maharashtra State Board, about 20% Std XI and 80% Std XII" },
      { label: "Results", value: "Percentiles across sessions" },
      { label: "Given by", value: "State Common Entrance Test Cell, Maharashtra" },
    ],
    basedOn: "State CET Cell syllabus and marking scheme for MHT-CET 2026 and its PCM result notices of 16 and 19 June 2026",
    source: { name: "State Common Entrance Test Cell, Maharashtra", url: "https://cetcell.mahacet.org" },
  },
  kcet: {
    answer:
      "KCET (UGCET) is the Karnataka Examinations Authority's Common Entrance Test for admission to engineering, farm science, veterinary, nursing and pharmacy courses in Karnataka. It has four papers over two days: Physics and Chemistry on the first day, Mathematics and Biology on the second. Each paper has 60 multiple choice questions with four options, one mark each, in 80 minutes, answered on an OMR sheet. There is no negative marking, but a question with more than one answer marked scores nothing. Questions are based on the First and Second PUC syllabi of Karnataka's Department of Pre-University Education. Engineering candidates take Physics, Chemistry and Mathematics, and the engineering rank uses CET and qualifying-examination marks in those subjects in equal proportion.",
    rows: [
      { label: "Papers", value: "Physics, Chemistry, Mathematics, Biology" },
      { label: "Questions", value: "60 per paper, four options" },
      { label: "Marks", value: "1 per question, 60 per paper" },
      { label: "Time", value: "80 minutes per paper" },
      { label: "Negative marking", value: "None (multiple answers score nothing)" },
      { label: "Engineering stream", value: "Physics, Chemistry, Mathematics" },
      { label: "Syllabus", value: "I and II PUC, Karnataka Department of Pre-University Education" },
      { label: "Engineering rank", value: "CET and II PUC PCM marks, equal proportion" },
      { label: "Given by", value: "Karnataka Examinations Authority (KEA)" },
    ],
    basedOn: "the KEA Information Bulletin for UGCET-2026 (17 January 2026)",
    source: { name: "Karnataka Examinations Authority", url: "https://cetonline.karnataka.gov.in/kea/" },
  },
  cuet: {
    answer:
      "The CUET (UG) General Aptitude Test (test code 501) is one of the 37 papers of the Common University Entrance Test for undergraduate admission to central and participating universities, conducted by the National Testing Agency. Under the CUET (UG) 2026 Information Bulletin it has 50 compulsory multiple-choice questions in 60 minutes, taken as a computer based test in 13 mediums. Each right answer earns 5 marks and each wrong one loses 1. The syllabus is general knowledge, current affairs, general mental ability, numerical ability, quantitative reasoning (arithmetic, algebra, geometry, mensuration and statistics) and logical and analytical reasoning; NTA's 2026 syllabus for test 501 also lists general science and environment literacy. Candidates may take up to five CUET papers, and each university decides which papers a course requires.",
    rows: [
      { label: "Questions", value: "50, all compulsory" },
      { label: "Time", value: "60 minutes" },
      { label: "Marks", value: "5 per right answer, 250 in all" },
      { label: "Negative marking", value: "1 mark per wrong answer" },
      { label: "Syllabus", value: "GK and current affairs, mental ability, numerical ability, quantitative, logical and analytical reasoning, general science and environment" },
      { label: "Mode", value: "Computer based test, multiple shifts, NTA scores" },
      { label: "Mediums", value: "13 Indian languages, English included" },
      { label: "Paper choice", value: "Up to five CUET papers in all, languages included" },
      { label: "Given by", value: "National Testing Agency" },
    ],
    basedOn: "the CUET (UG) 2026 Information Bulletin and the 2026 General Test (501) syllabus of the National Testing Agency",
    source: { name: "National Testing Agency", url: "https://cuet.nta.nic.in" },
    tigertest:
      "Tigertest has two full CUET General Test practice tests of 50 questions in 60 minutes and eight topic drills: three for general knowledge and one each for mental ability, numerical ability, quantitative reasoning, logical reasoning and analytical reasoning. All of it is free with no account required; scores are percent correct, with the +5/-1 marking explained rather than applied.",
  },
  qudurat: {
    answer:
      "Qudurat, the General Aptitude Test (GAT), is the university admission aptitude test of Qiyas, the National Center for Assessment at ETEC (the Education and Training Evaluation Commission) in Saudi Arabia, for secondary school students in their second and third years and for graduates. Under ETEC's Test-Taker's Guide it has 5 sections of 24 multiple-choice questions, 120 in all, in 2 hours and 5 minutes, with no calculator, and it is offered in Arabic and English, on paper and on computer. The verbal section covers verbal analogies (17%), sentence completion (7%), contextual error (10%) and reading comprehension (21%); the quantitative section of the Science Tracks version covers arithmetic (23%), geometry (10%), algebra (4%) and data analysis (8%). There is no pass mark: the score is norm-referenced, and each university decides how much weight to give it.",
    rows: [
      { label: "Questions", value: "120 multiple choice, in 5 sections of 24" },
      { label: "Time", value: "2 hours 5 minutes, a time limit per section, no scheduled breaks" },
      { label: "Verbal", value: "Analogies 17%, sentence completion 7%, contextual error 10%, reading 21%" },
      { label: "Quantitative (Science Tracks)", value: "Arithmetic 23%, geometry 10%, algebra 4%, data analysis 8%" },
      { label: "Calculator", value: "Not allowed" },
      { label: "Scoring", value: "Norm-referenced, no pass or fail; 65 is average, 81 and above is the top 5%" },
      { label: "Languages", value: "Arabic and English" },
      { label: "Attempts and validity", value: "Five attempts; a result is valid for five years" },
      { label: "Given by", value: "ETEC (Qiyas, the National Center for Assessment)" },
    ],
    basedOn: "ETEC's General Aptitude Test page and its English GAT Test-Taker's Guide (checked November 2026)",
    source: { name: "ETEC", url: "https://etec.gov.sa/en/centers/qiyas" },
    tigertest:
      "Tigertest has two full practice tests of the GAT in English, each 120 questions in 2 hours 5 minutes (a verbal section in three timed parts and a quantitative section in two), and eight drills with Basics. Everything is free with no account required. Scores are percent correct; the Arabic GAT and the Humanities Tracks version are not modelled.",
  },
  reet: {
    answer:
      "REET Level 1 is the Rajasthan Eligibility Examination for Teachers of Classes 1 to 5, conducted by the Board of Secondary Education, Rajasthan. Under the REET 2024 notification (exam held 27 and 28 February 2025), it has 150 one-mark multiple-choice questions in 2 hours 30 minutes, in five parts of 30: Child Development and Pedagogy, Language I, Language II, Mathematics and Environmental Studies. Each question has four options, and the OMR sheet has a fifth bubble, E, for a question the candidate chooses not to answer; a question with no bubble filled loses one-third of a mark, more than 10 percent left with no bubble disqualifies, and no deduction is set for a wrong answer. General candidates qualify with 60 percent and SC, OBC, MBC, EWS and ST candidates with 55 percent, with lower marks for some other groups, and the certificate is valid for life. No new REET notice had been published as of November 2026.",
    rows: [
      { label: "Questions", value: "150 MCQs, 1 mark each" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Parts", value: "CDP, Language I, Language II, Maths, EVS (30 each)" },
      { label: "Negative marking", value: "1/3 mark for a question with no bubble filled (E = not answering); none for wrong answers" },
      { label: "Qualifying mark", value: "60% general; 55% SC, OBC, MBC, EWS, ST (36% ST in TSP areas)" },
      { label: "Latest exam", value: "REET 2024, held 27 and 28 February 2025" },
      { label: "Certificate", value: "Valid for life" },
      { label: "Conducted by", value: "Board of Secondary Education, Rajasthan (BSER)" },
    ],
    basedOn: "the board's REET 2024 notification No. 01/2024 of 12 December 2024, checked November 2026",
    source: { name: "Board of Secondary Education, Rajasthan", url: "https://rajeduboard.rajasthan.gov.in/" },
  },
  uptet: {
    answer:
      "UPTET Paper 1 is the Uttar Pradesh Teacher Eligibility Test for teachers of Classes 1 to 5, conducted since 2026 by the Uttar Pradesh Education Service Selection Commission (UPESSC). It has 150 one-mark multiple-choice questions in 2 hours 30 minutes, in five sections of 30: Child Development and Pedagogy, Language I (Hindi), Language II (English, Urdu or Sanskrit), Mathematics and Environmental Studies. There is no negative marking. The qualifying mark is 90 of 150 (60 percent) for general candidates and 82 of 150 (55 percent) for SC, ST, OBC, EWS, dependants of freedom fighters, ex-servicemen and candidates with disabilities. The 2026 test (Advertisement No. 01/UPTET/2026, published 20 March 2026) was held on OMR sheets on 2 to 4 July 2026, with results on 26 August 2026.",
    rows: [
      { label: "Questions", value: "150 MCQs, 1 mark each" },
      { label: "Time", value: "2 hours 30 minutes" },
      { label: "Sections", value: "CDP, Hindi, Language II, Maths, EVS (30 each)" },
      { label: "Language II", value: "English, Urdu or Sanskrit" },
      { label: "Negative marking", value: "None" },
      { label: "Qualifying mark", value: "90/150 (60%) general, 82/150 (55%) reserved" },
      { label: "Latest test", value: "2 to 4 July 2026 (OMR); result 26 August 2026" },
      { label: "Certificate", value: "Valid for life (UP government order, June 2021)" },
      { label: "Conducted by", value: "UP Education Service Selection Commission (UPESSC)" },
    ],
    basedOn: "the UPESSC UPTET 2026 information booklet (Adv. No. 01/UPTET/2026) and the August 2026 result reports, checked November 2026",
    source: { name: "UPESSC", url: "https://upessc.up.gov.in" },
  },
  ugcnet: {
    answer:
      "UGC-NET is the National Eligibility Test that the National Testing Agency conducts for the University Grants Commission, usually in June and December cycles, to decide eligibility for Junior Research Fellowship, Assistant Professor and PhD admission. It is a computer-based test of two papers in one 3-hour sitting with no break. Paper 1, the General Paper on Teaching and Research Aptitude, has 50 compulsory questions for 100 marks, five from each of ten units; Paper 2, on the candidate's subject, has 100 questions for 200 marks. Each question carries 2 marks and there is no negative marking. Candidates need at least 40% aggregate across both papers (35% for reserved categories) to be considered.",
    rows: [
      { label: "Paper 1", value: "50 questions, 100 marks, 5 from each of 10 units" },
      { label: "Paper 2", value: "100 questions, 200 marks, on your subject" },
      { label: "Time", value: "3 hours for both papers, no break" },
      { label: "Negative marking", value: "None (2 marks per correct answer)" },
      { label: "Minimum to be considered", value: "40% aggregate of both papers (35% reserved)" },
      { label: "Languages", value: "English and Hindi" },
      { label: "Given by", value: "National Testing Agency (NTA) for the UGC" },
    ],
    basedOn: "the NTA UGC-NET December 2026 information bulletin and the UGC NET Bureau's Paper I syllabus (code 00)",
    source: { name: "NTA UGC-NET", url: "https://ugcnet.nta.nic.in/" },
  },
  aissee: {
    answer:
      "The AISSEE (All India Sainik Schools Entrance Examination) is the National Testing Agency's entrance test for Class 6 and Class 9 of the Sainik Schools and approved New Sainik Schools, run for the Sainik Schools Society of the Ministry of Defence. Under the AISSEE-2026 Information Bulletin, the Class 6 paper has 125 multiple-choice questions for 300 marks in 150 minutes, on an OMR sheet: Language 25 questions (2 marks each), Mathematics 50 (3 marks each), Intelligence 25 and General Knowledge 25 (2 marks each), with no negative marking. Candidates aged 10 to 12 can take it in English, Hindi or 11 other languages, and girls may apply for Class 6. To qualify for the existing Sainik Schools a candidate needs at least 25 percent in each subject and 40 percent overall (no minimum for SC and ST candidates there); seats are then given by school-wise merit lists and e-counselling.",
    rows: [
      { label: "Questions", value: "125 multiple choice, 300 marks" },
      { label: "Time", value: "150 minutes" },
      { label: "Sections", value: "Language 25, Mathematics 50, Intelligence 25, General Knowledge 25" },
      { label: "Marking", value: "3 marks per Mathematics question, 2 for the others, no negative marking" },
      { label: "Qualifying marks", value: "25% in each subject and 40% overall (existing Sainik Schools; none for SC/ST)" },
      { label: "Who can take it", value: "Boys and girls aged 10 to 12 on 31 March of the admission year" },
      { label: "Given by", value: "National Testing Agency (NTA) for the Sainik Schools Society" },
    ],
    basedOn: "the AISSEE-2026 Information Bulletin (exam held on 18 January 2026); check the AISSEE-2027 bulletin when NTA publishes it",
    source: { name: "National Testing Agency", url: "https://exams.nta.nic.in/sainik-school-society/" },
  },
  aphug: {
    answer:
      "The AP Human Geography Exam is a fully digital, 2 hour 15 minute exam from the College Board. Section I has 60 multiple-choice questions in 60 minutes, 50% of the score; some stand alone and some come in sets, and about 30% to 40% use a map, table, chart, graph, image, infographic or landscape. Section II has 3 free-response questions in 75 minutes, the other 50%. The course has seven units: Unit 1, Thinking Geographically, is 8% to 10% of the multiple-choice section and Units 2 to 7 are 12% to 17% each. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "60 questions, 60 minutes, 50% of score" },
      { label: "Free response", value: "3 questions, 75 minutes, 50% of score" },
      { label: "Answer choices", value: "5 per multiple-choice question" },
      { label: "Stimulus questions", value: "About 30% to 40% of the multiple choice" },
      { label: "Units", value: "7: Unit 1 8-10%, Units 2 to 7 12-17% each" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP Human Geography Course and Exam Description (effective fall 2020, clarifications as of June 2026) and AP Central exam page",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-human-geography/exam" },
    tigertest:
      "Tigertest has two full 60-question AP Human Geography multiple-choice sections and seven drills, one per unit, all free with no account required. The free-response questions are not included, and maps and images are described in words.",
  },
  apcalcab: {
    answer:
      "The AP Calculus AB Exam is a 3 hour 10 minute exam from the College Board, given in May. From May 2027, Section I has 42 multiple-choice questions with four choices in 1 hour 40 minutes (50% of the score): Part A, 29 questions in 62 minutes with no calculator, and Part B, 13 questions in 38 minutes with a graphing calculator required. Section II has 6 free-response questions in 90 minutes (50%). The exam is hybrid digital: multiple choice in the Bluebook app, which has a built-in Desmos graphing calculator for the calculator parts, and free responses handwritten. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "42 questions, 1 hr 40 min, 50% of score" },
      { label: "Part A", value: "29 questions, 62 minutes, no calculator" },
      { label: "Part B", value: "13 questions, 38 minutes, graphing calculator required" },
      { label: "Free response", value: "6 questions, 90 minutes, 50%" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Units", value: "8, from 5-10% (Differential Equations) to 15-20% (Integration)" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
    ],
    basedOn: "the College Board AP Calculus AB exam page and Course and Exam Description with the clarifications for fall 2026 (May 2027 exam)",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam" },
    tigertest:
      "Tigertest has two full 42-question AP Calculus AB multiple-choice sections and eight drills, one per unit, all free with no account required. The free-response section is not included.",
  },
  jambmath: {
    answer:
      "Mathematics is one of the subjects of the JAMB Unified Tertiary Matriculation Examination (UTME), the computer-based test for admission to Nigerian universities, polytechnics and colleges of education, and is required for most science, engineering and social science courses. Guides give the UTME as 180 objective questions in 2 hours across four subjects: Use of English has 60 questions and each other subject, Mathematics included, 40. Each subject is scored out of 100, so the total is out of 400. The syllabus has five sections: Number and Numeration, Algebra, Geometry and Trigonometry, Calculus, and Statistics. Candidates may not bring a calculator; guides say the CBT has a basic on-screen one. JAMB set minimum scores of 150 for universities and 100 for polytechnics and colleges of education for 2026 admissions; institutions and courses set their own, usually higher, cut-off marks.",
    rows: [
      { label: "Questions", value: "40 in Mathematics (180 in the whole UTME)" },
      { label: "Time", value: "2 hours for all four subjects" },
      { label: "Format", value: "Computer-based, objective (multiple choice)" },
      { label: "Sections", value: "Number and Numeration, Algebra, Geometry and Trigonometry, Calculus, Statistics" },
      { label: "Score", value: "Out of 100 per subject, 400 in all" },
      { label: "2026 minimum score", value: "150 universities, 100 polytechnics and colleges of education" },
      { label: "Run by", value: "Joint Admissions and Matriculation Board (JAMB)" },
    ],
    basedOn: "the JAMB website and widely reproduced UTME syllabus guides, checked November 2026. Question counts are guides' figures; JAMB publishes no count per topic",
    source: { name: "JAMB", url: "https://www.jamb.gov.ng" },
  },
  wasscemath: {
    answer:
      "General Mathematics, called Mathematics (Core) in Ghana, is one of the two core subjects of the West African Senior School Certificate Examination (WASSCE), set by the West African Examinations Council (WAEC) for candidates in Nigeria, Ghana, Sierra Leone, Liberia and The Gambia; WAEC Nigeria says every 2026 and 2027 candidate sits English Language and General Mathematics. WAEC's syllabus, as published by waecsyllabus.com and other copies, sets two papers, both compulsory. Paper 1 has 50 multiple-choice objective questions drawn from the common areas of the syllabus, answered in 1 1/2 hours for 50 marks. Paper 2 has 13 essay questions in two sections, of which candidates answer 10 in 2 1/2 hours for 100 marks. Silent, non-programmable calculators and WAEC-approved mathematical tables are allowed. Results are graded A1 to F9; WAEC does not publish how marks convert to grades.",
    rows: [
      { label: "Paper 1", value: "50 multiple-choice questions, 1 1/2 hours, 50 marks" },
      { label: "Paper 2", value: "13 essay questions, answer 10, 2 1/2 hours, 100 marks" },
      { label: "Calculator", value: "Silent, non-programmable calculators allowed" },
      { label: "Topics", value: "Number and numeration, algebraic processes, mensuration, plane geometry, coordinate geometry, trigonometry, statistics and probability" },
      { label: "Grades", value: "A1 to F9" },
      { label: "Taken in", value: "Nigeria, Ghana, Sierra Leone, Liberia and The Gambia" },
      { label: "Run by", value: "West African Examinations Council (WAEC)" },
    ],
    basedOn: "WAEC's General Mathematics / Mathematics (Core) syllabus as published by waecsyllabus.com (page and PDF) and matching copies, and the WAEC Nigeria FAQ, checked November 2026. WAEC's own sites do not serve the syllabus, and WAEC publishes no count per topic",
    source: { name: "WAEC syllabus (waecsyllabus.com)", url: "https://waecsyllabus.com/mathematics/" },
  },
  jambbio: {
    answer:
      "Biology is one of the subjects in JAMB's Unified Tertiary Matriculation Examination (UTME), the computer-based test for admission to Nigerian universities, polytechnics and colleges of education, and is required for most medical, health, agricultural and life-science courses. The UTME is 180 objective questions in 2 hours across four subjects: Use of English has 60 questions and each of the other three subjects, Biology included, has 40. Each subject is scored out of 100, so the total is out of 400. The Biology syllabus has five sections: Variety of Organisms, Form and Functions, Ecology, Heredity and Variations, and Evolution. JAMB set minimum scores of 150 for universities and 100 for polytechnics and colleges of education for 2026 admissions; institutions and courses set their own, usually higher, cut-off marks.",
    rows: [
      { label: "Questions", value: "40 in Biology (180 in the whole UTME)" },
      { label: "Time", value: "2 hours for all four subjects" },
      { label: "Format", value: "Computer-based, objective (multiple choice)" },
      { label: "Sections", value: "Variety of Organisms, Form and Functions, Ecology, Heredity and Variations, Evolution" },
      { label: "Score", value: "Out of 100 per subject, 400 in all" },
      { label: "2026 minimum score", value: "150 universities, 100 polytechnics and colleges of education" },
      { label: "Run by", value: "Joint Admissions and Matriculation Board (JAMB)" },
    ],
    basedOn: "the JAMB website and widely reproduced UTME syllabus guides, checked November 2026. JAMB publishes no split of the 40 questions by topic",
    source: { name: "JAMB", url: "https://www.jamb.gov.ng" },
  },
  jambchem: {
    answer:
      "Chemistry is one of the subjects of the JAMB Unified Tertiary Matriculation Examination (UTME), the computer-based test for admission to Nigerian universities, polytechnics and colleges of education, and is required for courses such as medicine, pharmacy and engineering. The UTME is 180 objective questions in 2 hours across four subjects: Use of English has 60 questions and each other subject, including Chemistry, 40. Each subject is scored out of 100, so the total is out of 400. The JAMB Chemistry syllabus has 18 topics, from separation of mixtures and the mole to electrolysis, metals, organic compounds and astronomical chemistry. JAMB set minimum scores of 150 for universities and 100 for polytechnics and colleges of education for 2026 admissions; institutions and courses set their own, usually higher, cut-off marks.",
    rows: [
      { label: "Questions", value: "40 in Chemistry (180 in the whole UTME)" },
      { label: "Time", value: "2 hours for all four subjects" },
      { label: "Format", value: "Computer-based, four-option multiple choice" },
      { label: "Syllabus", value: "18 topics, physical, inorganic and organic chemistry" },
      { label: "Score", value: "Out of 100 per subject, 400 in all" },
      { label: "2026 minimum score", value: "150 universities, 100 polytechnics and colleges of education" },
      { label: "Run by", value: "Joint Admissions and Matriculation Board (JAMB)" },
    ],
    basedOn: "the JAMB UTME Chemistry syllabus (copy for the 2026/2027 cycle), the JAMB website and UTME guides, checked November 2026",
    source: { name: "JAMB", url: "https://www.jamb.gov.ng" },
  },
  vidyagyan: {
    answer: "VidyaGyan is a Shiv Nadar Foundation residential-school initiative with Class 6 admissions. The UP entrance process includes preliminary and main examinations. The latest accessible owner subject notice, for the 2026–27 main exam, describes Class 4–5 language, mathematics, science, general knowledge and aptitude skills. Tigertest offers English-language supporting skills practice, not a simulation of either current entrance stage. Prepare Hindi separately and follow current official instructions.",
    rows: [
      { label: "Practice scope", value: "English-language Class 4–5 skills for Class 6 preparation" },
      { label: "Practice bank", value: "160 originals; four drills and two 40-question skills tests" },
      { label: "Practice timer", value: "60 minutes; a Tigertest choice, not official stage timing" },
      { label: "Practice score", value: "Percentage correct, not a selection cutoff" },
      { label: "Not covered", value: "Hindi, picture-only reasoning, OMR mechanics and interviews" },
      { label: "Price", value: "All drills and both skills tests are free" },
    ],
    basedOn: "VidyaGyan's 2026–27 main-exam subject notice and current admissions portal, checked 17 November 2026. No detailed current-year blueprint was located; practice weights and timer are chosen by Tigertest",
    source: { name: "VidyaGyan admissions", url: "https://vidyagyan.in/admissions" },
  },
  apcsp: {
    answer: "AP Computer Science Principles introduces computing, data, algorithms, networks and computing impacts. Its current multiple-choice section has 70 questions in 120 minutes and contributes 70% of the AP score. Create and its written responses contribute 30%. Tigertest provides 200 original MCQ questions, five drills and two full-length MCQ tests; it does not assess Create or AP Computer Science A.",
    rows: [
      { label: "Multiple choice", value: "70 questions in 120 minutes; 70% of AP score" },
      { label: "Question types", value: "57 standalone single-answer, 5 passage single-answer, 8 choose-two" },
      { label: "Create and written response", value: "30% of AP score; not covered here" },
      { label: "Practice score", value: "Percentage correct; no AP 1–5 conversion" },
      { label: "Practice bank", value: "200 originals, five drills, two 70-question tests" },
      { label: "Price", value: "All drills and both tests are free" },
    ],
    basedOn: "College Board CSP CED effective Fall 2023 and current exam page, checked 17 November 2026. A redesign is announced for the 2027–28 school year; this bank follows the current framework",
    source: { name: "College Board AP CSP exam", url: "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam" },
  },
  jamblit: {
    answer: "JAMB Literature in English is a UTME subject for applicants whose chosen courses require it. The current IBASS syllabus covers drama, prose, poetry, general literary terms and appreciation of unseen extracts, as well as prescribed plays, novels and poems. Tigertest offers 120 original literary-skills questions, four drills and two 40-question practice tests. It does not cover prescribed-book knowledge or reproduce JAMB past questions. Read the current prescribed texts separately.",
    rows: [
      { label: "Exam owner", value: "Joint Admissions and Matriculation Board (JAMB), Nigeria" },
      { label: "Practice format", value: "Two 40-question tests, four literary-skills drills" },
      { label: "Practice timer", value: "30 minutes per test, chosen by Tigertest" },
      { label: "Practice score", value: "Percentage correct; a study target, not an admission pass mark" },
      { label: "Not covered", value: "Knowledge of the prescribed books and poems" },
      { label: "Price", value: "All drills and both practice tests are free" },
    ],
    basedOn: "JAMB's current IBASS Literature in English syllabus, fetched 17 November 2026; no effective year or topic weights printed. Practice weights and timer are Tigertest choices",
    source: { name: "JAMB IBASS Literature syllabus", url: "https://ibass.jamb.gov.ng/static/media/Literature.f24a00818658eb8ecbd0.pdf" },
  },
  jambphys: {
    answer:
      "Physics is one of the subjects candidates for science, engineering and medical courses take in the JAMB Unified Tertiary Matriculation Examination (UTME), the computer-based test for admission to Nigerian universities, polytechnics and colleges of education. Guides that reproduce the JAMB brochure give the UTME as 180 objective questions in 2 hours across four subjects: Use of English has 60 questions and each other subject, Physics included, has 40. Each subject is scored out of 100, so the total is out of 400. The Physics syllabus runs from measurement, motion and energy through heat, waves and light to electricity, magnetism, modern physics, electronics, and fibre optics and lasers. JAMB set minimum scores of 150 for universities and 100 for polytechnics and colleges of education for 2026 admissions; institutions and courses set their own, usually higher, cut-off marks.",
    rows: [
      { label: "Questions", value: "40 in Physics (180 in the whole UTME)" },
      { label: "Time", value: "2 hours for all four subjects" },
      { label: "Format", value: "Computer-based, four-option multiple choice" },
      { label: "Syllabus", value: "Mechanics, heat, waves and optics, electricity and magnetism, modern physics and electronics" },
      { label: "Score", value: "Out of 100 per subject, 400 in all" },
      { label: "2026 minimum score", value: "150 universities, 100 polytechnics and colleges of education" },
      { label: "Run by", value: "Joint Admissions and Matriculation Board (JAMB)" },
    ],
    basedOn: "the JAMB website and UTME Physics syllabus guides that reproduce the IBASS brochure, checked November 2026. Question counts are guides' figures; JAMB publishes no topic weights",
    source: { name: "JAMB", url: "https://www.jamb.gov.ng" },
  },
  wassceeng: {
    answer:
      "English Language is a core subject of the West African Senior School Certificate Examination (WASSCE), run by the West African Examinations Council (WAEC), so every candidate takes it. WAEC's English Language syllabus, as published by syllabus sites, sets three papers. Paper 1 is 80 four-option objective questions in 1 hour for 40 marks; in Nigeria, Sierra Leone, Liberia and The Gambia that is forty on lexis (everyday vocabulary and the words of sixteen fields such as building, health, law and sport, synonyms, antonyms, idioms and figurative usage) and forty on structure. Paper 2 is an essay, a comprehension passage and a summary in 2 hours for 100 marks. Paper 3 is 60 multiple-choice items in 45 minutes for 30 marks: the Test of Orals in Nigeria and Liberia, listening comprehension in The Gambia and Sierra Leone (the syllabus's detailed section adds Ghana). Ghana's Paper 1 differs: 30 lexis, 20 structure and 30 literature. Results are graded A1 to F9.",
    rows: [
      { label: "Papers", value: "Paper 1 objective, Paper 2 essay, comprehension and summary, Paper 3 orals or listening" },
      { label: "Paper 1", value: "80 questions in 1 hour for 40 marks; 40 lexis and 40 structure outside Ghana" },
      { label: "Paper 2", value: "Essay, comprehension and summary in 2 hours, 100 marks" },
      { label: "Paper 3", value: "60 questions in 45 minutes, 30 marks (Test of Orals in Nigeria and Liberia)" },
      { label: "Grades", value: "A1 to F9" },
      { label: "Run by", value: "West African Examinations Council (WAEC)" },
    ],
    basedOn: "WAEC's English Language syllabus as published by waecsyllabus.com (updated September 5, 2026) and myschool.ng, which agree with the hosted syllabus PDF, and WAEC Nigeria's FAQ, checked November 2026. WAEC's own sites do not serve the syllabus, so the format is the syllabus as those sites reproduce it",
    source: { name: "WAEC Nigeria", url: "https://www.waecnigeria.org" },
  },
  apgov: {
    answer:
      "The AP U.S. Government and Politics Exam is a fully digital, 3-hour exam from the College Board. Section I has 55 multiple-choice questions in 80 minutes (50% of the score): about 30 stand alone and the rest come in sets on quantitative data, a foundational document or other text, and visuals such as maps and cartoons. Section II has four free-response questions in 100 minutes (50%): concept application, quantitative analysis, SCOTUS comparison and an argument essay. The course has five units and requires 13 foundational documents (four added for 2026-27) and 14 Supreme Court cases. Scores are reported from 1 to 5, and wrong answers are not penalized.",
    rows: [
      { label: "Multiple choice", value: "55 questions, 80 minutes, 50% of score" },
      { label: "Free response", value: "4 questions, 100 minutes, 50%" },
      { label: "Answer choices", value: "4 per multiple-choice question" },
      { label: "Units", value: "5; Unit 2 (branches) is 25-36% of the multiple choice" },
      { label: "Required content", value: "13 foundational documents, 14 Supreme Court cases" },
      { label: "Score", value: "1 to 5; no penalty for wrong answers" },
      { label: "Given by", value: "College Board, digital in the Bluebook app" },
    ],
    basedOn: "the College Board AP U.S. Government and Politics Course and Exam Description (effective fall 2026), its fall 2026 clarifications and the AP Central exam page",
    source: { name: "College Board AP Central", url: "https://apcentral.collegeboard.org/courses/ap-united-states-government-and-politics/exam" },
    tigertest:
      "Tigertest has two full 55-question AP U.S. Government and Politics multiple-choice sections and seven drills by unit, all free with no account required. The free-response questions are not included.",
  },
  ngpolice: {
    answer:
      "Constables are recruited into the Nigeria Police Force by the Police Service Commission (PSC), working with the Force. In the 2025/2026 exercise for 50,000 constables, applicants applied free on the PSC portal, then attended physical, medical and credentials screening, and those who passed sat a written aptitude test on 28 to 30 April 2026 at centres in all 36 states and the FCT, before background checks. In 2024 the PSC had JAMB run the test as a CBT. The PSC does not publish the number of questions, the time or a pass mark; guides describe English, mathematics, general knowledge and current affairs. General Duty applicants in 2025/2026 had to be 18 to 25 with five credits including English and Mathematics.",
    rows: [
      { label: "Run by", value: "Police Service Commission, with the Nigeria Police Force" },
      { label: "Format", value: "Written aptitude test, computer based (CBT)" },
      { label: "Questions and time", value: "Not published (guides: 60 to 100 questions in up to an hour)" },
      { label: "Subjects (guides)", value: "English, mathematics, general knowledge, current affairs" },
      { label: "Pass mark", value: "Not published" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "Age (General Duty, 2025/2026)", value: "18 to 25" },
      { label: "Education (General Duty)", value: "Five credits incl. English and Mathematics" },
      { label: "Cost", value: "Free (the PSC warns against anyone charging)" },
    ],
    basedOn: "Police Service Commission notices of December 2025 to April 2026, the 2025/2026 recruitment advertisement and the PSC's 2024 statement on the JAMB-run CBT, checked November 2026",
    source: { name: "Police Service Commission", url: "https://www.psc.gov.ng/" },
  },
  cdcfib: {
    answer:
      "The CDCFIB recruitment test is the computer-based test set by the Civil Defence, Correctional, Fire and Immigration Services Board, which recruits for four paramilitary services under the Federal Ministry of Interior: the Nigeria Security and Civil Defence Corps, the Nigerian Correctional Service, the Federal Fire Service and the Nigeria Immigration Service. You apply through the Board's recruitment portal when an exercise opens; shortlisted applicants take the test, then physical screening, document checks and a medical. In the 2025 exercise the test was online from 12 to 19 November, taken on a laptop, desktop or phone with camera and microphone and watched by AI proctoring. The Board does not publish the number of questions, the time limit, the subjects or a pass mark; guides describe multiple-choice questions on English, mathematics, reasoning, general knowledge and the services.",
    rows: [
      { label: "Run by", value: "Civil Defence, Correctional, Fire and Immigration Services Board (CDCFIB)" },
      { label: "Services", value: "NSCDC, Correctional Service, Federal Fire Service, Immigration Service" },
      { label: "Format (2025)", value: "Online CBT, multiple choice, AI-proctored, at a scheduled slot" },
      { label: "Questions and time", value: "Not published by the Board (guides report 100; some candidates reported 40)" },
      { label: "Pass mark", value: "Not published" },
      { label: "Topics (guides)", value: "English, mathematics, reasoning, general knowledge, the four services" },
      { label: "After the CBT", value: "Physical screening, document checks, medical" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
    ],
    basedOn: "Board instructions for the November 2025 online CBT as reported by Nigerian news outlets, with the cdcfib.gov.ng portal under maintenance, checked November 2026",
    source: { name: "CDCFIB", url: "https://cdcfib.gov.ng" },
  },
  ngarmy: {
    answer:
      "The Nigerian Army recruits soldiers through its Regular Recruits Intake (RRI) and officers through Short Service (SSC) and Direct Short Service (DSSC) courses, applied for free on its recruitment portal. It does not publish a syllabus, question count or pass mark for its written tests. For the 90th and 91st Regular Recruits Intakes (2025 and 2026), the Army said there would be no pre-selection computer-based test: shortlisted applicants were screened in their state of origin on documents, physical fitness and medical fitness (the 89th intake, in 2025, had announced one). Officer applicants go before a selection board; for Short Service Course 49/2026 it was reported to include document checks, physical, medical and academic tests and an oral interview. Candidates and guides describe written aptitude papers in English language, mathematics and general knowledge. For 91RRI, applicants needed at least four passes including English Language in no more than two sittings and had to apply through their state of origin.",
    rows: [
      { label: "Run by", value: "Nigerian Army (recruitment portal)" },
      { label: "Routes", value: "Regular Recruits Intake, SSC and DSSC officer courses" },
      { label: "Pre-selection CBT", value: "None in the 90th and 91st intakes (the 89th had one)" },
      { label: "Recruit screening", value: "State of origin: documents, physical fitness, medical" },
      { label: "Officer selection board", value: "Documents, physical, medical, academic tests, interview (SSC 49/2026, per reports)" },
      { label: "Written test content", value: "Not published; guides say English, mathematics, general knowledge" },
      { label: "Pass mark", value: "Not published" },
      { label: "Recruit entry (91RRI)", value: "4 passes incl. English, 2 sittings max; NIN and BVN" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
    ],
    basedOn: "the Army's 91RRI (2026), SSC 49/2026 and DSSC 29/2026 notices as reprinted in Nigerian news and job listings, checked November 2026; the portal itself could not be loaded",
    source: { name: "Nigerian Army recruitment portal", url: "https://recruitment.army.mil.ng" },
  },
  ngcustoms: {
    answer:
      "The Nigeria Customs Service recruits through an online application, document screening and then a computer-based test (CBT). In the exercise advertised on 27 December 2024 for 3,927 places in the Superintendent, Inspectorate and Customs Assistant cadres, 573,523 people applied and 286,697 were invited to the CBT in September and October 2025. Candidates sat it online from any location, on a laptop or desktop with a webcam, after a compulsory pre-test two days earlier; Superintendent applicants were told to expect a further CBT. The Service has not published the number of questions, the time or the pass mark. Guides describe a general aptitude test in English, mathematics and general knowledge.",
    rows: [
      { label: "Run by", value: "Nigeria Customs Service" },
      { label: "Cadres", value: "Superintendent, Inspectorate, Customs Assistant" },
      { label: "Format", value: "Online CBT on a laptop or desktop with webcam (2025)" },
      { label: "Pre-test", value: "Compulsory, two days before the CBT (2025)" },
      { label: "Questions and pass mark", value: "Not published by the Service" },
      { label: "Subjects (guides)", value: "English, mathematics, general knowledge" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 70% target" },
      { label: "Latest exercise", value: "Advertised 27 December 2024; CBT September to October 2025" },
    ],
    basedOn: "Nigeria Customs Service press release on its recruitment CBT (September 2025) and news reports of the 9 October 2025 Inspectorate and Customs Assistant CBT, checked November 2026",
    source: { name: "Nigeria Customs Service", url: "https://customs.gov.ng/" },
  },
  trcnpqe: {
    answer:
      "The Professional Qualifying Examination (PQE) is the computer-based exam candidates take as part of registration with the Teachers Registration Council of Nigeria (TRCN), the regulator set up by the TRCN Act of 1993. TRCN's PQE curriculum guide lists 60 questions in 60 minutes, held in batches in May and November diets, across five core areas worth 20% each: Pedagogy, Literacy, Numeracy, ICT and Safeguarding. Candidates need at least an NCE, PGDE or PDE in Education and sit under Category A (PhD), B (master's), C (bachelor's or PGDE) or D (NCE). TRCN does not publish a pass mark on its PQE pages.",
    rows: [
      { label: "Run by", value: "Teachers Registration Council of Nigeria (TRCN)" },
      { label: "Questions", value: "60" },
      { label: "Time", value: "60 minutes" },
      { label: "Format", value: "Computer-based, multiple choice" },
      { label: "Areas", value: "Pedagogy, Literacy, Numeracy, ICT, Safeguarding, 20% each" },
      { label: "Diets", value: "May and November, in batches" },
      { label: "Eligibility", value: "At least an NCE, PGDE or PDE in Education" },
      { label: "Pass mark", value: "Not published by TRCN (guides say 50%)" },
    ],
    basedOn: "the TRCN PQE curriculum guide, registration and PQE past questions pages on trcn.gov.ng, checked November 2026",
    source: { name: "Teachers Registration Council of Nigeria", url: "https://trcn.gov.ng/pqe-curriculum" },
  },
  cpafar: {
    answer:
      "FAR (Financial Accounting and Reporting) is one of the three Core sections of the Uniform CPA Examination, developed by the AICPA and delivered with NASBA and the state boards of accountancy. It lasts 4 hours and has 50 multiple-choice questions and 7 task-based simulations, each half of the score. Scores run from 0 to 99 and 75 passes; it is a scaled score, not a percent correct. Under the Blueprints effective January 1, 2026 its three content areas are Financial Reporting (30 to 40%), Select Balance Sheet Accounts (30 to 40%) and Select Transactions (25 to 35%).",
    rows: [
      { label: "Time", value: "4 hours" },
      { label: "Questions", value: "50 multiple choice, 7 task-based simulations" },
      { label: "Score weighting", value: "50% multiple choice, 50% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Content areas", value: "Financial Reporting, Balance Sheet Accounts, Select Transactions" },
      { label: "Blueprint", value: "AICPA, effective January 1, 2026" },
      { label: "Run by", value: "AICPA, NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA CPA Exam Blueprints effective January 1, 2026 and the 2027 summary of changes, checked November 2026",
    source: { name: "AICPA: What is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam" },
  },
  cpareg: {
    answer:
      "REG, Taxation and Regulation, is one of the three Core sections of the Uniform CPA Examination. It runs 4 hours with 72 multiple-choice questions and 8 task-based simulations, each worth half the score, and scores are reported from 0 to 99 with 75 to pass. Under the AICPA's blueprint effective January 2026 it covers ethics, professional responsibilities and federal tax procedures (10 to 20%), business law (15 to 25%), federal taxation of property transactions (5 to 15%), of individuals (22 to 32%) and of entities (23 to 33%). Candidates are not tested on tax amounts indexed to inflation.",
    rows: [
      { label: "Section time", value: "4 hours" },
      { label: "Multiple-choice questions", value: "72, in two testlets of 36" },
      { label: "Task-based simulations", value: "8" },
      { label: "Score weighting", value: "50% MCQ, 50% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Largest areas", value: "Taxation of entities and of individuals, about 55%" },
      { label: "Run by", value: "AICPA, with NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA's Uniform CPA Examination Blueprints effective January 2026 and NASBA's score information, checked November 2026",
    source: { name: "AICPA: Learn what is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/download/learn-what-is-tested-on-the-cpa-exam" },
  },
  nmls: {
    answer:
      "The NMLS SAFE Mortgage Loan Originator Test is the National Test with Uniform State Content that every state uses to license mortgage loan originators under the federal SAFE Act. It has 120 multiple-choice questions, 115 scored and 5 unscored, in 190 minutes, and you need 75% or better to pass. It covers federal mortgage laws (24%), Uniform State Content (11%), general mortgage knowledge (20%), loan origination activities (27%) and ethics (18%), and is taken at a Prometric test center or online with remote proctoring.",
    rows: [
      { label: "Questions", value: "120 (115 scored, 5 unscored)" },
      { label: "Time", value: "190 minutes" },
      { label: "Passing score", value: "75%" },
      { label: "Largest area", value: "Loan origination activities, 27%" },
      { label: "Where", value: "Prometric test center or online" },
      { label: "Run by", value: "NMLS, delivered by Prometric" },
    ],
    basedOn: "NMLS SAFE MLO Test Handbook and content outline, checked November 2026",
    source: { name: "NMLS: SAFE MLO Test", url: "https://mortgage.nationwidelicensingsystem.org/knowledge/Products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_intro.html" },
  },
  series65: {
    answer:
      "The Series 65 is the Uniform Investment Adviser Law Examination, written by NASAA and administered by FINRA. It has 130 scored multiple-choice questions plus 10 unscored pretest questions in 180 minutes, and you pass by answering at least 92 of the 130 scored questions correctly. Most states require it, or an approved professional designation such as the CFP, before registering an investment adviser representative. No firm sponsorship is needed. Its four sections are economic factors (15%), investment vehicles (25%), client recommendations and strategies (30%), and laws, regulations and ethics (30%).",
    rows: [
      { label: "Questions", value: "130 scored, plus 10 unscored" },
      { label: "Time", value: "180 minutes" },
      { label: "Passing score", value: "92 of 130 correct" },
      { label: "Sponsorship", value: "Not required" },
      { label: "Qualifies you as", value: "Investment adviser representative (IAR)" },
      { label: "Largest sections", value: "Recommendations 30%, laws and ethics 30%" },
      { label: "Run by", value: "NASAA, administered by FINRA" },
    ],
    basedOn: "NASAA's Series 65 content outline (effective June 12, 2023) and exam page, checked November 2026",
    source: { name: "NASAA: Series 65 Exam Content Outline", url: "https://www.nasaa.org/exams/study-guides/series-65-exam-content-outline/" },
  },
  series63: {
    answer:
      "The Series 63 is the Uniform Securities Agent State Law Examination, written by NASAA and administered by FINRA. It has 65 multiple-choice questions, 60 scored and 5 unscored, in 75 minutes, and you pass by answering at least 43 of the 60 scored questions correctly. Most states require it before an agent of a broker-dealer can register there. It tests the Uniform Securities Act of 1956 as amended by NASAA, NASAA's model rules and statements of policy, and federal and FINRA rules on agents, ethics and customer communications, with ethical practices the largest subject at 25%.",
    rows: [
      { label: "Questions", value: "60 scored, plus 5 unscored" },
      { label: "Time", value: "75 minutes" },
      { label: "Passing score", value: "43 of 60 correct" },
      { label: "Largest subject", value: "Ethical practices, 25%" },
      { label: "Law tested", value: "Uniform Securities Act of 1956, as amended by NASAA" },
      { label: "Corequisite", value: "None" },
      { label: "Run by", value: "NASAA, administered by FINRA" },
    ],
    basedOn: "NASAA's Series 63 overview and test specifications (effective June 12, 2023) and FINRA's Series 63 page, checked November 2026",
    source: { name: "NASAA: Series 63 Exam", url: "https://www.nasaa.org/exams/study-guides/series-63-exam-content-outline/" },
  },
  series24: {
    answer:
      "The Series 24 is FINRA's General Securities Principal Qualification Examination. It has 150 scored multiple-choice questions, plus 10 unscored pretest questions, in 3 hours and 45 minutes, and the passing score is 70, on an equated scale. Candidates also need the SIE and a representative-level corequisite such as the Series 7. A General Securities Principal supervises a broker-dealer's securities business, but not options or municipal securities, which have their own principal exams.",
    rows: [
      { label: "Questions", value: "150 scored, plus 10 unscored" },
      { label: "Time", value: "3 hours 45 minutes" },
      { label: "Passing score", value: "70" },
      { label: "Largest function", value: "Supervision of general broker-dealer activities, 45 of 150" },
      { label: "Corequisites", value: "SIE plus Series 7 (or 57, 79, 82, 86 and 87)" },
      { label: "Not covered", value: "Options and municipal securities supervision" },
      { label: "Run by", value: "FINRA" },
    ],
    basedOn: "FINRA's Series 24 content outline and Series 24 exam page, checked November 2026",
    source: { name: "FINRA: Series 24 Exam", url: "https://www.finra.org/registration-exams-ce/qualification-exams/series24" },
  },
  series6: {
    answer:
      "The Series 6 is FINRA's Investment Company and Variable Contracts Products Representative exam. It has 50 scored multiple-choice questions with four choices each, plus 5 unscored pretest questions, in 1 hour and 30 minutes, and the passing score is 70, an equated scaled score. Passed together with the SIE, its corequisite, it lets a person sell mutual funds, variable annuities, variable life insurance, unit investment trusts and 529 plans. FINRA's outline has four functions: investment information, recommendations and records 50%, seeking business 24%, opening accounts 16% and processing transactions 10%.",
    rows: [
      { label: "Questions", value: "50 scored, plus 5 unscored" },
      { label: "Time", value: "1 hour 30 minutes" },
      { label: "Passing score", value: "70" },
      { label: "Largest function", value: "Investment information and recommendations, 50%" },
      { label: "Products covered", value: "Mutual funds, variable annuities and life, UITs, 529 plans" },
      { label: "Corequisite", value: "SIE" },
      { label: "Run by", value: "FINRA" },
    ],
    basedOn: "FINRA's Series 6 content outline and Series 6 exam page, checked November 2026",
    source: { name: "FINRA: Series 6 Exam", url: "https://www.finra.org/registration-exams-ce/qualification-exams/series6" },
  },
  series66: {
    answer:
      "The Series 66 is the Uniform Combined State Law Examination, written by NASAA and administered by FINRA. It has 110 multiple-choice questions, 100 scored and 10 unscored, in 150 minutes, and you pass by answering at least 73 of the 100 scored questions correctly. Passed with the Series 7, its corequisite, it lets a state register a person as both an agent of a broker-dealer and an investment adviser representative. NASAA's outline has four sections: laws, regulations and ethics 45%, client recommendations and strategies 30%, investment vehicles 17% and economic factors 8%.",
    rows: [
      { label: "Questions", value: "100 scored, plus 10 unscored" },
      { label: "Time", value: "150 minutes" },
      { label: "Passing score", value: "73 of 100 correct" },
      { label: "Largest section", value: "Laws, regulations and ethics, 45%" },
      { label: "Law tested", value: "Uniform Securities Act of 1956, as amended by NASAA" },
      { label: "Corequisite", value: "Series 7" },
      { label: "Run by", value: "NASAA, administered by FINRA" },
    ],
    basedOn: "NASAA's Series 66 overview and test specifications (effective June 12, 2023) and FINRA's Series 66 page, checked November 2026",
    source: { name: "NASAA: Series 66 Exam", url: "https://www.nasaa.org/exams/study-guides/series-66-exam-content-outline/" },
  },
  aswb: {
    answer:
      "The ASWB Masters exam is the Association of Social Work Boards licensing exam that most US states and several Canadian provinces use for the first license after a master's degree in social work, often called the LMSW. Since August 3, 2026 it has 122 multiple-choice questions in two sections of 61, with four hours to finish; 12 are unscored pretest questions, so 110 count. Questions have three or four options. The outline has three content areas: Values and Ethics 35%, Assessment and Planning 33%, and Intervention and Practice 32%. The result is pass or fail, with the number of correct answers needed set for each exam form.",
    rows: [
      { label: "Questions", value: "122 multiple choice (110 scored, 12 pretest)" },
      { label: "Time", value: "4 hours, two sections of 61" },
      { label: "Options", value: "3 or 4 per question" },
      { label: "Pass mark", value: "Pass/fail; number correct needed varies slightly by exam form" },
      { label: "Content", value: "Values and Ethics 35%, Assessment and Planning 33%, Intervention and Practice 32%" },
      { label: "Since", value: "August 3, 2026 (2026 outline, 3 content areas)" },
      { label: "Where", value: "Pearson test centers, after board approval" },
      { label: "Run by", value: "Association of Social Work Boards (ASWB)" },
    ],
    basedOn: "The ASWB Examination Guidebook (2026), Masters content outline, checked November 2026",
    source: { name: "ASWB: Examination Guidebook", url: "https://www.aswb.org/wp-content/uploads/2026/05/2026-Social-Work-Licensing-Exam-Guidebook-5.4.2026.pdf" },
  },
  arrt: {
    answer:
      "The ARRT Radiography exam is the American Registry of Radiologic Technologists' certification exam for radiographers, the registry that leads to the R.T.(R) credential most states use for licensing. It has 230 multiple-choice questions on a computer, 200 scored and 30 unscored pilot items. Under the content specifications in force through February 28, 2027, the scored questions are Patient Care 33, Safety 50, Image Production 51 and Procedures 66. Revised specifications take effect on March 1, 2027 (31, 46, 51 and 72). Results are reported as a scaled score; study guides report 75 on a 1 to 99 scale as the passing standard.",
    rows: [
      { label: "Questions", value: "230 multiple choice (200 scored, 30 pilot)" },
      { label: "Pass mark", value: "Scaled score of 75 (1 to 99), per study guides" },
      { label: "Content", value: "Patient Care 33, Safety 50, Image Production 51, Procedures 66" },
      { label: "Biggest category", value: "Procedures, 66 of 200" },
      { label: "From March 1, 2027", value: "Patient Care 31, Safety 46, Image Production 51, Procedures 72" },
      { label: "Credential", value: "R.T.(R), Registered Technologist in Radiography" },
      { label: "Run by", value: "American Registry of Radiologic Technologists (ARRT)" },
    ],
    basedOn: "The ARRT Radiography Examination Content Specifications (2022) and ARRT's May 2026 notice of the 2027 revision, checked November 2026",
    source: { name: "ARRT: Updated Radiography Documents", url: "https://www.arrt.org/news/article/2026/05/01/updated-radiography-documents-2026" },
  },
  arrtct: {
    answer:
      "The ARRT CT exam is the American Registry of Radiologic Technologists' certification exam in computed tomography, often taken through ARRT's postprimary pathway after a supporting credential such as radiography. It has 195 multiple-choice questions on a computer, 165 scored and 30 unscored pilot items, with 195 minutes of test time. Under the content specifications in effect from September 1, 2026, the scored questions are Patient Care 21, Safety 21, Image Production 52 and Procedures 71. Results are scaled scores from 1 to 99, and a scaled score of 75 passes.",
    rows: [
      { label: "Questions", value: "195 multiple choice (165 scored, 30 pilot)" },
      { label: "Time", value: "195 minutes of test time, 215-minute appointment" },
      { label: "Pass mark", value: "Scaled score of 75 (1 to 99)" },
      { label: "Content", value: "Patient Care 21, Safety 21, Image Production 52, Procedures 71" },
      { label: "Biggest category", value: "Procedures, 71 of 165" },
      { label: "Attempts", value: "Three attempts within three years of the first exam window" },
      { label: "Run by", value: "American Registry of Radiologic Technologists (ARRT)" },
    ],
    basedOn: "The ARRT Computed Tomography Examination Content Specifications (effective September 1, 2026) and ARRT's 2026 Postprimary Eligibility Pathway Handbook, checked November 2026",
    source: { name: "ARRT: Computed Tomography Content Specifications", url: "https://assets-us-01.kc-usercontent.com:443/406ac8c6-58e8-00b3-e3c1-0c312965deb2/7e8095ab-e424-496d-a5d4-d1e951d5783b/CT_Content_Specifications_2026.pdf" },
  },
  arrtmri: {
    answer:
      "The ARRT MRI exam is the American Registry of Radiologic Technologists' certification exam in magnetic resonance imaging. Candidates qualify either through an MRI educational program (the primary pathway) or with a supporting credential plus structured education and clinical experience (the postprimary pathway). It has 200 scored multiple-choice questions on a computer plus unscored pilot items: 30 pilot items and 230 minutes of test time on the primary pathway, 20 pilot items and 210 minutes on the postprimary pathway, according to ARRT's 2026 handbooks. Under the content specifications in effect from February 1, 2025, the scored questions are Patient Care 16, Safety 21, Image Production 106 and Procedures 57. Results are scaled scores from 1 to 99, and a scaled score of 75 passes. ARRT plans revised specifications from February 1, 2028.",
    rows: [
      { label: "Questions", value: "200 scored, plus 30 pilot (primary) or 20 pilot (postprimary)" },
      { label: "Time", value: "230 minutes (primary) or 210 minutes (postprimary) of test time" },
      { label: "Pass mark", value: "Scaled score of 75 (1 to 99)" },
      { label: "Content", value: "Patient Care 16, Safety 21, Image Production 106, Procedures 57" },
      { label: "Biggest category", value: "Image Production, 106 of 200" },
      { label: "Attempts", value: "Three attempts within three years of the first exam window" },
      { label: "Run by", value: "American Registry of Radiologic Technologists (ARRT)" },
    ],
    basedOn: "The ARRT Magnetic Resonance Imaging Examination Content Specifications (effective February 1, 2025) and ARRT's 2026 Primary and Postprimary Eligibility Pathway Handbooks, checked November 2026",
    source: { name: "ARRT: Magnetic Resonance Imaging Content Specifications", url: "https://assets-us-01.kc-usercontent.com:443/406ac8c6-58e8-00b3-e3c1-0c312965deb2/8a6d78b2-c8bf-4a57-b824-85a9bc5a98e5/Magnetic%20Resonance%20Imaging%20Content%20Specifications%202025.pdf" },
  },
  nce: {
    answer:
      "The National Counselor Examination (NCE) is the National Board for Certified Counselors' exam for entry-level professional counselors, required for counselor licensure in many states and one of two exam options for the National Certified Counselor (NCC) credential. It has 200 multiple-choice questions in 3 hours and 45 minutes, 160 scored and 40 unscored field-test items, with a 15-minute break after question 100, taken at a Pearson VUE test center or online through OnVUE. The content outline has six domains: professional practice and ethics, intake, assessment and diagnosis, areas of clinical focus, treatment planning, counseling skills and interventions, and core counseling attributes. NBCC sets the passing point for each form by a modified Angoff method. From July 1, 2027 a new version has 170 questions with three options each and six new domains.",
    rows: [
      { label: "Questions", value: "200 multiple choice (160 scored, 40 field-test)" },
      { label: "Time", value: "3 hours 45 minutes, plus a 15-minute break after question 100" },
      { label: "Pass mark", value: "Set per form by modified Angoff; no published percentage" },
      { label: "Content", value: "6 domains, aligned with the 8 CACREP core areas" },
      { label: "Biggest domain", value: "Counseling Skills and Interventions, 48 of 160" },
      { label: "Where", value: "Pearson VUE test centers or online (OnVUE)" },
      { label: "Coming July 1, 2027", value: "170 questions, 3 options each, scaled 100 to 500, 360 to pass" },
      { label: "Run by", value: "National Board for Certified Counselors (NBCC)" },
    ],
    basedOn: "NBCC's NCE content outline and state licensure handbook (rev. September 2024), and the 2027 exam specifications, checked November 2026",
    source: { name: "NBCC: National Counselor Examination", url: "https://www.nbcc.org/exams/nce" },
  },
  texesppr: {
    answer:
      "The TExES Pedagogy and Professional Responsibilities EC-12 (160), the PPR, is the pedagogy exam most Texas teacher candidates take for a standard classroom certificate, alongside a content exam. It is a computer-administered test of 100 selected-response questions, some unscored, in a 5-hour appointment (4 hours 45 minutes of testing), offered year round by appointment. Scores run from 100 to 300 and 240 passes. It covers four domains and 13 competencies: designing instruction and assessment (34%), the classroom environment (13%), implementing instruction and assessment (33%) and professional roles and responsibilities (20%). TEA plans a performance-based Texas Test of Educator Proficiency (T-TEP) to replace it as the required pedagogy assessment, pending SBEC action; TEA's 2026 newsletters list 2029.",
    rows: [
      { label: "Run by", value: "Texas Educator Certification Examination Program (Pearson) for TEA" },
      { label: "Questions", value: "100 selected-response, some unscored" },
      { label: "Time", value: "5-hour appointment, 4 hours 45 minutes of testing" },
      { label: "Passing score", value: "240 on a 100 to 300 scale" },
      { label: "Domains", value: "I 34%, II 13%, III 33%, IV 20% (13 competencies)" },
      { label: "Grades covered", value: "Early childhood to grade 12" },
      { label: "Alternative", value: "edTPA is accepted alongside the PPR; T-TEP planned, pending SBEC" },
      { label: "Not modelled here", value: "Decision sets (as prep guides describe them) are written as single scenario questions" },
    ],
    basedOn: "Texas Educator Certification Examination Program test page and exam framework for 160 PPR EC-12, TEA's Chapter 235 pedagogy standards FAQ (May 2025) and TEA educator preparation newsletters (April and July 2026), checked November 2026",
    source: { name: "Texas Educator Certification Examination Program", url: "https://www.tx.nesinc.com/" },
  },
  praxisplt: {
    answer:
      "Praxis Principles of Learning and Teaching: Grades K-6 (test code 5622) is an ETS test that many states require for an elementary teaching license. It lasts 2 hours and has 70 selected-response questions plus 4 constructed-response questions about two case histories. The selected-response questions cover Students as Learners (22.5% of the score), Instructional Process (22.5%), Assessment (15%), and Professional Development, Leadership and Community (15%); the written responses, Analysis of Instructional Scenarios, are the other 25%. ETS does not set a passing score: each state sets its own qualifying score.",
    rows: [
      { label: "Run by", value: "ETS (Praxis program)" },
      { label: "Questions", value: "70 selected response + 4 constructed response on two case histories" },
      { label: "Time", value: "2 hours (about 70 minutes selected response, 50 minutes written)" },
      { label: "Content", value: "Students as Learners 22.5%, Instructional Process 22.5%, Assessment 15%, Professional Development 15%, case histories 25%" },
      { label: "Pass mark", value: "Set by each state (guides report 160 on a 100-200 scale in many states)" },
      { label: "Delivery", value: "Computer delivered, at a test center or at home online" },
      { label: "Based on", value: "InTASC Model Core Teaching Standards" },
      { label: "Not modelled here", value: "The four case-history written responses" },
    ],
    basedOn: "The ETS Praxis Study Companion for Principles of Learning and Teaching: Grades K-6 (5622) and the ETS 5622 test page, checked November 2026",
    source: { name: "ETS Praxis: PLT Grades K-6 (5622)", url: "https://praxis.ets.org/test/5622.html" },
  },
  cma: {
    answer:
      "The CMA (AAMA) Certification Exam is the Certifying Board of the American Association of Medical Assistants' exam for medical assistants, which earns the CMA (AAMA) credential. It has 200 multiple-choice questions on a computer, 180 scored and 20 unscored pretest items, given in four 40-minute segments (160 minutes of test time) at a PSI test center or by live remote proctoring. Under the current content outline the scored questions are Clinical Competency 106, General 38 and Administrative 36. Scores run from 200 to 800, and the minimum passing score is 405. The credential is recertified every 60 months.",
    rows: [
      { label: "Questions", value: "200 multiple choice (180 scored, 20 pretest)" },
      { label: "Time", value: "160 minutes, four 40-minute segments" },
      { label: "Pass mark", value: "Scaled score of 405 (scale 200 to 800)" },
      { label: "Content", value: "Clinical 106 (59%), General 38 (21%), Administrative 36 (20%)" },
      { label: "Where", value: "PSI test center or live remote proctoring" },
      { label: "Recertification", value: "Every 60 months, by CEUs or by exam" },
      { label: "Run by", value: "Certifying Board of the American Association of Medical Assistants (AAMA)" },
    ],
    basedOn: "The AAMA Content Outline for the CMA (AAMA) Certification Exam (Rev 1/26) and the AAMA certification FAQ, checked November 2026",
    source: { name: "AAMA: CMA (AAMA) Certification", url: "https://www.aama-ntl.org/certification" },
  },
  cen: {
    answer:
      "The Certified Emergency Nurse (CEN) exam is the Board of Certification for Emergency Nursing's (BCEN) exam for registered nurses in emergency care. It has 175 multiple-choice items, 150 scored and 25 unscored pretest items, with 180 minutes of seat time, taken by computer at a PSI test center or at home by live remote proctoring. Under the content outline in effect from July 2026 the 150 scored items cover eleven areas, led by cardiovascular (18), respiratory (17) and neurological (17) emergencies. A pass needs 99 of the 150 scored items right, a raw count with no curve. After a failed attempt you wait 90 days to retest, and the CEN is renewed every four years.",
    rows: [
      { label: "Questions", value: "175 multiple choice (150 scored, 25 pretest)" },
      { label: "Time", value: "180 minutes of seat time" },
      { label: "Pass mark", value: "99 of 150 scored items (66%)" },
      { label: "Content", value: "11 areas: cardiovascular 18, respiratory 17, neurological 17, medical 15, GI 14, mental health 13, environment and toxicology 13, professional issues 12, musculoskeletal and wound 11, GU/OB 10, HEENT 10" },
      { label: "Where", value: "PSI test center or live remote proctoring" },
      { label: "Retake", value: "Wait 90 days after a failed attempt" },
      { label: "Renewal", value: "Every four years" },
      { label: "Run by", value: "Board of Certification for Emergency Nursing (BCEN)" },
    ],
    basedOn: "The BCEN CEN Examination Content Outline effective July 2026 and the BCEN CEN exam FAQ, checked November 2026",
    source: { name: "BCEN: Certified Emergency Nurse (CEN)", url: "https://bcen.org/cen/" },
  },

  rma: {
    answer:
      "The Registered Medical Assistant (RMA) exam is the certification exam of American Medical Technologists (AMT) for medical assistants, which earns the RMA (AMT) credential. AMT's examination specifications list 210 four-option multiple-choice questions: General Medical Assisting 65 (31%), Administrative Medical Assisting 30 (14%) and Clinical Medical Assisting 115 (55%). The exam is taken on a computer in 2 hours, scheduled through Pearson VUE or by a candidate's school, and may include unscored pretest items. Scores are scaled from 0 to 100, and 70 is the minimum passing score; it is not a percentage. A candidate who fails retakes the whole exam and may test up to four times in all.",
    rows: [
      { label: "Questions", value: "210 multiple choice, four options, single best answer" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "Scaled score of 70 (scale 0 to 100, not a percentage)" },
      { label: "Content", value: "Clinical 115 (55%), General 65 (31%), Administrative 30 (14%)" },
      { label: "Where", value: "Computer based, scheduled through Pearson VUE or your school" },
      { label: "Retakes", value: "Whole exam, up to four attempts in all, with a retest fee" },
      { label: "Run by", value: "American Medical Technologists (AMT)" },
    ],
    basedOn: "AMT's RMA Certification Examination Competencies and Examination Specifications (2026) and the AMT Candidate Handbook (revised April 2026), checked November 2026",
    source: { name: "AMT: Registered Medical Assistant exam", url: "https://americanmedtech.org/medical-assistant/rma-exam" },
  },
  nhie: {
    answer:
      "The National Home Inspector Examination (NHIE) is the home inspector competency exam written by the Examination Board of Professional Home Inspectors (EBPHI) and used for licensing in 35 states and several Canadian provinces. It has 200 multiple-choice questions, 25 of them unscored pretest items, in four hours. Scores are scaled from 200 to 800 and 500 passes. It covers property and building inspection (70%), analysis of findings and reporting (20%) and professional responsibilities (10%), and is delivered by PSI in most states and Pearson VUE in a few.",
    rows: [
      { label: "Questions", value: "200 (175 scored, 25 pretest)" },
      { label: "Time", value: "4 hours" },
      { label: "Passing score", value: "500 on a 200 to 800 scale" },
      { label: "Largest domain", value: "Property and building inspection, 70%" },
      { label: "Where", value: "PSI test centers; Pearson VUE in FL, NV and TX" },
      { label: "Run by", value: "Examination Board of Professional Home Inspectors (EBPHI)" },
    ],
    basedOn: "EBPHI FAQ and NHIE content outline, checked November 2026",
    source: { name: "EBPHI: Frequently Asked Questions", url: "https://nationalhomeinspectorexam.org/frequently-asked-questions-2/" },
  },
  txadjuster: {
    answer:
      "The Texas All-Lines Adjuster exam is the licensing exam the Texas Department of Insurance requires for the all-lines adjuster license, which covers property, casualty and workers' compensation claims. Pearson VUE gives it in English or Spanish: 150 scored multiple-choice questions in 150 minutes, reported as a scaled score from 0 to 100 with 70 passing. Under the outline effective September 1, 2026, it covers general property and casualty product knowledge (40%), insurance terms and concepts (40%) and Texas statutes and rules for adjusting (20%). A TDI-approved adjuster course or a CPCU or AIC designation can replace the exam.",
    rows: [
      { label: "Questions", value: "150 scored" },
      { label: "Time", value: "150 minutes" },
      { label: "Passing score", value: "70 (scaled, 0 to 100)" },
      { label: "Largest areas", value: "P&C product knowledge and insurance terms, 40% each" },
      { label: "Languages", value: "English or Spanish" },
      { label: "Run by", value: "Texas Department of Insurance, delivered by Pearson VUE" },
    ],
    basedOn: "Pearson VUE Texas candidate handbook and content outline effective September 1, 2026, checked November 2026",
    source: { name: "Pearson VUE: Texas Insurance", url: "https://www.pearsonvue.com/us/en/tx/insurance.html" },
  },
  ccaf: {
    answer:
      "Claude Certified Architect: Foundations is Anthropic's technical certification for solution architects who design and build agent systems with Claude. Anthropic says it covers Claude Code, the Claude Agent SDK, the Claude API and Model Context Protocol, and that every exam is proctored and identity-verified. Study guides report 60 scenario questions in 120 minutes with 720 out of 1,000 to pass, and five weighted domains. Tigertest could not read Anthropic's own exam guide, and guides disagree on the fee and on who can sit it, so confirm those with Anthropic.",
    rows: [
      { label: "Questions", value: "60 scenario questions (reported by guides)" },
      { label: "Time", value: "120 minutes (reported by guides)" },
      { label: "Passing score", value: "720 of 1,000, scaled (reported by guides)" },
      { label: "Largest domain", value: "Agentic Architecture & Orchestration, 27% (reported by guides)" },
      { label: "Fee and access", value: "Guides disagree; confirm with Anthropic" },
      { label: "Run by", value: "Anthropic" },
    ],
    basedOn: "Anthropic's certification pages, plus study guides for the exam format, checked November 2026",
    source: { name: "Anthropic Academy: Claude Certified Architect", url: "https://anthropic.skilljar.com/claude-certified-architect-foundations-access-request" },
  },
  sfadmin: {
    answer:
      "The Salesforce Certified Platform Administrator exam, formerly Salesforce Certified Administrator, is Salesforce's core admin certification. Guides quoting the current exam guide give 60 scored multiple-choice and multiple-select questions plus up to 5 unscored ones in 105 minutes, with 68% needed to pass the English exam. Its eight sections were refreshed for 2026: Configuration and Setup 15%, Object Manager and Lightning App Builder 15%, Sales and Marketing Applications 10%, Service and Support Applications 10%, Productivity and Collaboration 10%, Data and Analytics Management 17%, Automation 15% and Agentforce 8%.",
    rows: [
      { label: "Questions", value: "60 scored, plus up to 5 unscored" },
      { label: "Time", value: "105 minutes" },
      { label: "Passing score", value: "68% (English exam)" },
      { label: "Largest section", value: "Data and Analytics Management, 17%" },
      { label: "New section", value: "Agentforce, 8%" },
      { label: "Run by", value: "Salesforce, registered through Trailhead" },
    ],
    basedOn: "Salesforce Platform Administrator exam guide as quoted by study guides, checked November 2026",
    source: { name: "Trailhead: Salesforce Certified Platform Administrator", url: "https://trailhead.salesforce.com/credentials/platformadministrator" },
  },
  frm1: {
    answer:
      "FRM Exam Part I is the first of two exams for GARP's Financial Risk Manager certification. It has 100 equally weighted multiple-choice questions in four hours, taken on computer at a test center in May, August or November. There is no penalty for wrong answers. Results are pass or fail with a percentile range against other candidates, and GARP does not publish a passing score. Under the 2026 FRM Study Guide the four topic areas are Foundations of Risk Management (20%), Quantitative Analysis (20%), Financial Markets and Products (30%) and Valuation and Risk Models (30%). Part I must be passed before Part II is graded.",
    rows: [
      { label: "Questions", value: "100 multiple choice, equally weighted" },
      { label: "Time", value: "4 hours" },
      { label: "Wrong answers", value: "No penalty" },
      { label: "Passing score", value: "Not published; pass or fail" },
      { label: "Topics", value: "Foundations 20%, Quant 20%, Markets and Products 30%, Valuation and Risk Models 30%" },
      { label: "Windows", value: "May, August and November" },
      { label: "Calculators", value: "HP 12C, HP 10B II or II+, HP 20B, TI BA II Plus" },
      { label: "Run by", value: "GARP" },
    ],
    basedOn: "GARP's 2026 FRM Study Guide and Candidate Guide and its FRM exams page, checked November 2026",
    source: { name: "GARP: FRM Program Exams", url: "https://www.garp.org/frm/program-exams" },
  },
  cfal1: {
    answer:
      "CFA Level I is the first of three exams in the CFA Program run by CFA Institute. It has 180 multiple-choice questions in two sessions of 90, each 135 minutes long, and every question has three answer choices. All questions count equally and there is no penalty for wrong answers. CFA Institute sets the minimum passing score after each exam and does not publish it; results are pass or do not pass. For exams from February 2027 the topic weights are Ethics 10 to 15%, Quantitative Methods 11 to 14%, Economics 6 to 9%, Financial Statement Analysis 11 to 14%, Corporate Finance 6 to 9%, Equities 11 to 14%, Fixed Income 11 to 14%, Derivatives and Risk Management 6 to 9%, Alternative Investments 6 to 9% and Portfolio Construction 8 to 12%.",
    rows: [
      { label: "Questions", value: "180 multiple choice, 3 choices each" },
      { label: "Time", value: "Two sessions of 135 minutes" },
      { label: "Wrong answers", value: "No penalty" },
      { label: "Passing score", value: "Set after each exam, not published" },
      { label: "Topics", value: "10, Ethics to Portfolio Construction" },
      { label: "Also required", value: "One Practical Skills Module" },
      { label: "Run by", value: "CFA Institute" },
    ],
    basedOn: "the CFA Institute Level I exam page and its 2026 and 2027 topic weights, checked November 2026",
    source: { name: "CFA Institute: Level I exam", url: "https://www.cfainstitute.org/programs/cfa-program/candidate-resources/level-i-exam" },
  },
  cpaaud: {
    answer:
      "AUD (Auditing and Attestation) is one of the three Core sections of the Uniform CPA Examination, developed by the AICPA and delivered with NASBA and the state boards of accountancy. It lasts 4 hours and has 78 multiple-choice questions and 7 task-based simulations, each half of the score. Scores run from 0 to 99 and 75 passes; it is a scaled score, not a percent correct. Under the Blueprints effective January 1, 2026 its four content areas are Ethics, Professional Responsibilities and General Principles (15 to 25%), Assessing Risk and Developing a Planned Response (25 to 35%), Performing Further Procedures and Obtaining Evidence (30 to 40%) and Forming Conclusions and Reporting (10 to 20%).",
    rows: [
      { label: "Time", value: "4 hours" },
      { label: "Questions", value: "78 multiple choice, 7 task-based simulations" },
      { label: "Score weighting", value: "50% multiple choice, 50% simulations" },
      { label: "Passing score", value: "75 on a 0 to 99 scale" },
      { label: "Content areas", value: "Ethics and General Principles, Risk Assessment, Further Procedures and Evidence, Reporting" },
      { label: "Blueprint", value: "AICPA, effective January 1, 2026" },
      { label: "Run by", value: "AICPA, NASBA and state boards of accountancy" },
    ],
    basedOn: "the AICPA CPA Exam Blueprints effective January 1, 2026 and the 2027 summary of changes, checked November 2026",
    source: { name: "AICPA: What is tested on the CPA Exam", url: "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam" },
  },
  accafa: {
    answer:
      "Financial Accounting (FA) is one of ACCA's three Applied Knowledge exams, also sat as FFA in the Foundations in Accountancy. It is a two-hour computer-based exam, available on demand, with all questions compulsory: Section A has 35 objective test questions worth two marks each and Section B has two 15-mark multi-task questions, one on consolidation and one on preparing accounts. The pass mark is 50%. ACCA lists no syllabus change for September 2026 to August 2027, so the IFRS 18 statement formats introduced in September 2025 still apply.",
    rows: [
      { label: "Time", value: "2 hours" },
      { label: "Section A", value: "35 objective test questions, 2 marks each" },
      { label: "Section B", value: "2 multi-task questions, 15 marks each" },
      { label: "Total marks", value: "100" },
      { label: "Pass mark", value: "50%" },
      { label: "Format", value: "Computer-based, on demand" },
      { label: "Syllabus", value: "September 2026 to August 2027 (no change from 2025-26)" },
      { label: "Run by", value: "ACCA (Association of Chartered Certified Accountants)" },
    ],
    basedOn: "ACCA's FA/FFA syllabus and study guide and its 2025/26 to 2026/27 syllabus changes guidance, checked November 2026",
    source: { name: "ACCA: Financial Accounting (FA/FFA) essentials on one page", url: "https://accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f3/session-cbe-introduction/financial-accounting-fa-essentials-on-one-page.html" },
  },
  aatl2: {
    answer:
      "The AAT Level 2 Certificate in Accounting, formerly the Foundation Certificate in Accounting, is the entry-level qualification of AAT, the Association of Accounting Technicians. It has four mandatory units. Introduction to Bookkeeping, Principles of Bookkeeping Controls and Principles of Costing are each assessed by a 1 hour 30 minute computer-marked assessment, and The Business Environment by a 2 hour synoptic assessment. All assessments are computer based and booked on demand through a training provider or venue. AAT's pass mark is 70% on every assessment, and the qualification is graded Pass, Merit or Distinction.",
    rows: [
      { label: "Units", value: "4 mandatory: bookkeeping, controls, costing, business environment" },
      { label: "Grade weighting", value: "25% / 25% / 20% / 30% (synoptic)" },
      { label: "Unit assessments", value: "3, each 1 hour 30 minutes, computer marked" },
      { label: "Synoptic assessment", value: "2 hours, partly human marked" },
      { label: "Pass mark", value: "70% on every assessment" },
      { label: "Grades", value: "Pass 70%, Merit 80%, Distinction 90%" },
      { label: "Typical study time", value: "About a year (255 guided learning hours)" },
      { label: "Run by", value: "AAT, through approved training providers" },
    ],
    basedOn: "AAT's Level 2 Certificate in Accounting (Q2022) qualification specification, version 5.7, checked November 2026",
    source: { name: "AAT: Level 2 Certificate in Accounting", url: "https://www.aat.org.uk/qualifications-and-courses/accounting/level-2-certificate-accounting" },
  },
  inbde: {
    answer:
      "The Integrated National Board Dental Examination (INBDE) is the Joint Commission on National Dental Examinations' written board exam for dentists. It replaced NBDE Part I and Part II, and US dental licensing jurisdictions use it as part of licensure. It has 500 multiple-choice questions over two days at a Prometric test center: 300 standalone questions and 60 case questions on day one, 140 case questions on day two, in 105-minute sections, 12 hours 30 minutes in all with the tutorial and breaks. Questions come from the JCNDE's Domain of Dentistry, 56 clinical content areas (Diagnosis and Treatment Planning 36%, Oral Health Management 42%, Practice and Profession 22%) and 10 Foundation Knowledge areas. Results are pass or fail; scale scores run from 49 to 99 and 75 is the minimum passing score.",
    rows: [
      { label: "Questions", value: "500 multiple choice (300 standalone, 200 case-based)" },
      { label: "Time", value: "Two days, six 105-minute sections, 12 h 30 min with tutorial and breaks" },
      { label: "Pass mark", value: "Scale score of 75 (scale 49 to 99), reported pass or fail" },
      { label: "Content", value: "Diagnosis and Treatment Planning 36%, Oral Health Management 42%, Practice and Profession 22%, across 10 Foundation Knowledge areas" },
      { label: "Retakes", value: "At least 60 days apart, at most four a year; pass within five years or five attempts" },
      { label: "Where", value: "Prometric test centers; both days at the same center within 7 days" },
      { label: "Run by", value: "Joint Commission on National Dental Examinations (JCNDE)" },
    ],
    basedOn: "The JCNDE INBDE 2026 Candidate Guide (updated December 15, 2025) and the JCNDE INBDE pages, checked November 2026",
    source: { name: "JCNDE: INBDE", url: "https://jcnde.ada.org/inbde" },
  },
  nbdhe: {
    answer:
      "The National Board Dental Hygiene Examination (NBDHE) is the Joint Commission on National Dental Examinations' written board exam for dental hygienists, used by US licensing jurisdictions as part of dental hygiene licensure. It has 350 multiple-choice questions in two sessions: 200 discipline-based questions in 3 hours 30 minutes and 150 case-based questions on 12 to 15 patient cases in 4 hours, about 9 hours in all with breaks. Under the updated specifications scheduled for November 2026, the discipline-based questions are Scientific Basis 56, Clinical Dental Hygiene Services 124 and Research Principles and Community Health 20. Results are pass or fail; scale scores run from 49 to 99 and 75 is the minimum passing score.",
    rows: [
      { label: "Questions", value: "350 multiple choice (200 discipline-based, 150 case-based)" },
      { label: "Time", value: "3 h 30 min + 4 h of testing, about 9 hours with breaks" },
      { label: "Pass mark", value: "Scale score of 75 (scale 49 to 99), reported pass or fail" },
      { label: "Content", value: "Scientific Basis 56, Clinical Services 124, Research and Community Health 20, Cases 150" },
      { label: "Patient cases", value: "12 to 15 cases: geriatric, periodontal, pediatric, special needs, medically compromised" },
      { label: "Where", value: "Pearson VUE test centers in the US and Canada, year-round" },
      { label: "Run by", value: "Joint Commission on National Dental Examinations (JCNDE)" },
    ],
    basedOn: "The JCNDE NBDHE 2026 Candidate Guide (updated September 17, 2026) and the JCNDE NBDHE page, checked November 2026",
    source: { name: "JCNDE: NBDHE", url: "https://jcnde.ada.org/nbdhe" },
  },
  nptepta: {
    answer:
      "The NPTE-PTA is the National Physical Therapy Examination for Physical Therapist Assistants, developed by the Federation of State Boards of Physical Therapy (FSBPT) and used by state boards to license PTAs. It has 180 multiple-choice questions in four sections of 45, with 4 hours of testing time; 140 are scored and 40 are unscored pretest items. The content outline in effect since January 2024 weights musculoskeletal (31 to 40 scored items), neuromuscular and nervous (27 to 35) and cardiovascular and pulmonary (20 to 27) most. Scores are scaled from 200 to 800, and the passing standard in every jurisdiction is 600.",
    rows: [
      { label: "Questions", value: "180 multiple choice (140 scored, 40 pretest)" },
      { label: "Time", value: "4 hours of testing, 4 sections of 45" },
      { label: "Pass mark", value: "Scaled score of 600 (200 to 800)" },
      { label: "Biggest areas", value: "Musculoskeletal 31-40, neuromuscular 27-35, cardiopulmonary 20-27" },
      { label: "Test dates", value: "Fixed dates in January, April, July and October" },
      { label: "Where", value: "Computer-based at Prometric test centers" },
      { label: "Run by", value: "Federation of State Boards of Physical Therapy (FSBPT)" },
    ],
    basedOn: "The FSBPT NPTE-PTA Test Content Outline (effective January 2024) and the NPTE Candidate Handbook (version 2025.02), checked November 2026",
    source: { name: "FSBPT: NPTE Content", url: "https://www.fsbpt.org/Free-Resources/NPTE-Development/NPTE-Content" },
  },
  nptept: {
    answer:
      "The NPTE-PT is the National Physical Therapy Examination for Physical Therapists, developed by the Federation of State Boards of Physical Therapy (FSBPT) and used by every US jurisdiction to license physical therapists. It has 225 multiple-choice questions in five sections of 45, with 5 hours of testing time; 180 are scored and 45 are unscored pretest items. The content outline in effect since January 2024 weights musculoskeletal (44 to 54 scored items), neuromuscular and nervous (39 to 48) and cardiovascular and pulmonary (22 to 27) most, each split into examination, evaluation and diagnosis, and interventions. Scores are scaled from 200 to 800, and the passing standard in every jurisdiction is 600.",
    rows: [
      { label: "Questions", value: "225 multiple choice (180 scored, 45 pretest)" },
      { label: "Time", value: "5 hours of testing, 5 sections of 45" },
      { label: "Pass mark", value: "Scaled score of 600 (200 to 800)" },
      { label: "Biggest areas", value: "Musculoskeletal 44-54, neuromuscular 39-48, cardiopulmonary 22-27" },
      { label: "Test dates", value: "Fixed dates in January, April, July and October" },
      { label: "Where", value: "Computer-based at Prometric test centers" },
      { label: "Run by", value: "Federation of State Boards of Physical Therapy (FSBPT)" },
    ],
    basedOn: "The FSBPT NPTE-PT Test Content Outline (effective January 2024) and the NPTE Candidate Handbook (version 2025.02), checked November 2026",
    source: { name: "FSBPT: NPTE Content", url: "https://www.fsbpt.org/Free-Resources/NPTE-Development/NPTE-Content" },
  },
  fpc: {
    answer:
      "The FPC (Fundamental Payroll Certification) is PayrollOrg's entry-level payroll certification. The exam has 150 multiple-choice questions (125 scored, 25 unscored pre-test) with four choices each, taken in 3 hours at a Pearson VUE center or online through OnVUE in North America. There are no eligibility requirements. PayrollOrg sets each form's passing raw score with the Bookmark method and reports it as a scaled 300; no percentage is published. Exams from September 2026 to September 2027 test federal law in effect January 1, 2026.",
    rows: [
      { label: "Run by", value: "PayrollOrg (formerly the American Payroll Association), delivered by Pearson VUE" },
      { label: "Questions", value: "150 multiple choice: 125 scored, 25 unscored pre-test" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "Scaled score of 300; raw cut set per form by the Bookmark method" },
      { label: "Content", value: "Core concepts 29%, paycheck calculation 24%, systems 13%, compliance 12%, audits 8%, accounting 8%, administration 6%" },
      { label: "Law tested", value: "Federal law in effect January 1, 2026, for exams September 2026 to September 2027" },
      { label: "Valid for", value: "Three full calendar years; recertify with 60 RCHs or by retaking the exam" },
    ],
    basedOn: "PayrollOrg's FPC exam outline and KSAs effective September 5, 2026 and the 2026-2027 FPC Candidate Handbook, checked November 2026",
    source: { name: "PayrollOrg: FPC exam outline", url: "https://payroll.org/certification/fundamental-payroll-certification-(fpc)/fpc-exam-outline" },
  },
  titleagent: {
    answer:
      "The title insurance agent exam is the licensing test a state insurance department requires before someone can issue title insurance policies as an agent or title producer. There is no national exam: each state sets its own, usually through PSI, Pearson VUE or Prometric, with a general part on title insurance, real property, search, closing and federal rules and a part on that state's law. Alabama's has 150 questions in 180 minutes with 105 correct needed; Ohio's has 100 in 2 hours with a 70% passing score; Pennsylvania's has 60 scored items in 80 minutes.",
    rows: [
      { label: "Run by", value: "Each state's insurance department, through a test vendor" },
      { label: "Questions", value: "Varies: 150 (Alabama), 100 (Ohio), 60 (Pennsylvania)" },
      { label: "Time", value: "Varies: 180 min (AL), 2 hours (OH), 80 min (PA)" },
      { label: "Pass mark", value: "Set by each state; 70% in Alabama (105 of 150) and Ohio" },
      { label: "Content", value: "Real property, title policies and commitments, search and clearing title, escrow and closing, federal rules, plus state law" },
      { label: "Policy forms", value: "2021 ALTA commitment, owner's and loan policies" },
      { label: "Where", value: "Vendor test centers; booking and fees vary by state" },
    ],
    basedOn: "The Alabama DOI title agent outline (rev. July 2023), Ohio PSI Series 11-37 and Pennsylvania PSI Series 16-10 (effective March 2026) outlines, checked November 2026",
    source: { name: "Alabama DOI: Title Insurance Agent Examination Content Outline", url: "https://aldoi.gov/PDF/Licensing/2023TitleOutline.pdf" },
  },
  aswbbach: {
    answer:
      "The ASWB Bachelors exam is the Association of Social Work Boards licensing exam for basic generalist practice by social workers with a bachelor's degree in social work; states that license bachelor-level social workers use it for licenses such as the LBSW or LSW, and ASWB's Associate exam uses the same questions. Since August 3, 2026 it has 122 multiple-choice questions in two sections of 61, with four hours to finish; 12 are unscored pretest questions, so 110 count. Questions have three or four options. The outline has three content areas: Values and Ethics 35%, Assessment and Planning 33%, and Intervention and Practice 32%, with more recall questions than the Masters and Clinical exams. The result is pass or fail, with the number of correct answers needed set for each exam form.",
    rows: [
      { label: "Questions", value: "122 multiple choice (110 scored, 12 pretest)" },
      { label: "Time", value: "4 hours, two sections of 61" },
      { label: "Options", value: "3 or 4 per question" },
      { label: "Pass mark", value: "Pass/fail; set per exam form, generally 66 to 78 of 110 scored" },
      { label: "Content", value: "Values and Ethics 35%, Assessment and Planning 33%, Intervention and Practice 32%" },
      { label: "Eligibility", value: "Bachelor's degree in social work, with approval from your state board" },
      { label: "Since", value: "August 3, 2026 (2026 outline, 3 content areas)" },
      { label: "Where", value: "Pearson test centers, after board approval" },
      { label: "Run by", value: "Association of Social Work Boards (ASWB)" },
    ],
    basedOn: "The ASWB Examination Guidebook (August 2026), Bachelors/Associate content outline, checked November 2026",
    source: { name: "ASWB: Examination Guidebook", url: "https://www.aswb.org/wp-content/uploads/2026/05/2026-Social-Work-Licensing-Exam-Guidebook-5.4.2026.pdf" },
  },
  ncmhce: {
    answer:
      "The NCMHCE is the National Clinical Mental Health Counseling Examination from the National Board for Certified Counselors (NBCC), used by many state boards for the clinical counseling license and required for NBCC's CCMHC credential. It has 11 clinical case studies, one unscored; each case is an intake summary and two counseling sessions, each followed by four-option multiple-choice questions, 9 to 15 per case and 100 scored in all. Testing time is 225 minutes with one 15-minute break. The passing score is set by standard setting and equated across forms. From July 1, 2027 a new format applies: 10 case studies, 130 to 150 questions, 3 hours 45 minutes and scaled scores of 100 to 500 with 360 to pass.",
    rows: [
      { label: "Format", value: "11 case studies (1 unscored), 9 to 15 questions each" },
      { label: "Scored questions", value: "100, four options, one correct answer" },
      { label: "Time", value: "225 minutes of testing, one 15-minute break" },
      { label: "Pass mark", value: "Set by standard setting; varies slightly by form" },
      { label: "Content", value: "Counseling skills 30%, intake and diagnosis 25%, ethics 15%, treatment planning 15%, core attributes 15%" },
      { label: "From July 1, 2027", value: "10 cases, 130-150 questions, 3 h 45 min, scaled 100-500, 360 to pass" },
      { label: "Where", value: "Pearson VUE test center or online (OnVUE)" },
      { label: "Run by", value: "National Board for Certified Counselors (NBCC)" },
    ],
    basedOn: "The NBCC NCMHCE Content Outline (revised October 2025), the NCMHCE Candidate Handbook (revised November 2025) and the NCMHCE Examination Specifications effective July 1, 2027, checked November 2026",
    source: { name: "NBCC: NCMHCE Content Outline", url: "https://www.nbcc.org/assets/exam/ncmhce_content_outline.pdf" },
  },
  aswbclin: {
    answer:
      "The ASWB Clinical exam is the Association of Social Work Boards licensing exam that most US states and several Canadian provinces use for the clinical social work license, often called the LCSW, usually after a master's degree in social work and about two years of supervised clinical experience. Since August 3, 2026 it has 122 multiple-choice questions in two sections of 61, with four hours to finish; 12 are unscored pretest questions, so 110 count. Questions have three or four options. The Clinical outline has three content areas: Values and Ethics 36%, Assessment and Planning 32%, and Intervention and Practice 32%. The result is pass or fail, with the number of correct answers needed set for each exam form.",
    rows: [
      { label: "Questions", value: "122 multiple choice (110 scored, 12 pretest)" },
      { label: "Time", value: "4 hours, two sections of 61" },
      { label: "Options", value: "3 or 4 per question" },
      { label: "Pass mark", value: "Pass/fail; number correct needed varies slightly by exam form" },
      { label: "Content", value: "Values and Ethics 36%, Assessment and Planning 32%, Intervention and Practice 32%" },
      { label: "Since", value: "August 3, 2026 (2026 outline, 3 content areas)" },
      { label: "Where", value: "Pearson test centers, after board approval" },
      { label: "Run by", value: "Association of Social Work Boards (ASWB)" },
    ],
    basedOn: "The ASWB Examination Guidebook (August 2026), Clinical content outline, checked November 2026",
    source: { name: "ASWB: Examination Guidebook", url: "https://www.aswb.org/wp-content/uploads/2026/05/2026-Social-Work-Licensing-Exam-Guidebook-5.4.2026.pdf" },
  },
  eppp: {
    answer:
      "The EPPP (Examination for Professional Practice in Psychology) is the licensing exam that US states and Canadian provinces use for psychologists, developed by the Association of State and Provincial Psychology Boards (ASPPB). Part 1, the knowledge exam, has 225 multiple-choice questions, 175 scored and 50 unscored pretest items, with 4 hours and 15 minutes to answer them at a Pearson VUE test center. It covers eight content areas: biological bases of behavior (10%), cognitive-affective bases (13%), social and cultural bases (11%), growth and lifespan development (12%), assessment and diagnosis (16%), treatment, intervention, prevention and supervision (15%), research methods and statistics (7%), and ethical, legal and professional issues (16%). Scores are scaled from 200 to 800, and ASPPB recommends 500 for independent practice; each board sets its own standard. ASPPB plans an integrated EPPP from the fourth quarter of 2027, with Part 1 retakes allowed until March 31, 2028.",
    rows: [
      { label: "Questions", value: "225 multiple choice (175 scored, 50 pretest)" },
      { label: "Time", value: "4 hours 15 minutes" },
      { label: "Pass mark", value: "Scaled score; ASPPB recommends 500 (of 200 to 800) for independent practice" },
      { label: "Content", value: "8 areas; assessment and diagnosis and ethics are 16% each" },
      { label: "Retakes", value: "No more than 4 times in 12 months; boards set their own rules" },
      { label: "Changing", value: "Integrated EPPP from Q4 2027; Part 1 retakes until March 31, 2028" },
      { label: "Where", value: "Pearson VUE test centers, after board approval" },
      { label: "Run by", value: "Association of State and Provincial Psychology Boards (ASPPB)" },
    ],
    basedOn: "The EPPP Candidate Handbook (November 2026), Part 1 test specifications, checked November 2026",
    source: { name: "ASPPB: EPPP Candidate Handbook", url: "https://asppb.net/wp-content/uploads/The-EPPP-Candidate-Handbook_FINAL-November-2026-1.pdf" },
  },
  phr: {
    answer:
      "The PHR (Professional in Human Resources) is HRCI's certification for HR professionals who implement programs and run day-to-day HR operations under US law. The exam has 115 multiple-choice and other objective questions, 90 scored and 25 unscored pretest items, in 2 hours plus 30 minutes of administration time, taken at a Pearson VUE center or online through OnVUE. Scores are scaled and 500 passes. It covers seven functional areas: business management (14%), workforce planning and talent acquisition (14%), learning and development (10%), total rewards (15%), employee engagement (17%), employee and labor relations (20%) and HR information management (10%).",
    rows: [
      { label: "Questions", value: "115 (90 scored, 25 pretest)" },
      { label: "Time", value: "2 hours, plus 30 minutes administration" },
      { label: "Passing score", value: "500 on a scaled score" },
      { label: "Largest area", value: "Employee and labor relations, 20%" },
      { label: "Where", value: "Pearson VUE center or online (OnVUE)" },
      { label: "Run by", value: "HRCI" },
    ],
    basedOn: "HRCI PHR certification page, Exam Content Outline (2024) and Certification Policies and Procedures Handbook (October 2026), checked November 2026",
    source: { name: "HRCI: PHR certification", url: "https://www.hrci.org/our-programs/our-certifications/phr" },
  },
  shrmcp: {
    answer:
      "The SHRM-CP (SHRM Certified Professional) is SHRM's certification for HR professionals who work at the operational level: implementing policies, supporting day-to-day HR functions and serving as an HR point of contact. The exam has 134 multiple-choice questions, 80 knowledge items and 54 situational judgment items, of which 24 are unscored field-test items, in two sections of up to 110 minutes each, at a Prometric test center. About half the items cover the behavioral competency clusters (Leadership 19%, Business 17.5%, Interpersonal 13.5%) and half the HR knowledge domains (People 19%, Organization 18%, Workplace 13%), as set out in the SHRM BASK. Scores are scaled from 120 to 200, and every candidate who passes receives 200.",
    rows: [
      { label: "Questions", value: "134 (80 knowledge, 54 situational judgment, 24 unscored)" },
      { label: "Time", value: "Two sections of up to 110 minutes each" },
      { label: "Scoring", value: "Scaled 120 to 200; a pass is reported as 200" },
      { label: "Item types", value: "Situational judgment 40%, foundational knowledge 10%, HR knowledge 50%" },
      { label: "Where", value: "Prometric test centers" },
      { label: "Run by", value: "SHRM" },
    ],
    basedOn: "SHRM-CP certification page, 2026 SHRM Certification Handbook and 2026 SHRM BASK, checked November 2026",
    source: { name: "SHRM: SHRM Certified Professional", url: "https://www.shrm.org/credentials/certification/shrm-cp" },
  },
  aphr: {
    answer:
      "The aPHR (Associate Professional in Human Resources) is HRCI's knowledge-based certification for people early in an HR career, managers whose main job is outside HR, and people moving into HR; no HR experience is required. The exam has 65 scored questions plus 25 unscored pretest questions, with 1 hour and 45 minutes of testing time plus 30 minutes for administration, at a Pearson VUE testing center or online through OnVUE. HRCI's exam content outline weights five functional areas: Talent Acquisition 19%, Learning & Development 15%, Compensation & Benefits 17%, Employee Relations 24% and Compliance & Risk Management 25%. Scores are scaled, and a scaled score of at least 500 is needed to pass.",
    rows: [
      { label: "Questions", value: "90 (65 scored, 25 unscored pretest)" },
      { label: "Time", value: "1 hour 45 minutes, plus 30 minutes administration" },
      { label: "Scoring", value: "Scaled score; 500 needed to pass" },
      { label: "Eligibility", value: "No HR experience required" },
      { label: "Where", value: "Pearson VUE test center or OnVUE online" },
      { label: "Run by", value: "HRCI" },
    ],
    basedOn: "HRCI aPHR certification page, aPHR Exam Content Outline and Certification Policies and Procedures Handbook (October 2026), checked November 2026",
    source: { name: "HRCI: aPHR certification", url: "https://www.hrci.org/our-programs/our-certifications/aphr" },
  },
  cisa: {
    answer:
      "The CISA (Certified Information Systems Auditor) exam is ISACA's certification exam for IT audit, control and assurance professionals. ISACA's content outline gives 150 questions across five job practice domains, in effect since 1 August 2024: Information System Auditing Process 18%, Governance and Management of IT 18%, Information Systems Acquisition, Development and Implementation 12%, Information Systems Operations and Business Resilience 26%, and Protection of Information Assets 26%. Guides quoting ISACA's candidate guide give 4 hours and a scaled score of 200 to 800, with 450 needed to pass. It is taken on a computer at a PSI test center or with a remote proctor.",
    rows: [
      { label: "Questions", value: "150 multiple choice" },
      { label: "Time", value: "4 hours (guides quoting ISACA)" },
      { label: "Passing score", value: "450 on a 200 to 800 scale" },
      { label: "Largest domains", value: "Operations and resilience, protection of assets, 26% each" },
      { label: "Outline in effect", value: "Since 1 August 2024" },
      { label: "Certification", value: "Also needs 5 years of IS audit, control or security work" },
      { label: "Run by", value: "ISACA, delivered by PSI" },
    ],
    basedOn: "ISACA CISA exam content outline and certification requirements, checked November 2026",
    source: { name: "ISACA: CISA Exam Content Outline", url: "https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline" },
  },
  fortigate: {
    answer:
      "The Fortinet NSE 4 - FortiOS 7.6 Administrator exam is Fortinet's certification exam for people who configure and run FortiGate firewalls on FortiOS 7.6. It replaced the FCP - FortiGate 7.6 Administrator exam (FCP_FGT_AD-7.6), the core exam toward the Fortinet Certified Professional in Network Security. Fortinet's exam page gives 50 to 55 questions in 100 minutes, pass or fail, in English or Japanese, taken through Pearson VUE. Its topics are deployment and system configuration (20 to 25%), firewall policies and authentication (20 to 25%), content inspection (25 to 30%), routing including SD-WAN (10 to 15%) and IPsec VPNs (10 to 15%).",
    rows: [
      { label: "Questions", value: "50 to 55" },
      { label: "Time", value: "100 minutes" },
      { label: "Passing score", value: "Pass or fail, cut score not published" },
      { label: "Languages", value: "English and Japanese" },
      { label: "Product version", value: "FortiOS 7.6.0" },
      { label: "Largest area", value: "Content inspection, 25 to 30%" },
      { label: "Delivered by", value: "Pearson VUE" },
    ],
    basedOn: "Fortinet Training Institute FortiOS Administrator Exam page and the FCP - FortiGate 7.6 Administrator exam description (June 2025), checked November 2026",
    source: { name: "Fortinet Training Institute: FortiOS Administrator Exam", url: "https://training.fortinet.com/local/staticpage/view.php?page=fortios_administrator_exam" },
  },
  cfp: {
    answer:
      "The CFP Certification Examination is the exam CFP Board requires, with education, experience and ethics requirements, to become a CERTIFIED FINANCIAL PLANNER professional. It has 170 multiple-choice questions in two 3-hour sections, including stand-alone questions, short scenarios and longer case studies, and is given three times a year in 8-day windows at Prometric test centers. It is pass or fail on the total score, with no published percentage pass mark; the July 2026 pass rate was 66%. Questions follow CFP Board's eight Principal Knowledge Domains from its 2021 practice analysis, led by retirement savings and income planning (18%) and investment planning (17%).",
    rows: [
      { label: "Questions", value: "170 multiple choice" },
      { label: "Time", value: "Two 3-hour sections, 40-minute break" },
      { label: "Passing score", value: "Pass/fail on total score (no published percentage)" },
      { label: "Format", value: "Stand-alone items, short scenarios, case studies" },
      { label: "Largest domain", value: "Retirement Savings and Income Planning, 18%" },
      { label: "Pass rate", value: "66% (July 2026)" },
    ],
    basedOn: "CFP Board exam pages (format, topics, scoring, exam statistics), checked November 2026",
    source: { name: "CFP Board: What you'll be tested on", url: "https://www.cfp.net/get-certified/certification-process/exam-requirement/about-the-cfp-exam/what-youll-be-tested-on" },
  },
  cssyb: {
    answer:
      "The ASQ Certified Six Sigma Yellow Belt (CSSYB) exam is ASQ's entry-level Six Sigma certification for people new to process improvement who support projects led by Green or Black Belts. The computer-based exam has 90 multiple-choice questions, 80 of them scored, with 2 hours 18 minutes of exam time (a paper version has 80 questions in 2 hours); it is open book and in English only. Its 2022 Body of Knowledge sets the scored questions per section: Six Sigma Fundamentals 20, Define 14, Measure 15, Analyze 17, and Improve and Control 14. ASQ reports a pass as a scaled score of 550, asks for no education or work experience, and does not require recertification.",
    rows: [
      { label: "Questions", value: "90 (80 scored, 10 unscored)" },
      { label: "Time", value: "2 hours 18 minutes (2.5-hour appointment)" },
      { label: "Passing score", value: "550 (scaled)" },
      { label: "Format", value: "Open book, multiple choice, on-screen calculator" },
      { label: "Largest section", value: "Six Sigma Fundamentals, 20 questions" },
      { label: "Requirements", value: "None; lifetime certification" },
    ],
    basedOn: "ASQ CSSYB certification page, 2022 Body of Knowledge and Certification Candidate Handbook, checked November 2026",
    source: { name: "ASQ: Six Sigma Yellow Belt Certification", url: "https://www.asq.org/cert/six-sigma-yellow-belt" },
  },
  cssgb: {
    answer:
      "The ASQ Certified Six Sigma Green Belt (CSSGB) exam is ASQ's certification for people who work on process improvement projects, usually supporting a Black Belt. The computer-based exam has 110 multiple-choice questions, 100 of them scored, with 4 hours 18 minutes of exam time; it is open book and in English. Its 2022 Body of Knowledge sets the scored questions per section: Overview 11, Define 20, Measure 20, Analyze 18, Improve 16 and Control 15. ASQ reports a pass as a scaled score of 550, needs three years of relevant work experience and does not require recertification.",
    rows: [
      { label: "Questions", value: "110 (100 scored, 10 unscored)" },
      { label: "Time", value: "4 hours 18 minutes (4.5-hour appointment)" },
      { label: "Passing score", value: "550 (scaled)" },
      { label: "Format", value: "Open book, multiple choice, on-screen calculator" },
      { label: "Largest sections", value: "Define and Measure, 20 questions each" },
      { label: "Run by", value: "ASQ, delivered by Prometric" },
    ],
    basedOn: "ASQ CSSGB certification page and 2022 Body of Knowledge, checked November 2026",
    source: { name: "ASQ: Six Sigma Green Belt Certification", url: "https://www.asq.org/cert/six-sigma-green-belt" },
  },
  ccs: {
    answer:
      "The CCS is AHIMA's Certified Coding Specialist exam, the mastery-level credential for coders in hospitals and other facilities who code inpatient, outpatient and emergency department records. It has 107 questions, 97 scored and 10 unscored pretest items, in 4 hours at a Pearson VUE test center, and you can flag questions and move between them before you submit. The passing score is a scaled 300. Its five domains are Coding Knowledge and Skills (39 to 41 percent), Coding Documentation, Provider Queries, Regulatory Compliance and Information Technologies, with medical scenarios split across inpatient, outpatient and ED cases. You must bring the 2026 ICD-10-CM, ICD-10-PCS and AMA CPT Professional code books.",
    rows: [
      { label: "Questions", value: "107 (97 scored, 10 pretest)" },
      { label: "Time", value: "4 hours, flagging allowed" },
      { label: "Pass mark", value: "Scaled score of 300" },
      { label: "Code books", value: "ICD-10-CM, ICD-10-PCS and CPT Professional (2026, required)" },
      { label: "Biggest domain", value: "Coding Knowledge and Skills, 39-41%" },
      { label: "Eligibility", value: "Recommended: coding experience or a CCA, RHIT or RHIA" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Run by", value: "AHIMA" },
    ],
    basedOn: "AHIMA's CCS certification page, the CCS Exam Content Outline (effective May 1, 2024) and the 2026 required code book list, checked November 2026",
    source: { name: "AHIMA: Certified Coding Specialist (CCS)", url: "https://ahima.org/certification/ccs/" },
  },  rhia: {
    answer:
      "The RHIA is AHIMA's Registered Health Information Administrator exam, the credential for health information management leaders who run data governance, privacy and release of information, revenue cycle work and HIM departments. It has 150 questions, 130 scored and 20 unscored pretest items, in 3 hours 30 minutes at a Pearson VUE test center, and you can flag questions and move between them. The passing score is a scaled 300. Its five domains are Data and Information Governance (17 to 20 percent), Compliance with Access, Use, and Disclosure (15 to 18 percent), Data Analytics and Informatics (23 to 26 percent), Revenue Cycle Management (20 to 23 percent) and Management and Leadership (23 to 26 percent). Candidates must graduate from a CAHIIM-accredited HIM bachelor's, master's or post-baccalaureate certificate program.",
    rows: [
      { label: "Questions", value: "150 (130 scored, 20 pretest)" },
      { label: "Time", value: "3 hours 30 minutes, flagging allowed" },
      { label: "Pass mark", value: "Scaled score of 300" },
      { label: "Biggest domains", value: "Data Analytics and Informatics, and Management and Leadership, 23-26% each" },
      { label: "Eligibility", value: "CAHIIM-accredited HIM bachelor's, master's or post-baccalaureate certificate" },
      { label: "Retakes", value: "New application and a 30-day wait" },
      { label: "Where", value: "Pearson VUE test centers" },
      { label: "Run by", value: "AHIMA" },
    ],
    basedOn: "AHIMA's RHIA certification page and the RHIA Exam Content Outline (effective October 1, 2023), checked November 2026",
    source: { name: "AHIMA: Registered Health Information Administrator (RHIA)", url: "https://www.ahima.org/certification/rhia/" },
  },

  rdexam: {
    answer:
      "The Registration Examination for Dietitians (the RD exam) is the Commission on Dietetic Registration's credentialing exam for the Registered Dietitian (RD) or Registered Dietitian Nutritionist (RDN) credential. It is computer adaptive and taken year-round at Pearson VUE test centers: each candidate answers between 125 and 145 four-option questions (100 to 120 scored plus 25 unscored pretest) in 3 hours, with no going back to earlier questions. Scores are scaled from 1 to 50, and 25 is the minimum passing score. Under the test specifications in force from January 1, 2027 the domains are Fundamentals of Dietetics Practice 23%, Community and Public Health Nutrition 22%, Human Nutrition and Medical Nutrition Therapy 40% and Food Science and Food Systems 15%; exams through December 31, 2026 follow the 2022 to 2026 outline.",
    rows: [
      { label: "Questions", value: "125 to 145, computer adaptive (25 unscored pretest)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "Scaled score of 25 (scale 1 to 50)" },
      { label: "Content from 2027", value: "Practice 23%, Community 22%, Nutrition and MNT 40%, Food 15%" },
      { label: "Through 2026", value: "Principles 21%, Nutrition Care 45%, Management 21%, Foodservice 13%" },
      { label: "Where", value: "Pearson VUE test centers, year-round" },
      { label: "Run by", value: "Commission on Dietetic Registration (CDR)" },
    ],
    basedOn: "The CDR Registered Dietitian Examination Test Specifications (2022 to 2026 and 2027 to 2031) and the CDR RD and DTR Exam FAQ (2025), checked November 2026",
    source: { name: "CDR: Registration Examination for Dietitians", url: "https://www.cdrnet.org/rdexamoverview" },
  },
  ccrn: {
    answer:
      "CCRN (Adult) is the acute and critical care nursing certification of AACN Certification Corporation, for RNs and APRNs who care for acutely or critically ill adults. The exam has 150 multiple-choice questions in 3 hours; 125 are scored and 25 are unscored pretest items. It is taken by computer at a PSI testing center or by live remote proctoring. The passing point is a raw number of correct answers set by a modified Angoff study, not a percentage. Under the Adult test plan for exams taken on and after November 12, 2025, 80% is Clinical Judgment (Cardiovascular 13%, Respiratory 12%, Endocrine, Hematology/Immunology, GI, Renal/GU and Integumentary 21%, Musculoskeletal, Neurological and Behavioral/Psychosocial 18%, Multisystem 16%) and 20% is Professional Caring and Ethical Practice. Certification lasts 3 years.",
    rows: [
      { label: "Questions", value: "150 multiple choice (125 scored, 25 unscored)" },
      { label: "Time", value: "3 hours" },
      { label: "Pass mark", value: "A raw cut score set by modified Angoff, not a percentage" },
      { label: "Content", value: "Clinical Judgment 80% (CV 13, respiratory 12, endocrine/heme/GI/renal/skin 21, neuro/MSK/behavioral 18, multisystem 16), Professional Caring and Ethical Practice 20%" },
      { label: "Eligibility", value: "U.S. RN or APRN license; 1,750 direct care hours in 2 years or 2,000 in 5 years" },
      { label: "Where", value: "PSI testing centers or live remote proctoring" },
      { label: "Retakes", value: "Up to 4 attempts in a rolling 12 months" },
      { label: "Run by", value: "AACN Certification Corporation" },
    ],
    basedOn: "The AACN CCRN Exam Handbook (Direct Care pathway, July 2026) with the Adult test plan for exams on and after November 12, 2025, and the AACN Certification Exam Policy Handbook (September 2026), checked November 2026",
    source: { name: "AACN: CCRN (Adult) certification", url: "https://www.aacn.org/certification/get-certified/ccrn-adult" },
  },
  praxis5001: {
    answer:
      "Praxis Elementary Education: Multiple Subjects (test code 5001) is an ETS content knowledge test that many states require for a generalist elementary teaching license. It has 245 questions in 4 hours 35 minutes, split into four separately timed subtests: Reading and Language Arts (5002) 80 questions in 90 minutes, Mathematics (5003) 50 in 65 minutes, Social Studies (5004) 60 in 60 minutes and Science (5005) 55 in 60 minutes. Questions are selected response and numeric entry, with an on-screen scientific calculator for math and science. ETS does not set a passing score: each state sets a qualifying score for each subtest. ETS plans to replace 5001 with the Elementary Education Fundamentals tests, with 5001 targeted to retire in August 2028.",
    rows: [
      { label: "Run by", value: "ETS (Praxis program)" },
      { label: "Questions", value: "245 in four subtests: 5002 RLA 80, 5003 Math 50, 5004 Social Studies 60, 5005 Science 55" },
      { label: "Time", value: "4 hours 35 minutes (90, 65, 60 and 60 minutes, each subtest timed separately)" },
      { label: "Content", value: "RLA: Reading 47%, Writing, Speaking and Listening 53%. Math: Numbers 40%, Algebraic Thinking 30%, Geometry and Data 30%. Social Studies: US history and government 45%, geography 30%, world history and economics 25%. Science: Earth, Life, Physical a third each" },
      { label: "Pass mark", value: "Set by each state, for each subtest" },
      { label: "Delivery", value: "Computer delivered, at a test center or at home online; all four subtests in one session or separately" },
      { label: "Calculator", value: "On-screen scientific calculator on Math and Science" },
      { label: "Status", value: "Targeted to retire August 2028, replaced by Elementary Education Fundamentals (states set the switch date)" },
      { label: "Not modelled here", value: "Multiple-selection, grid and numeric-entry formats (written as single-answer questions)" },
    ],
    basedOn: "The ETS Praxis Study Companion for Elementary Education: Multiple Subjects (5001), the ETS 5001 test page and the ETS Praxis Steps FAQ, checked November 2026",
    source: { name: "ETS Praxis: Elementary Education Multiple Subjects (5001)", url: "https://praxis.ets.org/test/5001.html" },
  },
  fladjuster: {
    answer:
      "The Florida 6-20 exam is the Florida All-Lines Adjuster exam, the licensing exam the Florida Department of Financial Services requires for the all-lines adjuster license, which covers every line of insurance except life and annuities. Pearson VUE gives it in English: 100 scored questions plus 10 unscored pretest questions in 2 hours, with 70 percent correct to pass. Under the content outline effective January 1, 2026, it covers casualty and liability insurance (28%), fire and allied lines, marine and dwelling (28%), motor vehicle physical damage and mechanical breakdown (15%), insurance concepts and adjusting practices (14%), Florida statutes and rules (11%), health (2%) and residual markets (2%). The same exam serves the nonresident 7-20 and 70-20 licenses.",
    rows: [
      { label: "Questions", value: "100 scored plus 10 pretest" },
      { label: "Time", value: "2 hours" },
      { label: "Passing score", value: "70% correct" },
      { label: "Largest areas", value: "Casualty/liability and fire/allied lines, 28% each" },
      { label: "Languages", value: "English" },
      { label: "Run by", value: "Florida Department of Financial Services, delivered by Pearson VUE" },
    ],
    basedOn: "Florida content outlines effective January 1, 2026 and the Pearson VUE Florida candidate handbook, checked November 2026",
    source: { name: "Pearson VUE: Florida Insurance", url: "https://www.pearsonvue.com/us/en/fl/insurance.html" },
  },
  aafcs: {
    answer:
      "The AAFCS Hospitality, Nutrition, and Food Science (HNFS) exam is the American Association of Family and Consumer Sciences competency exam behind the CFCS-HNFS professional credential, which also needs a bachelor's degree, and Texas uses it as test 201 for family and consumer sciences teacher certification. Every item is a four-option multiple-choice question with one correct answer, and some are unscored research items. The Texas administration lists 100 selected-response questions in 3 hours. AAFCS reports a scaled score and the passing score is 240 on a scale up to 300. It covers Foundations of the FCS Profession (15%), Careers (10%), Nutrition, Wellness, and Food Science (40%), and Hospitality, Lodging and Food Service (35%). It is a professional exam, separate from the AAFCS Pre-PAC assessments for CTE students.",
    rows: [
      { label: "Questions", value: "100 selected-response (Texas test 201); some unscored" },
      { label: "Time", value: "3 hours" },
      { label: "Passing score", value: "Scaled 240 out of 300" },
      { label: "Largest area", value: "Nutrition, Wellness, and Food Science, 40%" },
      { label: "Format", value: "Multiple choice, four options" },
      { label: "Run by", value: "AAFCS; Texas candidates book through Pearson" },
    ],
    basedOn: "AAFCS HNFS exam specifications and the Pearson Texas test 201 page, checked November 2026",
    source: { name: "AAFCS: Testing - HNFS", url: "https://www.aafcs.org/credentialing/cert-testing/testing-hnfs" },
  },
  mblex: {
    answer:
      "The MBLEx (Massage & Bodywork Licensing Examination) is the Federation of State Massage Therapy Boards' entry-level licensing exam for massage therapists; state boards and agencies decide which licensing exam they require. It is 100 multiple-choice questions in 110 minutes at a Pearson VUE center, a fixed-length computer-adaptive test answered in order, and results are reported only as pass or fail on a criterion-referenced standard. Passing it is not a license: the state board or agency issues the license, and state requirements vary.",
    rows: [
      { label: "Questions", value: "100 multiple choice" },
      { label: "Time", value: "110 minutes (2-hour appointment)" },
      { label: "Format", value: "Fixed-length computer-adaptive test, answered in order" },
      { label: "Result", value: "Pass or fail; no percent published" },
      { label: "Largest area", value: "Client Assessment, Reassessment & Treatment Planning, 17%" },
      { label: "Languages", value: "English and Spanish" },
    ],
    basedOn: "FSMTB MBLEx Content Outline and the MBLEx Candidate Handbook effective August 2026, checked November 2026",
    source: { name: "FSMTB: MBLEx", url: "https://www.fsmtb.org/mblex/" },
  },
  aseg1: {
    answer:
      "The ASE G1 Auto Maintenance and Light Repair test is the National Institute for Automotive Service Excellence certification for entry-level and maintenance technicians. It has 55 scored multiple-choice questions plus 10 unscored research questions in 90 minutes, across seven content areas from the study guide's task list: engine systems, automatic transmission/transaxle, manual drive train and axles, suspension and steering, brakes, electrical, and heating, ventilation and air conditioning. ASE does not publish a passing score. Certification also needs one year of documented work experience (up to half from vocational training) and lasts five years, with a shorter G1R recertification test of 28 questions in 45 minutes. The first G1 test can be taken at a test center or remotely through Prometric ProProctor, and each question can be shown side by side in Spanish.",
    rows: [
      { label: "Questions", value: "55 scored, plus 10 unscored" },
      { label: "Time", value: "90 minutes" },
      { label: "Content areas", value: "Engine, transmissions, drive train, suspension and steering, brakes, electrical, HVAC" },
      { label: "Passing score", value: "Not published by ASE" },
      { label: "Experience", value: "1 year (up to half from training)" },
      { label: "Where", value: "Test center or remote proctoring" },
      { label: "Valid for", value: "5 years, then the G1R recertification test" },
    ],
    basedOn: "The Official ASE Study Guide for the G1 test (2026), the ASE G1 test page and ASE Certification: Need to Know (January 2026), checked November 2026",
    source: { name: "ASE: G1 Auto Maintenance and Light Repair", url: "https://ase.com/tests/g1/" },
  },
  ase: {
    answer:
      "The ASE A1 to A8 tests are the eight Automobile and Light Truck certification tests from the National Institute for Automotive Service Excellence: A1 Engine Repair, A2 Automatic Transmission/Transaxle, A3 Manual Drive Train and Axles, A4 Suspension and Steering, A5 Brakes, A6 Electrical/Electronic Systems, A7 Heating and Air Conditioning and A8 Engine Performance. Each is a separate multiple-choice test: A1, A2 and A5 have 45 scored questions in 75 minutes, A3 and A4 40 in 60 minutes, A6 50 in 90 minutes, and A7 and A8 50 in 75 minutes, and every certification test adds 10 unscored research questions. ASE does not publish a passing score. Certification also needs two years of documented work experience (up to half from vocational training), lasts five years, and passing all eight earns Master Automobile Technician status. A first-time certification test is taken at a test center, while recertification tests can also be taken remotely, and the A-series tests can show each question side by side in Spanish.",
    rows: [
      { label: "Tests", value: "Eight separate tests, A1 to A8" },
      { label: "Questions", value: "40 to 50 scored per test, plus 10 unscored" },
      { label: "Time", value: "60 to 90 minutes per test" },
      { label: "Passing score", value: "Not published by ASE" },
      { label: "Experience", value: "2 years (up to half from training)" },
      { label: "Valid for", value: "5 years, then a shorter recertification test" },
    ],
    basedOn: "The Official ASE Study Guide, Automobile Tests (2026 edition), the ASE A1-A9 test page and ASE Certification: Need to Know (January 2026), checked November 2026",
    source: { name: "ASE: A Series (A1-A9) tests", url: "https://ase.com/tests/a1-a9/" },
  },
  llqp: {
    answer:
      "The Life Licence Qualification Program (LLQP) is the harmonized exam that Canada's provincial and territorial insurance regulators require before licensing a life insurance agent; CISRO oversees the curriculum. It is written as four separate modules: Life Insurance, Accident and Sickness Insurance, and Segregated Funds and Annuities, each with 35 multiple-choice questions scored out of 30, and Ethics and Professional Practice, with 25 questions scored out of 20 (Common Law, or Civil Code in Quebec). Each module includes five unscored pilot questions, allows 75 minutes, and must be passed with 60% on its own.",
    rows: [
      { label: "Modules", value: "Life; Accident and Sickness; Segregated Funds and Annuities; Ethics" },
      { label: "Questions", value: "35 per module (30 scored); Ethics 25 (20 scored)" },
      { label: "Time", value: "75 minutes per module" },
      { label: "Pass mark", value: "60% on each module" },
      { label: "Format", value: "Multiple choice, four options" },
      { label: "Run by", value: "Provincial and territorial insurance regulators (AMF in Quebec)" },
    ],
    basedOn: "Insurance Council of British Columbia LLQP exam page and Service NL LLQP memo, checked November 2026",
    source: { name: "Insurance Council of BC: Taking the LLQP exam", url: "https://www.insurancecouncilofbc.com/llqp/exam-information-and-registration/about-the-exam/in-person-exams/" },
  },
  faaama: {
    answer: "The FAA Aviation Maintenance Technician Airframe knowledge test (AMA) has 100 questions, a two-hour time limit and a passing score of 70%. It covers airframe structures, inspection, flight controls and aircraft systems. The FAA lists General and Powerplant as separate knowledge tests.",
    rows: [
      { label: "Exam body", value: "Federal Aviation Administration" },
      { label: "FAA test code", value: "AMA" },
      { label: "Official format", value: "100 questions in two hours" },
      { label: "Passing score", value: "70%" },
      { label: "Tigertest format", value: "Four 50-question tests with four options per question" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "FAA Airman Knowledge Testing Matrix and Aviation Mechanic Airman Certification Standards companion guide, checked November 2026",
    source: { name: "FAA Airman Knowledge Testing Matrix", url: "https://www.faa.gov/training_testing/testing/testing_matrix" },
  },
  ukr01: {
    answer: "CII R01 is the Financial Services, Regulation and Ethics unit in the Diploma in Regulated Financial Planning. The exam has 87 single-answer questions and 13 multiple-response questions, with two hours to complete them. The CII lists a standard pass mark of 65%.",
    rows: [
      { label: "Awarding body", value: "Chartered Insurance Institute (CII)" },
      { label: "Exam length", value: "100 questions in two hours" },
      { label: "Standard pass mark", value: "65%" },
      { label: "Syllabus", value: "1 September 2026 to 31 August 2027" },
      { label: "Practice format", value: "Four 50-question single-answer tests" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "CII R01 examination syllabus 2026/27 and unit assessment information, checked November 2026",
    source: { name: "Chartered Insurance Institute, R01", url: "https://www.cii.co.uk/learning/qualifications/unit-financial-services-regulation-ethics-r01/" },
  },
  ukif1: {
    answer: "Insurance, Legal and Regulatory (IF1) is a Chartered Insurance Institute unit covering the principles of insurance and the legal and regulatory framework for insurance business. The real exam has 100 multiple-choice questions in two hours. The CII lists a standard pass mark of 70%.",
    rows: [
      { label: "Awarding body", value: "Chartered Insurance Institute" },
      { label: "Exam length", value: "100 multiple-choice questions in two hours" },
      { label: "Standard pass mark", value: "70%" },
      { label: "Syllabus", value: "1 January to 31 December 2026" },
      { label: "Practice format", value: "Four 50-question tests" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "CII IF1 examination syllabus for 2026 and unit assessment information, checked November 2026",
    source: { name: "Chartered Insurance Institute, IF1", url: "https://www.cii.co.uk/learning/qualifications/certificate-in-insurance-qualification/unit-insurance-legal-and-regulatory-if1/" },
  },
  hklesfi7: {
    answer: "Paper 7, Financial Markets, is part of the HKSI Licensing Examination for Securities and Futures Intermediaries. It is a computer-based exam with 60 multiple-choice questions in 90 minutes. The pass mark is 70%.",
    rows: [
      { label: "Exam body", value: "Hong Kong Securities and Investment Institute (HKSI Institute)" },
      { label: "Exam length", value: "60 multiple-choice questions in 90 minutes" },
      { label: "Pass mark", value: "70%" },
      { label: "Question languages", value: "English and Traditional Chinese" },
      { label: "Tigertest format", value: "Four 50-question practice tests in English" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "HKSI licensing examination overview and Paper 7 syllabus effective 1 March 2026, checked November 2026",
    source: { name: "HKSI Institute LE overview", url: "https://www.hksi.org/en/qualification/examinations/licensing-examination-for-securities-and-futures-intermediaries/overview/" },
  },
  hklesfi8: {
    answer: "Securities is Paper 8 of the HKSI Licensing Examination for Securities and Futures Intermediaries. The computer-based exam contains 40 multiple-choice questions, allows 60 minutes and has a pass mark of 70%.",
    rows: [
      { label: "Exam body", value: "Hong Kong Securities and Investment Institute (HKSI Institute)" },
      { label: "Exam length", value: "40 multiple-choice questions in 60 minutes" },
      { label: "Pass mark", value: "70%" },
      { label: "Question languages", value: "English and Traditional Chinese" },
      { label: "Tigertest format", value: "Four 50-question tests in English" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "HKSI Licensing Examination overview and Paper 8 syllabus effective 1 March 2026, checked November 2026",
    source: { name: "HKSI Institute LE overview", url: "https://www.hksi.org/en/qualification/examinations/licensing-examination-for-securities-and-futures-intermediaries/overview/" },
  },
  txpersonal: {
    answer: "The Texas Personal Lines Property and Casualty exam covers personal insurance policies, insurance concepts, contracts and Texas law. Pearson VUE allows two hours and reports a scaled passing score of 70.",
    rows: [
      { label: "Licensing authority", value: "Texas Department of Insurance" },
      { label: "Exam administrator", value: "Pearson VUE" },
      { label: "Official exam", value: "100 scored questions plus 10 unscored questions in 120 minutes" },
      { label: "Passing score", value: "70 on the official scaled score" },
      { label: "Practice format", value: "Four 50-question tests in English, with a practice target of 35 correct" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "Texas Insurance Content Outlines effective September 1, 2026, and the Texas Insurance Licensing Candidate Handbook, checked November 2026",
    source: { name: "Texas Insurance Content Outlines, Personal Lines", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124401.pdf" },
  },
  ccht: {
    answer: "The CCHT is the NNCC certification for entry-level hemodialysis technicians. Its 150 questions cover clinical care, equipment, the dialysis environment and professional responsibilities. Candidates have three hours.",
    rows: [
      { label: "Credential", value: "Certified Clinical Hemodialysis Technician (CCHT)" },
      { label: "Certifying body", value: "Nephrology Nursing Certification Commission (NNCC)" },
      { label: "Official exam", value: "150 questions in three hours, including about 25 unscored questions" },
      { label: "Official passing score", value: "Standard score of 95, about 74% correct on scored questions" },
      { label: "Practice format", value: "Four 50-question tests in English, with a target of 37 correct" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "NNCC CCHT Test Specifications, exam information and examination development guide, checked November 2026",
    source: { name: "NNCC CCHT Test Specifications", url: "https://www.nncc-exam.org/sites/default/files/cchtSpecifications_2021_08272021.pdf" },
  },
  schoolbus: {
    answer: "The S endorsement covers school bus operation, from spotting a student beside the bus to clearing a railroad crossing. State licensing agencies administer the knowledge test under federal standards. The federal passing minimum is 80%.",
    rows: [
      { label: "Endorsement", value: "S (school bus), with passenger endorsement knowledge and skills also required" },
      { label: "Licensing authority", value: "State driver licensing agencies under FMCSA standards" },
      { label: "Knowledge test", value: "Check your state licensing agency for the question count and time allowed." },
      { label: "Minimum knowledge score", value: "80% correct under 49 CFR 383.135(a)" },
      { label: "Tigertest practice", value: "Four 50-question tests in English, with 40 correct to pass each one" },
      { label: "Skills requirement", value: "A driving skills test in a school bus of the same vehicle group you will drive" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "Federal school bus endorsement, test methods and passing standards in 49 CFR 383.123, 383.133 and 383.135, checked November 2026",
    source: { name: "49 CFR 383.123, Requirements for a school bus endorsement", url: "https://www.ecfr.gov/current/title-49/section-383.123" },
  },
  nyctlc: {
    answer: "The New York City TLC Driver License exam tests knowledge from the driver license course and passenger assistance and WAV training. PSI delivers 80 multiple-choice questions on a computer, with up to two hours allowed. Passing requires 56 correct answers, or 70%. Tigertest offers 200 original English questions in four shorter 50-question practice blocks and four topic sets.",
    rows: [
      { label: "Real exam", value: "80 multiple-choice questions; computer-based at PSI" },
      { label: "Time", value: "Up to 120 minutes" },
      { label: "Pass mark", value: "70%: 56 correct out of 80" },
      { label: "Practice", value: "200 original English questions; four 50-question tests; four topic sets" },
      { label: "Topic allocation", value: "Editorial practice counts; TLC publishes no numerical weights" },
      { label: "Scope", value: "Knowledge practice alongside required classroom and hands-on WAV training" },
    ],
    basedOn: "TLC Licensing Education and official driver materials, checked November 28, 2026",
    source: { name: "NYC TLC Licensing Education", url: "https://www.nyc.gov/site/tlc/drivers/driver-education.page" },
  },
  fllifeonly: {
    answer: "Florida's standalone 2-14 Life Agent exam covers life policies, annuities, provisions, underwriting, retirement and Florida law. Pearson's current outline specifies 85 scored questions plus 10 unscored pretest questions in two hours. The handbook sets a 70% pass mark. Tigertest provides four shorter, nonoverlapping 50-question practice tests and four topic sets, using the outline effective January 2026.",
    rows: [
      { label: "Real exam", value: "85 scored plus 10 unscored questions" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Practice", value: "200 original questions; four 50-question tests" },
      { label: "Scope", value: "Standalone life-only 2-14, not combined 2-15" },
      { label: "Bank language", value: "English" },
      { label: "Edition", value: "January 2026 outline; new outline begins January 1, 2027" },
    ],
    basedOn: "Pearson Florida 121003 and candidate handbook, checked November 28, 2026",
    source: { name: "Pearson Florida insurance content outlines", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf" },
  },
  flhealth: {
    answer: "Florida's standalone 2-40 Health Agent exam covers health policies, provisions, social insurance, underwriting and Florida law. Pearson's current outline specifies 85 scored questions plus 10 unscored pretest questions in two hours. The handbook sets a 70% pass mark. Tigertest provides four shorter, nonoverlapping 50-question practice tests and four topic sets, using the outline effective January 2026.",
    rows: [
      { label: "Real exam", value: "85 scored plus 10 unscored questions" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Practice", value: "200 original questions; four 50-question tests" },
      { label: "Scope", value: "Standalone health-only 2-40, not combined 2-15" },
      { label: "Edition", value: "January 2026 outline; new outline begins January 1, 2027" },
    ],
    basedOn: "Pearson Florida 121003 and candidate handbook, checked November 28, 2026",
    source: { name: "Pearson Florida insurance content outlines", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121003.pdf" },
  },
  mtlptv: {
    answer: "Malta LPTV driver knowledge covers the subjects in S.L. 65.33 Third Schedule, including vehicle operation, safety, legislation, destinations and passenger service. Regulation 40 and the Third Schedule require a written or oral examination. Current official sources do not establish a fixed question count, duration or numeric pass mark. Tigertest provides 200 original questions in four 50-question practice blocks and four topic sets. The 70% study target and topic weights are editorial, not official assessment rules.",
    rows: [
      { label: "Assessment", value: "Written or oral examination under S.L. 65.33" },
      { label: "Official format", value: "Question count, duration and numeric pass mark unconfirmed" },
      { label: "Practice", value: "200 original questions; four 50-question tests; four topic sets" },
      { label: "Study target", value: "70% (35 of 50), an editorial practice target" },
      { label: "Edition", value: "Current law including the amendments effective July 29, 2026" },
      { label: "Language", value: "English practice; provider examination-language choices unconfirmed" },
      { label: "Scope", value: "Knowledge practice; oral assessment, practical driving, live navigation, language fluency and hands-on CPR or wheelchair training are not modelled" },
    ],
    basedOn: "S.L. 65.33 regulation 40 and Third Schedule, checked November 28, 2026",
    source: { name: "Current Light Passenger Transport Services Regulations", url: "https://legislation.mt/eli/sl/65.33/eng" },
  },
  fdnyf03: {
    answer: "The FDNY F-03 Certificate of Fitness covers indoor place of assembly safety at designated premises. The exam has 25 multiple-choice questions, allows 38 minutes and requires at least 70% to pass.",
    rows: [
      { label: "Exam owner", value: "New York City Fire Department (FDNY)" },
      { label: "Official exam", value: "25 multiple-choice questions in 38 minutes; one correct answer per question" },
      { label: "Pass mark", value: "At least 70%" },
      { label: "Certificate scope", value: "Visual indoor place of assembly safety at designated premises; not testing or repairs" },
      { label: "Practice format", value: "200 original questions, four extended untimed 50-question tests and four topic sets in English" },
      { label: "Topic allocation", value: "Editorial chapter-based coverage; FDNY publishes no official domain weights" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "FDNY F-03 study material, revised January 2026, checked November 29, 2026",
    source: { name: "FDNY F-03 Notice of Exam and Study Materials", url: "https://www.nyc.gov/assets/fdny/downloads/pdf/business/cof-f03-noe-study-materials.pdf" },
  },
  txlifeonly: {
    answer: "The Texas Life Agent exam covers life policies, annuities, underwriting and Texas insurance law. The English exam allows 120 minutes for 80 scored questions and 10 unscored questions.",
    rows: [
      { label: "Licensing authority", value: "Texas Department of Insurance" },
      { label: "English exam code", value: "InsTX-Life01" },
      { label: "Official exam", value: "80 scored questions plus 10 unscored questions in 120 minutes" },
      { label: "Passing score", value: "70 on the official scaled score" },
      { label: "Practice format", value: "Four 50-question tests in English, with a practice target of 35 correct" },
      { label: "Access", value: "Free to start. Premium unlocks the remaining locked steps and full statistics." },
    ],
    basedOn: "Texas Insurance Content Outlines effective September 1, 2026, and the current Texas Insurance Licensing Candidate Handbook, checked November 2026",
    source: { name: "Texas Insurance Content Outlines, Life Agent", url: "https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124401.pdf" },
  },
  cemap: {
    answer:
      "CeMAP Module 1 is the first part of the LIBF Certificate in Mortgage Advice and Practice, the qualification that meets the FCA's education standard for mortgage advisers in the UK. Since 30 September 2025 it is the Financial Services, Regulation and Ethics (FSRE) module, which replaced UK Financial Regulation (UKFR). It has two units, FRE1 (Industry, Regulation and Key Parties) and FRE2 (Skills, Principles and Ethical Behaviours). Each is a one-hour online exam with remote invigilation: 25 multiple-choice questions and 3 case studies with 5 linked questions, 40 marks in all, and 70% (28 of 40) is needed to pass each unit.",
    rows: [
      { label: "Units", value: "2: FRE1 and FRE2 (the FSRE module)" },
      { label: "Questions per unit", value: "25 MCQs + 3 case studies of 5 = 40" },
      { label: "Time", value: "1 hour per unit" },
      { label: "Pass mark", value: "70% (28 of 40) on each unit" },
      { label: "Higher passes", value: "Merit 80%, distinction 90%" },
      { label: "Format", value: "Online, remote invigilation, no booking" },
      { label: "Replaced", value: "UKFR, from 30 September 2025" },
      { label: "Run by", value: "LIBF, part of Walbrook Institute London" },
    ],
    basedOn: "LIBF's FSRE qualification specification (version 7, July 2026) and CeMAP qualification specification (April 2026), checked November 2026",
    source: { name: "Walbrook (LIBF): Financial Services, Regulation and Ethics", url: "https://www.walbrook.ac.uk/libf/professional-qualifications/financial-and-mortgage-advice/financial-services-regulation-and-ethics-fsre/" },
  },
  ukcemap2: {
    answer:
      "CeMAP Module 2 is the MORT module of the LIBF Certificate in Mortgage Advice and Practice, the qualification that meets the FCA's education standard for mortgage advisers in the UK. It has two units: MRT1, Mortgage Law, Practice and Application, and MRT2, Mortgage Products and Post Completion. Each is a one-hour online exam taken on Brightspace with remote invigilation. MRT1 has 50 standalone multiple-choice questions and needs 35 (70%) to pass; MRT2 has 40 and needs 28 (70%).",
    rows: [
      { label: "Units", value: "2: MRT1 and MRT2 (the MORT module)" },
      { label: "MRT1", value: "50 standalone MCQs, 1 hour, 35 to pass" },
      { label: "MRT2", value: "40 standalone MCQs, 1 hour, 28 to pass" },
      { label: "Pass mark", value: "70% on each unit" },
      { label: "Higher passes", value: "Merit 80%, distinction 90%" },
      { label: "Format", value: "Online, remote invigilation, no booking" },
      { label: "Rest of CeMAP", value: "FSRE (Module 1) and the ASEW/ASSC synoptic unit" },
      { label: "Run by", value: "LIBF, part of Walbrook Institute London" },
    ],
    basedOn: "LIBF's CeMAP qualification specification (published April 2026), checked November 2026",
    source: { name: "Walbrook (LIBF): CeMAP qualification specification", url: "https://www.walbrook.ac.uk/hubfs/files/documents/pe/cemap-qualification-specification-march-2026.pdf" },
  },
  sgftt: {
    answer:
      "The Final Theory Test (FTT) is the second theory test for a class 3 or 3A car licence in Singapore, taken after the Basic Theory Test and before the practical driving test. It is based on the Traffic Police handbook Final Theory of Driving: vehicle controls, driving techniques, defensive driving, other road users, expressways, emergencies and accidents. You book it at one of the three driving centres, and you need a valid final theory pass to sit the practical test. Guides say it is 50 multiple-choice questions in 50 minutes with 45 needed to pass; the Traffic Police do not publish the format.",
    rows: [
      { label: "Questions", value: "50 multiple-choice (as guides say)" },
      { label: "Pass mark", value: "45 of 50 (as guides say)" },
      { label: "Time", value: "50 minutes (as guides say)" },
      { label: "Licence", value: "Class 3 and 3A (car)" },
      { label: "Before it", value: "Basic Theory Test" },
      { label: "Next step", value: "Practical driving test" },
      { label: "Study material", value: "Final Theory of Driving (2 Jan 2026)" },
      { label: "Run by", value: "Traffic Police, at the three driving centres" },
    ],
    basedOn: "Traffic Police Final Theory of Driving handbook (published online 2.1.2026) and the Traffic Police Online Learning Portal, checked November 2026",
    source: { name: "Singapore Police Force: Online Learning Portal", url: "https://www.police.gov.sg/Knowledge-Hub/Traffic/Traffic-Matters/Online-Learning-Portal" },
  },
  sgres: {
    answer:
      "The Real Estate Salesperson (RES) Examination is the exam the Council for Estate Agencies (CEA) requires before registering someone as a real estate salesperson in Singapore, taken after an approved RES course of at least 65 hours. It has two papers sat separately: Paper 1 on the real estate market, basic land law and dealings with interests in land, and Paper 2 on regulation of the agency industry, ethics, anti-money laundering duties, marketing and property transactions. Each paper has 60 multiple-choice questions worth 1 mark and 20 case-study questions worth 2 marks, lasts 2.5 hours, and has a passing mark of 60 out of 100. A revised syllabus applies to exams from 1 January 2027.",
    rows: [
      { label: "Papers", value: "Paper 1 (Units 1 and 2); Paper 2 (Units 3 and 4)" },
      { label: "Questions", value: "60 MCQs + 20 case-study MCQs per paper (100 marks)" },
      { label: "Time", value: "2.5 hours per paper" },
      { label: "Pass mark", value: "60 per paper, subject to CEA review" },
      { label: "Before the exam", value: "Approved RES course of at least 65 hours" },
      { label: "Run by", value: "Council for Estate Agencies (CEA)" },
    ],
    basedOn: "CEA's Prepare for the RES Examination page and RES Examination Syllabus 2027, checked November 2026",
    source: { name: "CEA: Prepare for the real estate salesperson examination", url: "https://www.cea.gov.sg/real-estate-professionals/for-aspiring-real-estate-salespersons/real-estate-salesperson-examination/prepare-for-the-real-estate-salesperson-examination/" },
  },
  hkiiqe1: {
    answer:
      "IIQE Paper I, Principles and Practice of Insurance, is the compulsory paper of Hong Kong's Insurance Intermediaries Qualifying Examination, which anyone seeking an Insurance Authority licence as an insurance agent, technical representative (agent) or technical representative (broker) must pass, together with the paper for their line of business. The Vocational Training Council runs it for the Insurance Authority through its PEAK Exam Centre. Paper I has 75 multiple-choice questions in 2 hours, presented in both English and Chinese, and the pass mark is 70%. It can be taken on paper or on a computer screen, and remote invigilation is offered for Paper I. Results are given as pass or fail only.",
    rows: [
      { label: "Questions", value: "75 multiple choice" },
      { label: "Time", value: "2 hours" },
      { label: "Pass mark", value: "70%" },
      { label: "Languages", value: "English and Chinese" },
      { label: "Syllabus", value: "IA Study Notes, 2024 Edition, seven chapters" },
      { label: "Run by", value: "VTC (PEAK Exam Centre) for the Insurance Authority" },
    ],
    basedOn: "PEAK Exam Centre IIQE handbook effective 1 September 2026 and the Paper I syllabus, checked November 2026",
    source: { name: "PEAK Exam Centre: Insurance Intermediaries Qualifying Examination", url: "https://www.peak.edu.hk/exam/en/iiqe" },
  },
  hklesfi1: {
    answer:
      "LE Paper 1, Fundamentals of Securities and Futures Regulation, is the local regulatory framework paper of the Licensing Examination for Securities and Futures Intermediaries, run by the HKSI Institute to meet the competence requirements the SFC recognises for representatives and responsible officers. It is 60 multiple-choice questions in 90 minutes with a 70% pass mark, taken as a computer-based exam in English or Traditional Chinese. Syllabus Version 3.5, in force from 30 June 2026, has nine topics, from Hong Kong's regulators and the Securities and Futures Ordinance to business conduct, anti-money laundering, listing and market misconduct.",
    rows: [
      { label: "Questions", value: "60 multiple choice" },
      { label: "Time", value: "90 minutes" },
      { label: "Pass mark", value: "70%" },
      { label: "Languages", value: "English or Traditional Chinese" },
      { label: "Format", value: "Computer-based, in Hong Kong or at global centres" },
      { label: "Syllabus", value: "Version 3.5, from 30 June 2026, nine topics" },
      { label: "Run by", value: "HKSI Institute, for SFC licensing" },
    ],
    basedOn: "HKSI Institute LE overview page and the Paper 1 syllabus Version 3.5, checked November 2026",
    source: { name: "HKSI Institute: Licensing Examination for Securities and Futures Intermediaries", url: "https://www.hksi.org/en/qualification/practising-qualifications/licensing-examination-for-securities-and-futures-intermediaries/overview/" },
  },
  nzfirearms: {
    answer:
      "Anyone applying for a New Zealand firearms licence for the first time, or whose licence expired more than a year ago, must pass the free Firearms Safety Course before the vetting interview. Its theory test is 30 multiple-choice questions in 30 minutes on the Firearms Safety Code, safe firearms practice and the law, offered in English, Simplified Chinese and te reo Māori, followed by a practical session handling a deactivated firearm. The regulator publishes no pass mark; candidates report needing about 27 of 30. A failed first attempt can be resat after the practical session.",
    rows: [
      { label: "Questions", value: "30 multiple choice" },
      { label: "Time", value: "30 minutes" },
      { label: "Pass mark", value: "Not published; candidates report 27 of 30 (Tigertest's target)" },
      { label: "Languages", value: "English, Simplified Chinese, te reo Māori" },
      { label: "Study from", value: "Firearms Safety Code (being updated for the Arms Act 2026)" },
      { label: "Also on the course", value: "Practical safe handling session" },
      { label: "Run by", value: "Firearms Safety and Education New Zealand" },
    ],
    basedOn: "Firearms Safety and Education New Zealand's firearms safety course pages, checked November 2026",
    source: { name: "Firearms Safety and Education NZ: Firearms safety course options", url: "https://www.firearmssafety.govt.nz/individual-licence/courses-and-education/firearms-safety-course-options" },
  },
  nzlcq: {
    answer:
      "The Licence Controller Qualification (LCQ) is the New Zealand qualification for people who manage the sale of alcohol on licensed premises, and you need it to apply for or renew a manager's certificate. It is awarded on two NZQA Level 4 unit standards: 4646, knowledge of the Sale and Supply of Alcohol Act 2012 and its implications for licensed premises (2 credits), and 16705, knowledge of host responsibility requirements as a duty manager (3 credits). Each is graded Achieved or Not Achieved by the approved course provider, which sets its own assessment; no national question count or pass mark is published, so Tigertest's mock tests use an 80% readiness target.",
    rows: [
      { label: "Unit standards", value: "4646 (the Act, 2 credits) and 16705 (host responsibility, 3 credits)" },
      { label: "Level", value: "NZQA Level 4" },
      { label: "Grading", value: "Achieved or Not Achieved, per unit standard" },
      { label: "Assessment", value: "Set by the provider; no national question count or pass mark" },
      { label: "Needed for", value: "Applying for or renewing a manager's certificate" },
      { label: "Offered by", value: "ServiceIQ (online) and other approved course providers" },
    ],
    basedOn: "NZQA unit standards 4646 v11 and 16705 v7 (March 2023), checked November 2026",
    source: { name: "NZQA: unit standard 16705", url: "https://www.nzqa.govt.nz/nqfdocs/units/pdf/16705.pdf" },
  },
  aerera: {
    answer:
      "In Dubai, nobody may work as a real estate broker unless licensed by the competent entities and entered in the Real Estate Brokers Register kept under Bylaw No. (85) of 2006. The Bylaw lists, among the registration documents, certificates from accredited real estate training courses and a certificate that the applicant passed the real estate brokerage test prepared by the Dubai Land Department. The Real Estate Regulatory Agency (RERA) regulates brokers and issues the broker card through the Trakheesi system, and the Dubai Real Estate Institute (DREI) runs the certified training. The Land Department does not publish the test's question count, time or pass mark on any page we could read, so Tigertest's mock tests use 50 questions and a 70% target.",
    rows: [
      { label: "Questions", value: "Not published by the Dubai Land Department" },
      { label: "Pass mark", value: "Not published; 70% is Tigertest's target" },
      { label: "Before the test", value: "Accredited real estate broker training (DREI)" },
      { label: "Needed for", value: "Broker registration and the broker card (Trakheesi)" },
      { label: "Exemptions", value: "Listed on the card service: over 55, or 5 consecutive years in the same office" },
      { label: "Also needed", value: "Trade licence, Dubai Police good conduct certificate, Emirates ID" },
      { label: "Run by", value: "Dubai Land Department and RERA, Dubai" },
    ],
    basedOn: "Bylaw No. (85) of 2006 and the Dubai Land Department's real estate legislation, and RERA's Real Estate Brokerage Practice Guide (second edition, November 2024), checked November 2026",
    source: { name: "Dubai Land Department: Real Estate Brokerage Practice Guide 2024", url: "https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf" },
  },
  nzrealestate: {
    answer:
      "To work as a real estate salesperson in New Zealand you need a licence from the Real Estate Authority (REA, Te Mana Papawhenua), and the qualification REA accepts for a salesperson licence is the New Zealand Certificate in Real Estate (Salesperson) (Level 4), 50 credits, offered by approved providers such as REINZ, Skills Institute, Strategi, Open Polytechnic and Toi Ohomai. You must also be at least 18, a fit and proper person and consent to a criminal conviction history check. A salesperson must be supervised by a licensed agent or branch manager. Training providers write and mark their own assessments, and no national question count or pass mark is published, so Tigertest's mock tests use an 80% readiness target.",
    rows: [
      { label: "Qualification", value: "New Zealand Certificate in Real Estate (Salesperson) (Level 4), NZQA reference 3111, 50 credits" },
      { label: "Assessment", value: "Set by the approved provider; no national question count or pass mark" },
      { label: "Licence", value: "Real Estate Authority (REA), under the Real Estate Agents Act 2008" },
      { label: "Minimum age", value: "18" },
      { label: "Also needed", value: "Fit and proper person; conviction history check; supervision by an agent or branch manager" },
      { label: "Recent qualification", value: "Usable if gained less than three years ago; otherwise show the Registrar sufficient knowledge" },
    ],
    basedOn: "Real Estate Agents Act 2008, the Professional Conduct and Client Care Rules 2012 and Real Estate Authority guidance, checked November 2026",
    source: { name: "REA: required criteria and qualifications to work in real estate", url: "https://www.rea.govt.nz/real-estate-professionals/apply-for-your-licence/required-criteria-and-qualifications-to-work-in-real-estate/" },
  },
  nzsecurity: {
    answer:
      "To work as a crowd controller, property guard or personal guard for a security company in New Zealand you need a certificate of approval (COA) from the Private Security Personnel Licensing Authority (PSPLA). Before the COA is granted you must complete the minimum training: NZQA skill standards 40146 (security industry knowledge), 40145 (conflict management theory) and 40147 (conflict management in practice), or the unit standards 27364, 27360 and 27361 they replaced, 12 credits in all. The New Zealand Certificate in Security (Level 3 or 4) also meets it. A temporary COA lets you work for 3 months while you train. Accredited training providers assess each standard as Achieved; no national question count or pass mark is published, so Tigertest's mock tests use an 80% readiness target.",
    rows: [
      { label: "Training", value: "NZQA skill standards 40146, 40145 and 40147 (or unit standards 27364, 27360 and 27361), 12 credits" },
      { label: "Assessment", value: "Set by the training provider, graded Achieved; 40147 is a practical role play" },
      { label: "Pass mark", value: "None published; 80% is Tigertest's readiness target" },
      { label: "Approval", value: "Certificate of approval from the PSPLA, under the Private Security Personnel and Private Investigators Act 2010" },
      { label: "While training", value: "Temporary COA, valid 3 months" },
      { label: "Renewal", value: "Training is done once and is not repeated at renewal" },
    ],
    basedOn: "NZQA skill standards 40146, 40145 and 40147 (version 1, 2024), PSPLA guidance and New Zealand Police, WorkSafe and Privacy Commissioner guidance, checked November 2026",
    source: { name: "PSPLA: Training & skills", url: "https://www.justice.govt.nz/tribunals/licences-certificates/pspla/training-and-skills/" },
  },
  aesira: {
    answer:
      "In Dubai, anyone who works as a security guard needs an individual licence from the Security Industry Regulatory Agency (SIRA), under Law No. (12) of 2016. The executive regulation issued in June 2026 requires the applicant to be at least 18, hold valid UAE residence if not a UAE national, know the basics of Arabic or English, be of good conduct, and pass the theoretical and practical tests SIRA approves, usually after a basic course at a SIRA-accredited training centre. SIRA does not publish the written test's length or pass mark; guides say about 60 multiple-choice questions in English or Arabic, with about 70% commonly reported as the pass mark. The licence lasts two years.",
    rows: [
      { label: "Questions", value: "Not published; about 60 multiple choice (guides say)" },
      { label: "Pass mark", value: "Not published; about 70% (guides say); 70% is Tigertest's target" },
      { label: "Languages", value: "English or Arabic (guides say)" },
      { label: "Before the test", value: "Basic course at a SIRA-accredited training centre" },
      { label: "Minimum age", value: "18" },
      { label: "Licence", value: "Valid two years; renew at least 30 days before expiry" },
      { label: "Run by", value: "SIRA, Dubai" },
    ],
    basedOn: "Dubai Law No. (12) of 2016 and its executive regulation, Resolution No. (1) of 2026 (Official Gazette, 4 July 2026), checked November 2026; test length and pass mark from guides",
    source: { name: "Dubai Legislation Portal: Law No. (12) of 2016", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2016/Law%20No.%20(12)%20of%202016.html" },
  },
  mypce: {
    answer:
      "The Pre-Contract Examination for Insurance Agents (PCEIA) is the exam a person must pass in Malaysia before an insurer can contract them as an insurance agent. It is run by the Asian Institute of Insurance (Aii), formerly the Malaysian Insurance Institute. Part A, the basics of insurance, is compulsory; a life agent adds Part C (life insurance) and a general agent adds Part B (general insurance). Each part has 50 multiple-choice questions: Parts A and C, or A and B, take 2 hours for 100 questions, and Part B or C alone takes 1 hour 30 minutes. The passing mark is 50%, and the exam is a virtual computer-based exam in English, Bahasa Malaysia or Mandarin.",
    rows: [
      { label: "Parts", value: "A Basics (compulsory); B General insurance; C Life insurance" },
      { label: "Questions", value: "100 for Parts A+C or A+B (50 per part); 50 for B or C alone" },
      { label: "Time", value: "2 hours (two parts); 1 hour 30 minutes (one part)" },
      { label: "Pass mark", value: "50%" },
      { label: "Format", value: "Multiple choice, virtual computer-based exam" },
      { label: "Languages", value: "English, Bahasa Malaysia, Mandarin" },
      { label: "Run by", value: "Asian Institute of Insurance (Aii)" },
    ],
    basedOn: "Asian Institute of Insurance PCEIA programme page, checked November 2026",
    source: { name: "Asian Institute of Insurance: PCEIA", url: "https://aiiasia.org/programmes/pre-contract-examination-for-insurance-agents-pceia/" },
  },
  kenck: {
    answer:
      "The Nursing Council of Kenya (NCK) licensure examination is the exam a nurse or midwife must pass before the Council registers and licenses them to practise in Kenya. It is taken online at designated regional centres in series in August, November and May. Under the Council's 2026 and 2027 schedule, registered nurse candidates (KRCHN, BScN, KRN/M and KRN/MH) sit two papers on one day, each lasting two hours, after a compulsory rehearsal and two mock exams. The Council does not publish the number of questions or a numeric pass mark: each paper must satisfy its Board of Examiners.",
    rows: [
      { label: "Run by", value: "Nursing Council of Kenya" },
      { label: "Papers", value: "2 for KRCHN, BScN, KRN/M and KRN/MH; 1 for post-basic specialties" },
      { label: "Time", value: "2 hours per paper" },
      { label: "Delivery", value: "Online, at designated regional centres" },
      { label: "Questions", value: "Not published; MCQ, short and long answer" },
      { label: "Pass mark", value: "Not published; satisfy the Board of Examiners" },
      { label: "Next series", value: "November 2026 (results 11 December 2026), then May 2027" },
    ],
    basedOn: "NCK Instructions and Schedules for 2026 and 2027 Licensure Examinations and the NCK examination page, checked November 2026",
    source: { name: "Nursing Council of Kenya: Examination", url: "https://nckenya.com/examination/" },
  },
  iedttcv: {
    answer:
      "The truck and bus Driver Theory Test is the computer test you must pass in Ireland before you can get a learner permit for a truck (category C or C1) or a bus (category D or D1). The truck test and the bus test are each 100 multiple-choice questions in 120 minutes, and you need 74 correct to pass; the combined truck and bus test is 140 questions in 180 minutes with 104 to pass. You need a full car licence first, the certificate is valid for two years, and the full bus or truck test also counts as the first step of the Driver CPC.",
    rows: [
      { label: "Questions", value: "100 multiple choice (C or D); 140 for the combined CD test" },
      { label: "Time", value: "120 minutes (C or D); 180 minutes (CD)" },
      { label: "Pass mark", value: "74 of 100 (C or D); 104 of 140 (CD)" },
      { label: "Languages", value: "English or Irish (C, D); English only (CD and module tests)" },
      { label: "Module test", value: "40 questions, 45 minutes, 30 to pass, to add the other category" },
      { label: "You need first", value: "A full category B (car) licence" },
      { label: "Certificate valid", value: "2 years" },
      { label: "Run by", value: "Road Safety Authority (RSA), booked at theorytest.ie" },
    ],
    basedOn: "theorytest.ie FAQs and booking pages, checked November 2026",
    source: { name: "Official RSA Driver Theory Test", url: "https://www.theorytest.ie/general-information/faqs/" },
  },
  smartserve: {
    answer:
      "Smart Serve is the responsible alcohol service training approved by the board of the Alcohol and Gaming Commission of Ontario (AGCO) for all liquor licensees and their staff. Ontario requires everyone involved in selling, serving, sampling or delivering liquor, or taking orders for it, and security staff the licensee employs, to hold a valid certificate from an approved course. The Full Course is about four hours online and ends with a proctored final test of 33 multiple-choice questions, taken in one sitting of about 30 minutes, with 80% needed to pass and two attempts included. Certificates must be renewed every five years.",
    rows: [
      { label: "Run by", value: "Smart Serve Ontario, approved by the AGCO Board" },
      { label: "Who needs it", value: "Anyone who sells, serves, samples or delivers liquor in Ontario, and licensee-employed security" },
      { label: "Final test", value: "33 multiple-choice questions, about 30 minutes, proctored online" },
      { label: "Pass mark", value: "80%" },
      { label: "Attempts", value: "2 included with the course" },
      { label: "Renewal", value: "Every five years (AGCO)" },
      { label: "Tigertest mock tests", value: "6 x 33 questions, 80% to pass" },
    ],
    basedOn: "Smart Serve's Full Course page and the AGCO's training, hours and ID guidance, checked November 2026",
    source: { name: "Smart Serve: the Full Course", url: "https://smartserve.ca/full-course" },
  },
  cabcguard: {
    answer:
      "Basic Security Training (BST) is the training standard the BC Registrar of Security Services accepts for a security guard worker licence under the Security Services Act. It is a 40-hour theory course followed by the BST Assessment, a final exam that the Justice Institute of British Columbia (JIBC) runs and invigilates on the registrar's behalf. JIBC's program page lists the exam as 75 questions in 90 minutes with a 70% pass mark (its assessment course page gives a two-hour time limit instead), written at JIBC in New Westminster or by online proctoring for some students outside the Lower Mainland, within six months of the course, with two attempts before the course must be retaken. It tests a guard's legal authority to act and the rule that public and personal safety come first. To be licensed you must be at least 19 and ordinarily resident in Canada, and you apply to the Security Programs Division.",
    rows: [
      { label: "Exam", value: "BST Assessment, 75 questions; 90 minutes on JIBC's program page, two hours on its course page" },
      { label: "Pass mark", value: "70%" },
      { label: "Course", value: "BST Theory, 40 hours, in person or online" },
      { label: "Attempts", value: "Two, then the theory course again" },
      { label: "Run by", value: "Justice Institute of BC, for the Registrar of Security Services" },
      { label: "Licence", value: "Security guard worker licence, age 19, from the Security Programs Division" },
      { label: "Tigertest practice tests", value: "4 x 50 questions, 70% to pass" },
    ],
    basedOn: "JIBC's Basic Security Training program and assessment pages and the BC Security Programs Division's licensing pages, checked November 2026",
    source: { name: "JIBC: Basic Security Training", url: "https://www.jibc.ca/program/basic-security-training" },
  },
  caairbrake: {
    answer:
      "In Ontario you need an air brake (Z) endorsement on your driver's licence to drive a vehicle with an air brake or air-over-hydraulic brake system. The Ministry of Transportation (MTO) offers two routes: an air brake endorsement course from a vehicle fleet owner, community college or safety organization, or tests at a DriveTest centre, an air brake knowledge test followed by a practical test. MTO says its Official Air Brake Handbook contains what you need for the knowledge test. MTO does not publish the number of questions or the pass mark; guides say it is multiple choice with a pass mark of about 80%. Since September 1, 2023, renewals use an online air brake learning module instead of the knowledge test.",
    rows: [
      { label: "Run by", value: "Ontario Ministry of Transportation, at DriveTest centres" },
      { label: "Needed for", value: "Vehicles with air brakes or air-over-hydraulic brakes" },
      { label: "Tests", value: "Knowledge test, then a practical test (or an approved course)" },
      { label: "Study guide", value: "The Official Air Brake Handbook (MTO)" },
      { label: "Pass mark", value: "Not published by MTO; guides say about 80%" },
      { label: "Renewal", value: "Online learning module; from age 80, module and practical test each year" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 80% target" },
    ],
    basedOn: "MTO's Official Air Brake Handbook and its Get a truck driver's licence page, checked November 2026",
    source: { name: "Ontario: The Official Air Brake Handbook", url: "https://www.ontario.ca/document/official-air-brake-handbook" },
  },
  iehcap: {
    answer:
      "HCAP, the Hunter Competence Assessment Programme, is Ireland's deer hunter certification run by the Deer Alliance HCAP Assessment Committee. NPWS lists it as one of three approved courses for first-time Deer Hunting Licence applicants, and the Deer Alliance says Coillte requires HCAP or an equivalent for hunting deer on its forests. The first stage is a written multiple-choice test of 50 questions, and you need 40 correct (80%). Candidates who pass go on to a Range Test at 100 metres and then an oral safety examination. The Stalker Training Manual is the core text, and the written test covers deer biology and species, management, rifles and firearms safety, the law and carcase handling.",
    rows: [
      { label: "Run by", value: "Deer Alliance HCAP Assessment Committee" },
      { label: "Written stage", value: "50 multiple-choice questions" },
      { label: "Pass mark", value: "40 of 50 (80%)" },
      { label: "Then", value: "Range Test (100 m) and an oral safety examination" },
      { label: "Accepted for", value: "A first NPWS Deer Hunting Licence, and Coillte deer hunting" },
      { label: "Core text", value: "HCAP Stalker Training Manual" },
      { label: "Tigertest mock tests", value: "4 x 50 questions, 40 to pass" },
    ],
    basedOn: "Deer Alliance HCAP certification procedure, the HCAP Stalker Manual contents and the NPWS deer hunting licence pages, checked November 2026",
    source: { name: "Deer Alliance: HCAP certification", url: "https://www.deeralliance.ie/certification" },
  },
  hknurse: {
    answer:
      "The Nursing Council of Hong Kong can require nurses trained outside Hong Kong to pass its Licensing Examination before they register as registered nurses (general) under the Nurses Registration Ordinance. It has a written part and a practical part, with no exemption for either, and the written part must be passed first. The Council's Candidates' Handbook (September 2018) describes the written part as 200 marks over one day with a passing mark of 100, and both Paper A (Medical English) and Paper B must be passed. Paper B's multiple-choice marks cover psychology, basic nursing care and system nursing care, then anatomy and physiology, food and nutrition, primary health care, personal and communal health, microbiology, first aid and pharmacology. Tigertest practises those multiple-choice topics only.",
    rows: [
      { label: "Written part", value: "200 marks, passing mark 100, one day" },
      { label: "Papers", value: "Medical English, multiple choice, essay and specialty questions" },
      { label: "Both papers", value: "Paper A and Paper B must each be passed" },
      { label: "Languages", value: "Chinese or English" },
      { label: "Then", value: "Practical part: health assessment, medication, aseptic technique" },
      { label: "Run by", value: "Nursing Council of Hong Kong" },
    ],
    basedOn: "The Council's Candidates' Handbook for Nursing Council Licensing Examinations (September 2018) and its 2025 RN(G) syllabus, checked November 2026",
    source: { name: "Nursing Council of Hong Kong: Candidates' Handbook", url: "https://www.nchk.org.hk/filemanager/en/pdf/Candidates_Handbook_for_Nursing_Council_Licensing_Exam_eng.pdf" },
  },
  cahunteron: {
    answer:
      "The Ontario Hunter Education Course exam is the test most Ontario residents must pass before they can buy hunting licences and tags or join the Hunter Apprenticeship Safety Program. The course, run by the Ontario Hunter Education Program for the Ministry of Natural Resources, is taken in person with a certified instructor or online, and ends with an exam. It covers hunting safety and equipment, hunting laws and regulations, hunter responsibilities, wildlife management, hunting techniques and wildlife identification. The ministry publishes no question count or provincial pass mark: the online course (HUNTERcourse.com) requires at least 80% on its final exam, and instructor-led exams are set by the course. Passing it and buying licences lets you hunt with a bow; hunting with a gun also needs a PAL, a minor's licence or proof of passing the Canadian Firearms Safety Course.",
    rows: [
      { label: "Run by", value: "Ontario Hunter Education Program, for the Ministry of Natural Resources" },
      { label: "Formats", value: "In person with a certified instructor, or online and self-paced" },
      { label: "Topics", value: "Safety and equipment, laws, responsibilities, wildlife management, techniques, wildlife identification" },
      { label: "Pass mark", value: "No provincial pass mark published; the online course's final exam needs at least 80%, and instructor-led exams are set by the course" },
      { label: "Question count", value: "Not published by the ministry" },
      { label: "Needed for", value: "Buying Ontario hunting licences and tags, and the apprentice program (ages 12 to 14)" },
      { label: "After passing", value: "Register accreditation at ServiceOntario, or online from December 10, 2026" },
      { label: "Gun hunting", value: "Also needs a PAL, minor's licence or CFSC proof" },
    ],
    basedOn: "ontario.ca hunter education page, the Ontario Hunter Education Program site, the ministry's delegated online course (HUNTERcourse.com) and the 2026 Ontario Hunting Regulations Summary, checked November 2026",
    source: { name: "Ontario: Hunter education", url: "https://www.ontario.ca/page/hunter-education" },
  },
  cacore: {
    answer:
      "The CORE (Conservation and Outdoor Recreation Education) exam is the hunter education requirement for a first British Columbia hunting licence. The program is run by the BC Wildlife Federation for the BC government and has a written exam and a practical firearms handling exam. The written exam is 90 multiple-choice questions based on the CORE Manual and the Hunting and Trapping Regulations Synopsis, and you need at least 68 points to pass. The practical test, in which you handle two of the five firearm action types, is passed with 23 out of 30, and holders of a Canadian Firearms Safety Course report are exempt from it.",
    rows: [
      { label: "Run by", value: "BC Wildlife Federation, for the BC government" },
      { label: "Written exam", value: "90 multiple-choice questions" },
      { label: "Pass mark", value: "At least 68 points (about 76%)" },
      { label: "Practical firearms test", value: "23 out of 30; a CFSC report is exempt" },
      { label: "Topics", value: "Conservation, ethics, law and regulations, first aid and survival, firearm safety, animal and bird identification, Indigenous peoples and hunting in BC" },
      { label: "Study from", value: "CORE Manual and the Hunting & Trapping Regulations Synopsis" },
      { label: "How to take it", value: "In-person course or exam with a certified CORE examiner, or the BCWF online course" },
    ],
    basedOn: "the BC Wildlife Federation CORE program page, checked November 2026",
    source: { name: "BC Wildlife Federation: CORE", url: "https://www.bcwf.bc.ca/core/" },
  },
};
