/**
 * Cron: owner digest. Schedule: Mondays 12:10 UTC (vercel.json), after the
 * weekly question audit and that morning's source triage and watchdog.
 *
 * One email to John listing only what needs a person (buildOwnerDigest in
 * lib/ownerWatch.ts): jobs that stopped, open pull requests (new tests), and
 * student reports the audit could not settle, which wait for John before the
 * student is emailed (John, Dec 12 2026). Other question quality is never in
 * it: the audit, source triage and exam upkeep settle it, and the footer only
 * counts what they did. A week with
 * nothing still sends one line, so silence always means the digest itself
 * broke. Above that, a short "Last week" section for information only: sales,
 * variable costs and profit for the last 7 days against the 7 before, and
 * Google clicks (lib/server/weeklyMoney.ts). A part that cannot be read is
 * named as missing and the email still goes. `?dry=1` returns the digest,
 * that section included, without sending.
 */
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { CAMPAIGN_REPLY_TO, verifyCronSecret } from "@/lib/cron-email";
import { buildOwnerDigest } from "@/lib/ownerWatch";
import { readGscTotals, readHandledWeek, readHeldReportCount, readOpenPrs, readWatchdogState } from "@/lib/server/ownerWatch";
import { lastWeekSection } from "@/lib/server/weeklyMoney";
import { readWeeklyMoney } from "@/lib/server/weeklyMoneyRead";
import { sendEmail } from "@/lib/resend";
import { SITE_URL } from "@/lib/siteUrl";

export const maxDuration = 120;

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  const db = getAdminDb();
  const now = Date.now();
  const [handled, prs, watchdog, money, gsc, heldReports] = await Promise.all([
    readHandledWeek(db),
    readOpenPrs(),
    readWatchdogState(db),
    readWeeklyMoney(db, now),
    readGscTotals(db),
    readHeldReportCount(db, now),
  ]);

  let lastWeek: ReturnType<typeof lastWeekSection> | null = null;
  try {
    lastWeek = lastWeekSection(money, gsc, now);
  } catch (e) {
    // The money section is extra: it never stops the digest.
    console.error("[owner-digest] last week section failed:", e);
  }
  const digest = buildOwnerDigest({ now, siteUrl: SITE_URL, prs, jobs: watchdog.problems ?? [], handled, lastWeek, heldReports });
  if (dry) {
    return NextResponse.json({ dry: true, subject: digest.subject, count: digest.count, lastWeek: digest.lastWeek, sections: digest.sections, footer: digest.footer });
  }

  const result = await sendEmail({
    kind: "transactional",
    to: CAMPAIGN_REPLY_TO,
    subject: digest.subject,
    html: digest.html,
    idempotencyKey: `owner-digest-${new Date().toISOString().slice(0, 10)}`,
  });
  if (!result.ok) console.error("[owner-digest] not sent:", result.error);
  console.log(`[owner-digest] ${digest.count} items, sent=${result.ok}`);
  return NextResponse.json({ sent: result.ok, count: digest.count, subject: digest.subject }, { status: result.ok ? 200 : 500 });
}
