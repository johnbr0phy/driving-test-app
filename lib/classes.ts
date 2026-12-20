import type { Language } from "@/i18n";
import { ALL_EXAMS, EXAM_VARIANTS, getExamById, localizeExam, type ExamConfig } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { TEST_GROUPS } from "@/lib/testCatalog";
import { states } from "@/data/states";
import { en } from "@/i18n/en";

// Instructor classes: a teacher makes a class for one test on the site and
// posts its link (tigertest.io/c/<code>); students join with a name, no
// account, and their practice on that test is reported to the class. Shared
// by the /api/classes routes, the join page, the teacher pages and
// lib/classProgress.
//
// A class's examId is "dmv" (with the class's `state`), a v1 registry exam or
// state version ("cst", "realestate-ca"), or a v2 exam ("sat"); the three id
// spaces never overlap. Practice pages report under the same ids.
//
// Firestore: classes/{code} = { code, name, examId, state?, teacherUid,
// teacherName, school, createdAt, memberCount, coTeacherUids?, coTeachers? },
// classInvites/{token} = { code, email, invitedBy, invitedByName, createdAt,
// expiresAt, acceptedBy? } (one-use co-teacher invites), and
// classes/{code}/members/{memberId} = { name, joinedAt, lastActive, answered,
// correct, byCategory, missed, seen, tests }. memberId is a random id the
// student's browser keeps; it doubles as the secret that lets only that
// browser report progress for that student.

export const CLASS_CODE_LENGTH = 5;
// No 0/O, 1/I/L: codes get read aloud and typed from a projector.
export const CLASS_CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const MAX_CLASS_MEMBERS = 200;
export const MAX_CLASSES_PER_TEACHER = 30;
/** Classes one /teach/new submit can make. */
export const MAX_CLASSES_PER_CREATE = 10;
export const MAX_CO_TEACHERS = 10;
export const CLASS_INVITE_DAYS = 14;
export const MAX_NAME_LENGTH = 40;
export const DMV_EXAM_ID = "dmv";

export function isClassCode(code: unknown): code is string {
  return typeof code === "string" && new RegExp(`^[${CLASS_CODE_ALPHABET}]{${CLASS_CODE_LENGTH}}$`).test(code);
}

export function normalizeClassCode(code: string): string {
  return code.trim().toUpperCase();
}

/** The class code in what a student typed or pasted: a bare code, or a /c/<code> link. */
export function classCodeFromInput(raw: string): string | null {
  const text = raw.trim();
  const fromLink = text.match(/\/c\/([A-Za-z0-9]+)/)?.[1];
  const code = normalizeClassCode(fromLink ?? text.replace(/[\s-]/g, ""));
  return isClassCode(code) ? code : null;
}

export function isMemberId(id: unknown): id is string {
  return typeof id === "string" && /^[a-f0-9-]{32,40}$/.test(id);
}

/** A display name: trimmed, single-spaced, no markup characters. */
export function cleanName(name: unknown): string {
  if (typeof name !== "string") return "";
  return name.replace(/[<>{}\\]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX_NAME_LENGTH);
}

// ─── Which test a class is for ──────────────────────────────────────────────

export type ClassExamKind = "dmv" | "v1" | "v2";

export interface ClassExamInfo {
  id: string;
  kind: ClassExamKind;
  /** e.g. "California DMV Permit Test", "CST", "SAT" */
  name: string;
  /** Where a student lands after joining. */
  home: string;
  /** The pass line the class page measures topics and tests against. */
  passPct: number | null;
  topicLabel: (key: string) => string;
}

const DMV_TOPICS = en.categories as Record<string, string>;

export function isDmvState(code: unknown): code is string {
  return typeof code === "string" && states.some((s) => s.code === code);
}

