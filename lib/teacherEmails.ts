// Emails to teachers about their own classes, sent by /api/cron/teacher-emails:
//
// 1. Weekly summary (Mondays): one email per teacher (owner or co-teacher)
//    covering every class they teach: students, active this week, accuracy,
//    weakest topic and who hasn't practiced in a week. Skipped when nobody in
//    any of their classes practiced in the last QUIET_DAYS, so a finished
//    course stops mailing on its own.
// 2. No students yet: once per class, EMPTY_AFTER_DAYS to EMPTY_UNTIL_DAYS
//    after it was made with nobody joined, to its owner and co-teachers, with
//    the link and a message to paste.
//
// Pure functions only, pinned by tests/teacher-emails.test.cjs. The cron does
// the reads and sends.

import { classExamInfo } from "@/lib/classes";

const DAY = 24 * 60 * 60 * 1000;
/** Every run of the cron writes updatedAt here, for the watchdog. */
export const TEACHER_EMAILS_HEARTBEAT = "globalStats/teacherEmails";
export const QUIET_DAYS = 14;
export const EMPTY_AFTER_DAYS = 3;
export const EMPTY_UNTIL_DAYS = 10;
/** Idle names listed per class; the rest are a count. */
export const IDLE_NAMES = 5;
/** A topic needs this many class answers before it can be called weakest. */
export const SUMMARY_TOPIC_MIN_ANSWERS = 10;

export interface SummaryMember {
  name?: string;
  joinedAt?: string;
  lastActive?: string;
  answered?: number;
  correct?: number;
  byCategory?: Record<string, { a?: number; c?: number }>;
  tests?: Record<string, unknown>;
}

export interface SummaryClassInput {
  code: string;
  name: string;
  examId: string;
  state?: string | null;
  members: SummaryMember[];
}

export interface SummaryClass {
  code: string;
  name: string;
  examName: string;
  students: number;
  activeThisWeek: number;
  /** Rounded percent, or null with no answers yet. */
  accuracy: number | null;
  weakestTopic: string | null;
  /** Students who joined but haven't practiced in 7 days (or ever), first IDLE_NAMES. */
  idleNames: string[];
  idleCount: number;
}

export interface TeacherSummary {
  classes: SummaryClass[];
  /** Classes with nobody joined yet. */
  emptyClasses: { code: string; name: string }[];
}

const practiced = (m: SummaryMember) => (m.answered ?? 0) > 0 || Object.keys(m.tests ?? {}).length > 0;

export function summarizeClass(c: SummaryClassInput, now = Date.now()): SummaryClass {
  const exam = classExamInfo(c.examId, c.state);
  const weekAgo = now - 7 * DAY;
  let answered = 0;
  let correct = 0;
  const topics: Record<string, { a: number; c: number }> = {};
  const idle: string[] = [];
  let active = 0;
  for (const m of c.members) {
    answered += m.answered ?? 0;
    correct += m.correct ?? 0;
    for (const [k, v] of Object.entries(m.byCategory ?? {})) {
      topics[k] = topics[k] ?? { a: 0, c: 0 };
      topics[k].a += v.a ?? 0;
      topics[k].c += v.c ?? 0;
    }
    const recent = practiced(m) && !!m.lastActive && Date.parse(m.lastActive) >= weekAgo;
    if (recent) active++;
    else if (m.name) idle.push(m.name);
  }
  const weakest = Object.entries(topics)
    .filter(([, v]) => v.a >= SUMMARY_TOPIC_MIN_ANSWERS && v.c < v.a)
    .sort(([, x], [, y]) => x.c / x.a - y.c / y.a)[0];
  idle.sort((a, b) => a.localeCompare(b));
  return {
    code: c.code,
    name: c.name,
    examName: exam?.name ?? c.examId,
    students: c.members.length,
    activeThisWeek: active,
    accuracy: answered ? Math.round((correct / answered) * 100) : null,
    weakestTopic: weakest ? exam?.topicLabel(weakest[0]) ?? weakest[0] : null,
    idleNames: idle.slice(0, IDLE_NAMES),
    idleCount: idle.length,
  };
}

/**
 * One teacher's weekly summary, or null when there is nothing to tell: no
 * class has students, or nobody practiced in the last QUIET_DAYS.
 */
export function buildTeacherSummary(classes: SummaryClassInput[], now = Date.now()): TeacherSummary | null {
  const quietSince = now - QUIET_DAYS * DAY;
  const withStudents = classes.filter((c) => c.members.length > 0);
  const recent = withStudents.some((c) => c.members.some((m) => practiced(m) && !!m.lastActive && Date.parse(m.lastActive) >= quietSince));
  if (!recent) return null;
  return {
    classes: withStudents
      .map((c) => summarizeClass(c, now))
      .sort((a, b) => b.activeThisWeek - a.activeThisWeek || a.name.localeCompare(b.name)),
    emptyClasses: classes.filter((c) => c.members.length === 0).map((c) => ({ code: c.code, name: c.name })),
  };
}

/** Whether a class is due its one "no students yet" reminder. */
export function emptyReminderDue(c: { createdAt?: string; memberCount?: number; emptyReminderAt?: string }, now = Date.now()): boolean {
  if ((c.memberCount ?? 0) > 0 || c.emptyReminderAt || !c.createdAt) return false;
  const age = now - Date.parse(c.createdAt);
  return age >= EMPTY_AFTER_DAYS * DAY && age <= EMPTY_UNTIL_DAYS * DAY;
}

/** Monday in UTC: the weekly summary's day. */
export function isSummaryDay(now = Date.now()): boolean {
  return new Date(now).getUTCDay() === 1;
}

/** Everyone who teaches a class: its owner and co-teachers, with the email we hold. */
export function classTeachers(c: FirebaseFirestore.DocumentData): { uid: string; email: string | null }[] {
  const co = (c.coTeachers ?? {}) as Record<string, { email?: string | null }>;
  return [
    { uid: c.teacherUid as string, email: (c.teacherEmail as string | null) ?? null },
    ...((c.coTeacherUids ?? []) as string[]).map((uid) => ({ uid, email: co[uid]?.email ?? null })),
  ].filter((t) => !!t.uid);
}
