/**
 * Cron: John's review dashboard and the student reports that wait for him.
 * Schedule: hourly at :35 (vercel.json).
 *
 * Each held report (the audit could not settle it, so no student email goes
 * out until John decides) goes to the review dashboard as one question, laid
 * out as John asked on Dec 14 2026: question, answer, what the student said,
 * what the audit found, what is still unclear, and the choices
 * (lib/reviewDashQuestion.ts). His answer there is acted on here, the same as
 * a pick on the /admin Ops tab (decideHeldReport()). See
 * lib/server/reviewDash.ts and docs/claude/review-dashboard.md.
 *
 * Off until REVIEW_DASH_CLIENT_ID and REVIEW_DASH_CLIENT_SECRET are set.
 * `?dry=1` reads the dashboard and counts, and sends or changes nothing.
 */
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { verifyCronSecret } from "@/lib/cron-email";
import { buildHeldReportFeed } from "@/lib/server/questionHealth";
import { dashClient, dashConfigured, syncHeldReportsToDash } from "@/lib/server/reviewDash";

export const maxDuration = 120;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!verifyCronSecret(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!dashConfigured()) return NextResponse.json({ configured: false });
  const dry = req.nextUrl.searchParams.get("dry") === "1";
  try {
    const { cards } = await buildHeldReportFeed();
    const result = await syncHeldReportsToDash(getAdminDb(), dashClient(), cards, { dry });
    if (result.errors.length) console.error("[review-dash]", result.errors.slice(0, 5));
    console.log(`[review-dash] held ${cards.length}: posted ${result.posted}, answered ${result.answered}, asked again ${result.problems}, closed ${result.closed}`);
    return NextResponse.json({ configured: true, dry, held: cards.length, ...result, errors: result.errors.length });
  } catch (e) {
    console.error("[review-dash] failed:", e);
    return NextResponse.json({ configured: true, error: "sync failed" }, { status: 500 });
  }
}
