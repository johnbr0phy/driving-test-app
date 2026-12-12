import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { buildQuestionHealth } from "@/lib/server/questionHealth";
import { emailReporter } from "@/lib/server/reportReply";
import { isHeldForOwner, OWNER_REPLY_DECISIONS, type OwnerReplyDecision } from "@/lib/reportOutcome";

// The /admin Questions tab: a log of what the question automation did
// (lib/server/questionHealth.ts). The log changes a few times a day, so it is
// served from the admin cache like the other tabs (it took up to 6 s to build
// on every open).
//
// One thing here is John's to act on (Dec 12 2026): a student report the
// audit could not settle is held with no student email. POST picks its reply.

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
 * John's call on a held report: `{ id, decision }`. decision "kept", "right"
 * or "fixed" emails the student that reply now (when they left an address);
 * "none" closes it with no email. Only a report still held can be decided.
 */
export async function POST(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  const id = typeof body.id === "string" ? body.id.slice(0, 200) : "";
  const decision = OWNER_REPLY_DECISIONS.includes(body.decision) ? (body.decision as OwnerReplyDecision) : null;
  if (!id || !/^[A-Za-z0-9_-]+$/.test(id) || !decision) return NextResponse.json({ error: "id and decision required" }, { status: 400 });

  const ref = getAdminDb().doc(`questionReports/${id}`);
  const snap = await ref.get();
  if (!snap.exists) return NextResponse.json({ error: "Report not found" }, { status: 404 });
  if (!isHeldForOwner(snap.data() ?? {})) return NextResponse.json({ error: "This report is already settled" }, { status: 409 });

  await ref.update({ ownerDecision: decision, ownerDecidedAt: new Date().toISOString() });
  if (decision === "none" || !snap.data()?.email) return NextResponse.json({ ok: true, reply: "none" });
  // If this send fails, the daily reply run sends John's pick next time.
  const reply = await emailReporter(await ref.get(), decision);
  return NextResponse.json({ ok: reply === "sent" || reply === "already", reply });
}