export function classExamInfo(examId: string, state?: string | null): ClassExamInfo | undefined {
  if (examId === DMV_EXAM_ID) {
    const st = states.find((s) => s.code === state);
    return {
      id: examId,
      kind: "dmv",
      name: st ? `${st.name} DMV Permit Test` : "DMV Permit Test",
      home: "/dmv/dashboard",
      passPct: st?.passingScore ?? 70,
      topicLabel: (k) => DMV_TOPICS[k] ?? k,
    };
  }
  const v2 = EXAMS_V2.find((e) => e.id === examId);
  if (v2) {
    return { id: examId, kind: "v2", name: v2.name.replace(/ Practice Test$/, ""), home: `${v2.slug}/dashboard`, passPct: 70, topicLabel: (k) => v2.domainLabels[k] ?? k };
  }
  const v1 = getExamById(examId);
  if (v1) {
    return { id: examId, kind: "v1", name: classExamName(v1), home: `${v1.slug}/dashboard`, passPct: v1.passPct, topicLabel: (k) => v1.categoryLabels[k] ?? k };
  }
  return undefined;
}

export function isClassExamId(id: unknown): id is string {
  return typeof id === "string" && !!classExamInfo(id);
}

export function classExamName(exam: ExamConfig | undefined): string {
  return exam ? exam.name.replace(/ Practice Test$/, "") : "";
}

export function classExamNameById(id: string, state?: string | null, lang: Language = "en"): string {
  if (lang !== "en") {
    if (id === DMV_EXAM_ID) return isDmvState(state) ? `DMV (${state})` : "DMV";
    const exam = getExamById(id);
    if (exam?.translations?.[lang]) return classExamName(localizeExam(exam, lang));
  }
  return classExamInfo(id, state)?.name ?? id;
}

/** Where a student lands after joining. */
export function classExamHome(examId: string): string {
  return classExamInfo(examId)?.home ?? "/tests";
}

export interface ClassExamChoice {
  /** Catalog id: "dmv", "cst", "sat", "realestate"... */
  id: string;
  name: string;
  /** The catalog's short name ("CompTIA A+"), the default class name. */
  shortName: string;
  org: string;
  /** DMV needs a state; real estate and insurance offer state versions. */
  states?: { id: string; code: string; name: string }[];
  stateRequired?: boolean;
}

/** Every test on the site, in the /tests hub's groups, for the class picker. */
export function classExamGroups(): { title: string; exams: ClassExamChoice[] }[] {
  return TEST_GROUPS.map((g) => ({
    title: g.title,
    exams: g.tests.map((t) => {
      if (t.id === DMV_EXAM_ID) {
        return { id: t.id, name: t.name, shortName: t.shortName, org: t.org, stateRequired: true, states: states.map((s) => ({ id: DMV_EXAM_ID, code: s.code, name: s.name })) };
      }
      const variants = EXAM_VARIANTS.filter((v) => v.variantOf === t.id && v.jurisdiction);
      return {
        id: t.id,
        name: t.name,
        shortName: t.shortName,
        org: t.org,
        ...(variants.length
          ? { states: variants.map((v) => ({ id: v.id, code: v.jurisdiction!.code, name: v.jurisdiction!.name })).sort((a, b) => a.name.localeCompare(b.name)) }
          : {}),
      };
    }),
  }));
}

// ─── API shapes ─────────────────────────────────────────────────────────────

export interface ClassPublicInfo {
  code: string;
  name: string;
  examId: string;
  /** DMV classes only: the state's 2-letter code. */
  state?: string;
  examName: string;
  teacherName: string;
  school: string;
}

export interface ClassSummary extends ClassPublicInfo {
  createdAt: string;
  memberCount: number;
  /** "owner" made the class; "coteacher" was invited to it. */
  role: "owner" | "coteacher";
  /** Set when the owner made the class for another instructor (teacherName is theirs). */
  ownerName?: string;
  /** Unaccepted, unexpired co-teacher invites (owner's view only). */
  pendingInvites?: number;
}

/** The /teach overview's numbers for one class (GET /api/classes/overview). */
export interface ClassOverviewStats {
  code: string;
  memberCount: number;
  activeThisWeek: number;
  answered: number;
  correct: number;
  /** The class's weakest topic with enough answers to judge, or null. */
  weakestTopic: string | null;
}

export interface ClassTeacher {
  uid: string;
  name: string;
  email: string | null;
  role: "owner" | "coteacher";
}

