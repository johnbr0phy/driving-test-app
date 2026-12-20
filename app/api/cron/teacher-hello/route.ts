/**
 * Cron: Hello to new teachers
 * Schedule: hourly at :45 (vercel.json)
 *
 * Sends John's personal hello (lib/teacherHello.ts) to each teacher whose
 * first class was made 1 to 48 hours ago, once ever per account. `?dry=1`
 * sends nothing and returns how many are due. Leaves a heartbeat in
 * globalStats/teacherHello for the watchdog.
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase-admin";
import { JOHN_SENDER, verifyCronSecret } from "@/lib/cron-email";
import { classExamNameById } from "@/lib/classes";
import { emailLanguageForUser, johnSender } from "@/lib/emailLanguage";
import { isInternalEmail } from "@/lib/internal";
import { sendDurableEmail } from "@/lib/server/durableEmail";
import { makeSnapshotRetryPolicy } from "@/lib/server/emailRetryPolicy";
import {
  TEACHER_HELLO_KEY,
  TEACHER_HELLO_MAX_AGE_MS,
  helloClass,
  teacherHelloEmail,
  teacherHelloSubject,
  type HelloClass,
} from "@/lib/teacherHello";

export const maxDuration = 120;

/** Unsubscribed, or said no to emails at signup. */
const declined = (user: Record<string, any>) => user.unsubscribed === true || user.emailConsent === false;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const db = getAdminDb();
  const now = Date.now();

  const recent = await db.collection("classes").where("createdAt", ">=", new Date(now - TEACHER_HELLO_MAX_AGE_MS).toISOString()).get();
  const uids = [...new Set(recent.docs.map((d) => d.data().teacherUid as string))];

  let due = 0;
  let sent = 0;
  let failed = 0;
  for (const uid of uids) {
    try {
      const owned = await db.collection("classes").where("teacherUid", "==", uid).get();
      const cls = helloClass(owned.docs.map((d) => d.data() as HelloClass), now);
      if (!cls) continue;
      const user = (await db.collection("users").doc(uid).get()).data() ?? {};
      if (user.emailsSent?.includes(TEACHER_HELLO_KEY) || declined(user)) continue;
      const account = await getAdminAuth().getUser(uid);
      if (!account.email || account.disabled || isInternalEmail(account.email)) continue;
      due++;
      if (dry) continue;

      const lang = emailLanguageForUser(user);
      const content = {
        name: cls.ownerName || cls.teacherName, examName: classExamNameById(cls.examId, cls.state, lang),
        school: cls.school, lang,
      };
      const outcome = await sendDurableEmail({
        uid,
        dedupeKey: TEACHER_HELLO_KEY,
        emailKey: TEACHER_HELLO_KEY,
        payload: {
          to: account.email,
          from: johnSender(content.lang),
          replyTo: JOHN_SENDER.replyTo,
          subject: teacherHelloSubject(content),
          html: teacherHelloEmail(content),
          kind: "transactional",
        },
        retryPolicy: makeSnapshotRetryPolicy(user, { expiresAt: Date.parse(cls.createdAt) + TEACHER_HELLO_MAX_AGE_MS }),
        eligible: (current) => !declined(current),
      });
      if (outcome === "sent") sent++;
    } catch (error: any) {
      // The next hourly run tries again, until the class is 48 hours old.
      failed++;
      console.error("[teacher-hello] failed:", uid, error?.message);
      if (error?.name === "QuotaExhaustedError") break;
    }
  }

  if (!dry) {
    await db.doc("globalStats/teacherHello").set({ updatedAt: new Date().toISOString(), lastSent: sent, lastFailed: failed }, { merge: true });
  }
  return NextResponse.json({ dry, due, sent, failed });
}
