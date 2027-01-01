import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireAdmin } from "@/lib/server/adminAuth";
import { cachedAdminPayload, cachedJson, wantsRefresh } from "@/lib/server/adminCache";
import { buildQuestionHealth } from "@/lib/server/questionHealth";
import { loadClassBank, wholeQuestion } from "@/lib/server/classQuestions";
import type { Language } from "@/i18n";
import { decideHeldReport, parseDecision, previewReply } from "@/lib/server/heldReportDecision";

// The /admin Questions tab: the sheet of student reports and audit findings
// (lib/server/questionHealth.ts). It changes a few times a day, so it is
// served from the admin cache like the other tabs (it took up to 6 s to build
// on every open).
//
// `?exam=<id>&question=<id>&lang=<code>` returns that one question whole, for
// the sheet's "See question".
//
// No student is emailed without John's okay (Dec 30 2026). `?preview=<report id>&decision=<reply>`
// returns that email word for word, and POST is his decision, which sends it.

export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const preview = request.nextUrl.searchParams.get("preview");
  if (preview !== null) {
    const { status, body } = await previewReply(getAdminDb(), preview, request.nextUrl.searchParams.get("decision"));
    return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  }
  const questionId = request.nextUrl.searchParams.get("question");
  if (questionId !== null) {
    const examId = request.nextUrl.searchParams.get("exam") ?? "";
    const lang = (request.nextUrl.searchParams.get("lang") ?? "en") as Language;
    await loadClassBank(examId);
    const whole = wholeQuestion(examId, questionId, lang === "en" ? undefined : lang) ?? wholeQuestion(examId, questionId);
    const headers = { "Cache-Control": "no-store" };
    return whole ? NextResponse.json(whole, { headers }) : NextResponse.json({ error: "No longer in the bank" }, { status: 404, headers });
  }
  const { payload, cache, at } = await cachedAdminPayload({
    key: "question-sheet",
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