export interface ClassInviteSummary {
  token: string;
  email: string;
  createdAt: string;
}

/** GET /api/classes/[code]/teachers. */
export interface ClassTeachersInfo {
  teachers: ClassTeacher[];
  /** Pending invites; only the owner sees them. */
  invites: ClassInviteSummary[];
  you: "owner" | "coteacher" | "admin";
}

/** What /teach/invite/<token> shows before accepting. */
export interface ClassInvitePreview {
  className: string;
  examName: string;
  inviterName: string;
  school: string;
}

/** A plausible email address, lowercased, or "". */
export function cleanEmail(email: unknown): string {
  if (typeof email !== "string") return "";
  const e = email.trim().toLowerCase();
  return e.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e) ? e : "";
}

export function isInviteToken(token: unknown): token is string {
  return typeof token === "string" && /^[a-f0-9]{32}$/.test(token);
}

export interface ClassStudentRow {
  name: string;
  joinedAt: string;
  lastActive: string | null;
  answered: number;
  correct: number;
  testsTaken: number;
  bestTest: { testNumber: number; pct: number } | null;
  detail: ClassStudentDetail;
}

/**
 * What one student needs help with, for the drill-down from the class page.
 * Topic accuracy is only judged once a topic has STUDENT_TOPIC_MIN_ANSWERS
 * answers, and the "needs help" call waits for STUDENT_MIN_ANSWERS overall,
 * so a handful of answers never brands a topic weak.
 */
export interface ClassStudentDetail {
  /**
   * Every topic the student answered, weakest first; `judged` false below the
   * minimum. `othersPct` is the rest of the class (null when nobody else answered it).
   */
  topics: { key: string; label: string; answered: number; correct: number; othersPct: number | null; judged: boolean }[];
  /** Judged topics below the pass line, weakest first, at most three. Empty until STUDENT_MIN_ANSWERS. */
  focus: string[];
  /** Questions the student missed (ids into ClassReport.questions), most-missed first. */
  missed: { questionId: string; missed: number; answered: number; picks: number[] }[];
  tests: { testNumber: number; best: number; last: number | null; attempts: number }[];
}

export const STUDENT_MIN_ANSWERS = 20;
export const STUDENT_TOPIC_MIN_ANSWERS = 5;

export interface ClassQuestionRow {
  questionId: string;
  question: string;
  options: string[];
  /** The correct option's text. */
  answer: string;
  topic: string;
  explanation: string;
  answered: number;
  missed: number;
  /**
   * Wrong picks per option, in `options` order. Misses recorded before picks
   * were tracked are not in it, so it can sum to less than `missed`.
   */
  picks: number[];
}

export interface ClassReport extends Omit<ClassSummary, "role"> {
  guidedSpanish?: boolean;
  /** The caller's access, set by the class report route (not on quiz reports). */
  role?: "owner" | "coteacher" | "admin";
  passPct: number | null;
  answered: number;
  correct: number;
  activeThisWeek: number;
  passedATest: number;
  topics: { key: string; label: string; answered: number; correct: number }[];
  /** Every question the class answered, most-missed first. */
  questions: ClassQuestionRow[];
  students: ClassStudentRow[];
}

// ─── Progress events (client → /api/classes/[code]/progress) ───────────────

export interface ClassAnswerEvent {
  /** questionId */
  q: string;
  /** category key */
  c: string;
  /** answered correctly */
  ok: boolean;
  /** A wrong answer's pick: the option's index in the bank's order. */
  p?: number;
}

export interface ClassTestEvent {
  testNumber: number;
  correct: number;
  total: number;
}

/**
 * One answer from the browser's own history, re-sent once to rebuild the
 * per-question misses an all-correct batch used to wipe (fixed Oct 19 2026).
 */
export interface ClassHistoryAnswer {
  q: string;
  ok: boolean;
  /** When it was answered (ISO), so practice from before joining is left out. */
  t: string;
}

export interface ClassProgressBody {
  memberId: string;
  answers?: ClassAnswerEvent[];
  tests?: ClassTestEvent[];
}
