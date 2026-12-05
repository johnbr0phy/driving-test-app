/**
 * Cron: emails to teachers about their own classes (lib/teacherEmails.ts).
 * Schedule: daily 13:40 UTC (vercel.json).
 *
 * Every day: the one "no students yet" reminder for classes made 3 to 10 days
 * ago that nobody has joined, to the owner and co-teachers.
 * Mondays: the weekly summary, one email per teacher across every class they
 * own or co-teach, skipped when none of their students practiced in 14 days.
 *
 * Service mail about the teacher's own classes, so it is not a campaign and
 * does not count in CAMPAIGN_CRON_COUNT; it still carries the unsubscribe
 * link and headers, and opted-out teachers are skipped. Every run writes
 * globalStats/teacherEmails.updatedAt for the watchdog.
 * `?dry=1` reports what it would send. `?weekly=1` runs the summary on any day.
 */
import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { verifyCronSecret } from "@/lib/cron-email";
import { sendEmail } from "@/lib/resend";
import { isUnsubscribed, listUnsubscribeHeaders, unsubscribeToken } from "@/lib/unsubscribe";
import { classExamNameById } from "@/lib/classes";
import {
  buildTeacherSummary,
  classTeachers,
  emptyReminderDue,
  isSummaryDay,
  TEACHER_EMAILS_HEARTBEAT,
  type SummaryClassInput,
  type SummaryMember,
} from "@/lib/teacherEmails";
import { emptyClassEmail, emptyClassSubject, teacherWeeklyEmail, teacherWeeklySubject } from "@/lib/email-templates";

export const maxDuration = 300;

const MAX_SENDS = 500;
const WEEKLY_GAP_MS = 6 * 24 * 60 * 60 * 1000;

interface Person {
  email: string | null;
  firstName: string | null;
}

/** Current email and first name from Auth, falling back to what the class doc holds. */
async function people(uids: string[], fallback: Map<string, string | null>): Promise<Map<string, Person>> {
  const out = new Map<string, Person>();
  for (let i = 0; i < uids.length; i += 100) {
    const batch = uids.slice(i, i + 100);
    const res = await getAdminAuth().getUsers(batch.map((uid) => ({ uid })));
    for (const u of res.users) {
      if (u.disabled) continue;
      // "Mr. Chen" greets as "Hi," rather than "Hi Mr.,".
      const word = u.displayName?.trim().split(/\s+/)[0]?.replace(/[<>&"]/g, "") ?? "";
      const first = word && !word.endsWith(".") ? word : null;
      out.set(u.uid, { email: u.email ?? fallback.get(u.uid) ?? null, firstName: first });
    }
  }
  return out;
}

function withUnsubscribe(html: string, uid: string) {
  return html.replace(/{{unsubscribeToken}}/g, unsubscribeToken(uid));
}

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const weekly = isSummaryDay() || req.nextUrl.searchParams.get("weekly") === "1";
  const db = getAdminDb();
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);

  const classSnap = await db.collection("classes").get();
  const classes = classSnap.docs.map((d) => d.data());

  // Who teaches what, and the email each class doc holds for them.
  const byTeacher = new Map<string, FirebaseFirestore.DocumentData[]>();
  const stored = new Map<string, string | null>();
  for (const c of classes) {
    for (const t of classTeachers(c)) {
      byTeacher.set(t.uid, [...(byTeacher.get(t.uid) ?? []), c]);
      if (t.email && !stored.get(t.uid)) stored.set(t.uid, t.email);
    }
  }

  const emptyDue = classes.filter((c) => emptyReminderDue(c, now));
  const teacherUids = [...byTeacher.keys()];
  const who = await people(teacherUids, stored);
  const optedOut = new Set<string>();
  const counts = { empty: 0, weeklySent: 0, skippedQuiet: 0, skippedOptOut: 0, failed: 0 };
  let sends = 0;

  const send = async (uid: string, subject: string, html: string, key: string) => {
    const person = who.get(uid);
    if (!person?.email || sends >= MAX_SENDS) return false;
    if (optedOut.has(uid) || (await isUnsubscribed(uid))) {
      optedOut.add(uid);
      counts.skippedOptOut++;
      return false;
    }
    if (dry) return true;
    sends++;
    const res = await sendEmail({
      to: person.email,
      subject,
      html: withUnsubscribe(html, uid),
      headers: listUnsubscribeHeaders(uid),
      idempotencyKey: key,
      kind: "transactional",
    });
    if (!res.ok) {
      counts.failed++;
      console.error("[teacher-emails] send failed:", key, res.error);
    }
    return res.ok;
  };

  // 1. No students yet: once per class, to everyone who teaches it.
  for (const c of emptyDue) {
    const examName = classExamNameById(c.examId, c.state);
    let any = false;
    for (const t of classTeachers(c)) {
      const content = { firstName: who.get(t.uid)?.firstName ?? null, className: c.name, examName, code: c.code };
      if (await send(t.uid, emptyClassSubject(content), emptyClassEmail(content), `empty-class-${c.code}-${t.uid}`)) any = true;
    }
    if (any) counts.empty++;
    // Marked even when nobody could be emailed, so it is never retried daily.
    if (!dry) await db.collection("classes").doc(c.code).update({ emptyReminderAt: new Date(now).toISOString() });
  }

  // 2. Weekly summary.
  if (weekly) {
    const members = new Map<string, SummaryMember[]>();
    await Promise.all(
      classes.filter((c) => (c.memberCount ?? 0) > 0).map(async (c) => {
        const snap = await db.collection("classes").doc(c.code).collection("members")
          .select("name", "joinedAt", "lastActive", "answered", "correct", "byCategory", "tests")
          .get();
        members.set(c.code, snap.docs.map((d) => d.data() as SummaryMember));
      }),
    );
    for (const uid of teacherUids) {
      const state = (await db.collection("teacherEmails").doc(uid).get()).data();
      if (state?.weeklyAt && now - Date.parse(state.weeklyAt) < WEEKLY_GAP_MS) continue;
      const inputs: SummaryClassInput[] = (byTeacher.get(uid) ?? []).map((c) => ({
        code: c.code,
        name: c.name,
        examId: c.examId,
        state: c.state,
        members: members.get(c.code) ?? [],
      }));
      const summary = buildTeacherSummary(inputs, now);
      if (!summary) {
        counts.skippedQuiet++;
        continue;
      }
      const content = { firstName: who.get(uid)?.firstName ?? null, ...summary };
      if (await send(uid, teacherWeeklySubject(content), teacherWeeklyEmail(content), `teacher-weekly-${uid}-${today}`)) {
        counts.weeklySent++;
        if (!dry) await db.collection("teacherEmails").doc(uid).set({ weeklyAt: new Date(now).toISOString() }, { merge: true });
      }
    }
  }

  if (!dry) await db.doc(TEACHER_EMAILS_HEARTBEAT).set({ updatedAt: new Date(now).toISOString(), ...counts, weeklyRan: weekly }, { merge: true });
  console.log("[teacher-emails]", JSON.stringify({ dry, weekly, ...counts }));
  return NextResponse.json({ dry, weekly, classes: classes.length, teachers: teacherUids.length, emptyDue: emptyDue.length, ...counts });
}
