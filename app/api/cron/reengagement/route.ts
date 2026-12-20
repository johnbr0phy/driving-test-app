/**
 * Cron: Re-engagement
 * Schedule: daily at 09:00 UTC (vercel.json)
 *
 * Sends to users who:
 * - Signed up 7+ days ago
 * - Have completed at least 1 test
 * - Haven't tested in 5+ days, but were active within 30 days
 * - Haven't received this email yet
 * - Haven't received any other cron email in the last 24 hours
 */

import { NextRequest, NextResponse } from "next/server";
import { makeSnapshotRetryPolicy } from "@/lib/server/emailRetryPolicy";
import {
  buildAuthMap,
  getEligibleUsers,
  processBatch,
  verifyCronSecret,
  emailedRecently,
  notSentAndNotRecent,
} from "@/lib/cron-email";
import { withStudyContext } from "@/lib/email-lifecycle";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { emailLanguageForUser } from "@/lib/emailLanguage";
import { reminderInbox } from "@/lib/reminderEmailCopy";
import { EMAIL_TEMPLATES } from "@/lib/email-templates";

const EMAIL_KEY = "reengagement";
const INCLUDE_LEGACY = process.env.INCLUDE_LEGACY_CONSENT === "true";
const MAX_STALE_MS = 30 * 24 * 60 * 60 * 1000;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const fiveDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000);
    const authMap = await buildAuthMap();
    // Win-back: exempt from the three-day rule, bounded at 30 days instead.
    const canEmail = notSentAndNotRecent(EMAIL_KEY);
    // A completed test can move the activity date later. Check the 30-day
    // limit on the full record, but skip accounts already too recent.
    const users = await getEligibleUsers(authMap, INCLUDE_LEGACY, true, (u) =>
      canEmail(u) && u.creationTime <= sevenDaysAgo && u.lastActiveAt <= fiveDaysAgo);

    const contextualUsers = users.flatMap((user) => {
      const scoped = withStudyContext(user);
      return scoped ? [scoped] : [];
    });
    const matches = (u: (typeof users)[number]) => {
      // Rebinding context must not activate an unapproved V2 campaign audience.
      if (EXAMS_V2.some(exam => exam.id === u.examId)) return false;
      if (emailedRecently(u)) return false;      // frequency cap
      if (u.creationTime > sevenDaysAgo) return false;       // too new
      if (u.completedTests.length === 0) return false;       // never tested
      if (u.emailsSent.includes(EMAIL_KEY)) return false;    // already sent

      // Find the most recent test completion date
      const lastTestDate = u.completedTests.reduce(
        (latest: Date | null, test: any) => {
          const d = test?.completedAt ? new Date(test.completedAt) : null;
          if (!d) return latest;
          return !latest || d > latest ? d : latest;
        },
        null
      );

      // Must not have tested in the last 5 days
      if (!lastTestDate || lastTestDate > fiveDaysAgo || u.lastActiveAt > fiveDaysAgo) return false;

      // ...but must not be long gone either. Past a month, "your test is coming
      // up" is talking to someone who already sat it.
      if (u.lastActiveAt.getTime() < Date.now() - MAX_STALE_MS) return false;

      return true;
    };
    const eligible = contextualUsers.filter(matches);

    const result = await processBatch({
      label: "reengagement",
      emailKey: EMAIL_KEY,
      subject: (u) => reminderInbox(EMAIL_KEY, u.voice, emailLanguageForUser(u.raw)).subject,
      template: (u) => EMAIL_TEMPLATES.reengagement(u.voice, emailLanguageForUser(u.raw)),
      users: eligible,
      retryPolicy: (u) => makeSnapshotRetryPolicy(u.raw, { expiresAt: u.lastActiveAt.getTime() + MAX_STALE_MS }),
      eligible: (fresh, user) => {
        const scoped = withStudyContext({ ...user, raw: fresh, subscription: fresh.subscription ?? {}, emailsSent: Array.isArray(fresh.emailsSent) ? fresh.emailsSent : [],
          lastActiveAt: new Date(Math.max(user.lastActiveAt.getTime(), Date.parse(fresh.lastUpdated) || 0)),
        });
        return !!scoped && scoped.examId === user.examId &&
          scoped.lastUpdated?.getTime() === user.lastUpdated?.getTime() && matches(scoped);
      },
    });

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("[reengagement] Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
