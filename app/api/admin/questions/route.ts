import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { buildQuestionHealth } from "@/lib/server/questionHealth";
import { decideHeldReport, parseDecision } from "@/lib/server/heldReportDecision";

// The /admin Questions tab: a log of what the question automation did
// (lib/server/questionHealth.ts). The log changes a few times a day, so it is
// served from the admin cache like the other tabs (it took up to 6 s to build
// on every open).
//
// One thing here is John's to act on (Dec 12 2026): a student report the
// audit could not settle is held with no student email. POST is his decision.

export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { payload, cache, at } = await cachedAdminPayload({
    key: "question-health",
    ttlMs: 5 * 60_000,
    staleMs: 24 * 3_600_000,
    refresh: wantsRefresh(request),
    build: buildQuestionHealth,
  });
  return cachedJson(payload, cache, at);
}

/**
 * John's call on a held report: `{ id, decision, detail? }`, acted on by
 * lib/server/heldReportDecision.ts (the review dashboard's feed uses the same).
 */
export async function POST(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const parsed = parseDecision(await request.json().catch(() => ({})));
  if (!parsed) return NextResponse.json({ error: "id and decision required" }, { status: 400 });
  const { status, body } = await decideHeldReport(getAdminDb(), parsed.id, parsed.decision, parsed.detail);
  return NextResponse.json(body, { status });
}
