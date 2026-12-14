import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { buildHeldReportFeed } from "@/lib/server/questionHealth";
import { decideHeldReport, parseDecision } from "@/lib/server/heldReportDecision";

// The review dashboard's feed of student reports that wait for John (John,
// Dec 14 2026: send them to the review dashboard, laid out so the call is
// clear). The dashboard is a Cloudflare Worker behind Cloudflare Access
// (REVIEW_DASHBOARD_URL in lib/adminTabs.ts, docs/claude/review-dashboard.md);
// it calls this with the shared secret REVIEW_FEED_TOKEN, set on Vercel and as
// a Worker secret. No token set: the feed is off.
//
// GET: { cards: HeldReportCard[] } (lib/heldReportCard.ts), oldest first.
// POST { id, decision, detail? }: John's call, the same as the /admin
// Questions tab (lib/server/heldReportDecision.ts).

export const maxDuration = 60;
export const dynamic = "force-dynamic";

function authorized(req: NextRequest): boolean {
  const secret = process.env.REVIEW_FEED_TOKEN ?? "";
  if (secret.length < 32) return false;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return given.length === want.length && timingSafeEqual(given, want);
}

const deny = () => NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });

export async function GET(req: NextRequest) {
  if (!authorized(req)) return deny();
  return NextResponse.json(await buildHeldReportFeed(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) return deny();
  const parsed = parseDecision(await req.json().catch(() => ({})));
  if (!parsed) return NextResponse.json({ error: "id and decision required" }, { status: 400 });
  const { status, body } = await decideHeldReport(getAdminDb(), parsed.id, parsed.decision, parsed.detail);
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
