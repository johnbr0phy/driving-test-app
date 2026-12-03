// Hub landings that collect several exams under one generic search
// (/concealed-carry-practice-test for "concealed carry test", "CCW practice
// test", "carry permit test"). A hub is not an exam: it has no bank or
// dashboard, it links to each member exam's own landing. Every member landing
// links back through ExamRelatedTests and the footer (hubOfExam), so the
// cluster stays linked both ways from this one config.
//
// Facts in `rows` come only from each exam's EXAM_FACTS entry (lib/examFacts.ts),
// which was read on the official sources in that exam's tools/next100/<id>/sources.md.
// A fact not recorded there is left out (the field stays undefined), never guessed.
// tests/carry-hub.test.cjs checks every figure here against EXAM_FACTS.

export interface HubStateRow {
  examId: string;
  state: string;
  /** The permit's official name. */
  permit: string;
  /** Whether the state sets a written test, and who writes it. */
  written: string;
  /** Number of written questions, where an official source sets it. */
  questions?: string;
  /** Required course or training, where an official source sets it. */
  course?: string;
  /** Written pass mark, where an official source sets it. */
  writtenPass?: string;
  /** The shooting part, where an official source sets it. */
  range?: string;
}

export interface ExamHub {
  id: string;
  path: string;
  /** Link text used on member landings and in the footer. */
  linkText: string;
  /** data-theme reused from a member exam (no new theme block). */
  theme: string;
  /** Month the facts were checked, for the dated "based on" line. */
  checked: string;
  /** ISO date of the last content change, for dateModified and the sitemap. */
  updatedAt: string;
  rows: HubStateRow[];
}

export const CONCEALED_CARRY_HUB: ExamHub = {
  id: "concealed-carry",
  path: "/concealed-carry-practice-test",
  linkText: "Concealed carry practice tests by state",
  theme: "txltc",
  checked: "December 2026",
  updatedAt: "2026-12-03",
  rows: [
    {
      examId: "txltc",
      state: "Texas",
      permit: "License to Carry a Handgun (LTC)",
      written: "Yes: the written section of the proficiency exam, after the classroom course",
      course: "4 to 6 hour classroom course, plus range instruction",
      writtenPass: "70%",
      range: "Shooting demonstration, 70% to pass",
    },
    {
      examId: "caccw",
      state: "California",
      permit: "License to carry a concealed firearm (CCW)",
      written: "Yes: a written exam in the required course; each course writes its own",
      course: "At least 16 hours for a new license, at least 8 hours for a renewal",
      writtenPass: "Not set statewide; your course sets it",
      range: "Live-fire exercises with each firearm to be listed on the license",
    },
    {
      examId: "ilccl",
      state: "Illinois",
      permit: "Concealed Carry License (CCL)",
      written: "None set by the State; instructors may give their own",
      course: "16 hours, classroom and range, with an approved instructor (3 hours to renew)",
      range: "30 rounds from 5, 7 and 10 yards, 70% on target",
    },
    {
      examId: "njcarry",
      state: "New Jersey",
      permit: "Permit to Carry a Handgun",
      written: "None set by the State; instructors may give their own",
      course: "Online course, in-person classroom instruction on the use of force, and target training",
      range: "CCARE: 50 rounds from 3 to 15 yards, at least 40 hits (80%)",
    },
    {
      examId: "maltc",
      state: "Massachusetts",
      permit: "License to Carry (LTC)",
      written: "Yes: the exam at the end of the Basic Firearms Safety course",
      questions: "At least 25 multiple choice",
      writtenPass: "70 or higher (proposed 515 CMR 3.03)",
      range: "Live firearms training, once the State Police regulation is in force",
    },
    {
      examId: "nyccw",
      state: "New York",
      permit: "Concealed carry license",
      written: "Yes: at the end of the classroom course, written or chosen by the instructor",
      course: "16 hours in the classroom, then 2 hours of live-fire training",
      writtenPass: "80%",
      range: "5 rounds from 4 yards, at least 4 on target",
    },
  ],
};

export const EXAM_HUBS: ExamHub[] = [CONCEALED_CARRY_HUB];

/** The hub an exam belongs to, if any (its landing links up to it). */
export function hubOfExam(examId: string): ExamHub | undefined {
  return EXAM_HUBS.find((h) => h.rows.some((r) => r.examId === examId));
}

/** The hub whose landing is this path, if any. */
export function hubByPath(pathname: string | null | undefined): ExamHub | undefined {
  return pathname ? EXAM_HUBS.find((h) => h.path === pathname) : undefined;
}
