/**
 * Cron: replies to "Report this question". Schedule: daily 14:20 UTC
 * (vercel.json), after the morning question audit has judged the day's reports.
 *
 * The audit closes each report itself (lib/server/reportClose.ts) and records
 * the reply (lib/reportOutcome.ts): fixed, right, kept or removed. Every
 * closed report gets one, once, at the account email or the email a guest
 * left (emailReporter in lib/server/reportReply.ts, in the language they
 * reported in). Only a report with no email gets nothing. Transactional: they asked us,
 * so it is not a campaign and does not count in CAMPAIGN_CRON_COUNT.
 *
 * Except "kept" ("Not confirmed", including low-confidence doubts). Since John,
 * Dec 12 2026, those are held: no student email until John picks a reply, on
 * his review dashboard (/api/cron/review-dash posts each one there) or the
 * /admin Questions tab (POST /api/admin/questions). This run emails John
 * once about each newly held report (heldReportsEmail in lib/ownerWatch.ts,
 * ownerNotifiedAt on the report), and the Monday digest counts what still waits.
 * `?dry=1` lists what it would send.
 */
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { CAMPAIGN_REPLY_TO, verifyCronSecret } from "@/lib/cron-email";
import { emailReporter } from "@/lib/server/reportReply";
import { isHeldForOwner, replyDueOutcome } from "@/lib/reportOutcome";
import { heldReportsEmail } from "@/lib/ownerWatch";
import { REPORT_REASONS } from "@/lib/questionQuality";
import { sendEmail } from "@/lib/resend";
import { SITE_URL } from "@/lib/siteUrl";
import { REVIEW_DASHBOARD_URL } from "@/lib/adminTabs";
import { dashConfigured } from "@/lib/server/reviewDash";

export const maxDuration = 120;

/** Replies are sent for reports closed this recently; older ones are left alone. */
const WINDOW_DAYS = 14;
const MAX_SENDS = 200;

const REASON_LABEL: Record<string, string> = Object.fromEntries(REPORT_REASONS.map((r) => [r.value, r.label]));

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const db = getAdminDb();
  const since = new Date(Date.now() - WINDOW_DAYS * 86_400_000).toISOString();
  const snap = await db.collection("questionReports").where("closedAt", ">=", since).get();
  const due = snap.docs.filter((d) => {
    const r = d.data();
    return replyDueOutcome(r) && r.email && !r.emailedAt;
  });
  const held = snap.docs.filter((d) => isHeldForOwner(d.data()));
  const newlyHeld = held.filter((d) => !d.data().ownerNotifiedAt);
  if (dry) {
    return NextResponse.json({
      dry: true,
      due: due.length,
      held: held.length,
      newlyHeld: newlyHeld.length,
      sample: due.slice(0, 20).map((d) => ({ id: d.id, examId: d.data().examId, questionId: d.data().questionId, outcome: replyDueOutcome(d.data()) })),
    });
  }

  const counts: Record<string, number> = {};
  for (const d of due.slice(0, MAX_SENDS)) {
    const res = await emailReporter(d, replyDueOutcome(d.data())!);
    counts[res] = (counts[res] ?? 0) + 1;
  }

  // Flag newly held reports to John, once each. Nothing goes to the student.
  let ownerNotified = 0;
  const notice = heldReportsEmail(
    newlyHeld.map((d) => {
      const r = d.data();
      return { examId: r.examId ?? "", questionId: r.questionId ?? "", reason: REASON_LABEL[r.reason] ?? r.reason ?? "", note: r.note ?? "", hasEmail: Boolean(r.email) };
    }),
    SITE_URL,
    dashConfigured() ? REVIEW_DASHBOARD_URL : undefined,
  );
  if (notice) {
    const now = new Date().toISOString();
    const result = await sendEmail({
      kind: "transactional",
      to: CAMPAIGN_REPLY_TO,
      subject: notice.subject,
      html: notice.html,
      idempotencyKey: `held-reports-${now.slice(0, 10)}-${newlyHeld.map((d) => d.id).sort().join(",").slice(0, 200)}`,
    });
    if (result.ok) {
      await Promise.all(newlyHeld.map((d) => d.ref.update({ ownerNotifiedAt: now })));
      ownerNotified = newlyHeld.length;
    } else {
      console.error("[report-replies] held reports notice not sent:", result.error);
    }
  }
  console.log(`[report-replies] ${due.length} due, ${held.length} held for John (${ownerNotified} newly flagged)`, counts);
  return NextResponse.json({ due: due.length, held: held.length, ownerNotified, ...counts });
}
