import { FieldValue, type Firestore } from "firebase-admin/firestore";
import { HELD_DECISIONS, type HeldDecision } from "@/lib/heldReportCard";
import { isHeldForOwner, replyOutcomeOf, type ReplyOutcome } from "@/lib/reportOutcome";
import { fixMergedAfter, loadQuestionFindings } from "@/lib/server/heldReportCards";
import { buildReporterEmail, emailReporter } from "@/lib/server/reportReply";

// John's call on a held student report (lib/heldReportCard.ts), from the
// /admin Questions tab or the review dashboard. One place, so both act the same.
//
// - kept, right: email the student that reply now (when they left an address).
// - fixed: only once a fix to the question has merged; emails "we fixed it".
// - removed: only when the question left the bank; emails that.
// - none: close it with no email.
// - change, reword: John decided the question should change. The report
//   reopens with no email, and the question's audit finding reopens with his
//   call (ownerAsk) and a fresh 3 attempts, so the next audit fix run makes the
//   change, the second reviewer checks it and it merges like any fix. The
//   merge closes the report "fixed", and it comes back here for John to okay
//   the email (nothing is sent without him, Dec 30 2026).

export interface DecisionResult {
  status: number;
  body: { ok?: boolean; reply?: string; error?: string };
}

const ID_RE = /^[A-Za-z0-9_-]{1,200}$/;
const REPLIES: readonly ReplyOutcome[] = ["fixed", "right", "kept", "removed"];

export function parseDecision(body: unknown): { id: string; decision: HeldDecision; detail: string } | null {
  const b = (body ?? {}) as Record<string, unknown>;
  const id = typeof b.id === "string" ? b.id : "";
  const decision = HELD_DECISIONS.includes(b.decision as HeldDecision) ? (b.decision as HeldDecision) : null;
  const detail = typeof b.detail === "string" ? b.detail.replace(/\s+/g, " ").trim().slice(0, 500) : "";
  if (!ID_RE.test(id) || !decision) return null;
  return { id, decision, detail };
}

/** The email a decision would send, for John to read first. Sends and changes nothing. */
export async function previewReply(db: Firestore, id: string, decision: unknown): Promise<{ status: number; body: { to?: string; subject?: string; html?: string; error?: string } }> {
  const outcome = REPLIES.find((o) => o === decision);
  if (!ID_RE.test(id) || !outcome) return { status: 400, body: { error: "id and decision required" } };
  const r = (await db.doc(`questionReports/${id}`).get()).data();
  if (!r) return { status: 404, body: { error: "Report not found" } };
  if (!r.email) return { status: 409, body: { error: "The student left no email" } };
  const { subject, html } = buildReporterEmail(r, outcome);
  return { status: 200, body: { to: r.email, subject, html } };
}

export async function decideHeldReport(db: Firestore, id: string, decision: HeldDecision, detail = ""): Promise<DecisionResult> {
  const ref = db.doc(`questionReports/${id}`);
  const snap = await ref.get();
  if (!snap.exists) return { status: 404, body: { error: "Report not found" } };
  const r = snap.data() ?? {};
  if (!isHeldForOwner(r)) return { status: 409, body: { error: "This report is already settled" } };
  const now = new Date().toISOString();

  if (decision === "change" || decision === "reword") {
    if (!detail) return { status: 400, body: { error: decision === "change" ? "Say what the answer should be" : "Say how to reword it" } };
    const ownerAsk = { kind: decision, detail, at: now };
    const findings = await db.collection("questionAuditFindings").where("questionId", "==", r.questionId).get();
    const newest = [...findings.docs].sort((a, b) => String(b.data().createdAt ?? "").localeCompare(String(a.data().createdAt ?? "")))[0];
    if (newest) {
      await newest.ref.update({
        status: "open",
        attempts: 0,
        ownerAsk,
        closedAt: FieldValue.delete(),
        closedNote: FieldValue.delete(),
        gaveUp: FieldValue.delete(),
      });
    } else {
      await db.doc(`questionAuditFindings/${r.examId}__${r.questionId}`).set({
        examId: r.examId,
        questionId: r.questionId,
        signalExamId: r.examId,
        verdict: decision === "change" ? "wrong_key" : "unclear",
        confidence: "high",
        reason: `John decided: ${detail}`,
        fix: detail,
        modelAnswer: "",
        trigger: ["owner"],
        runId: "owner",
        status: "open",
        createdAt: now,
        attempts: 0,
        ownerAsk,
      });
    }
    // Open again, so the merged fix closes it "fixed" (lib/server/reportClose.ts). The
    // dashboard question and notice are dropped, so John is asked again to okay that email.
    await ref.update({
      status: "open",
      ownerAsk,
      closedAt: FieldValue.delete(),
      closedReason: FieldValue.delete(),
      replyOutcome: FieldValue.delete(),
      dashQuestionId: FieldValue.delete(),
      dashButtons: FieldValue.delete(),
      ownerNotifiedAt: FieldValue.delete(),
    });
    return { status: 200, body: { ok: true, reply: "after_fix" } };
  }

  const outcome = replyOutcomeOf(r);
  if (decision === "removed" && outcome !== "removed") {
    return { status: 409, body: { error: "This question is still in the bank, so the student can't be told it was removed" } };
  }
  if (decision === "fixed" && outcome !== "fixed") {
    const findings = await loadQuestionFindings(db, [r.questionId]);
    if (!fixMergedAfter(findings.get(r.questionId), r.closedAt ?? "")) {
      return { status: 409, body: { error: "No fix to this question has merged yet, so the student can't be told it's fixed" } };
    }
  }

  await ref.update({ ownerDecision: decision, ownerDecidedAt: now });
  if (decision === "none" || !r.email) return { status: 200, body: { ok: true, reply: "none" } };
  // If this send fails, the daily reply run sends John's pick next time.
  const reply = await emailReporter(await ref.get(), decision);
  return { status: 200, body: { ok: reply === "sent" || reply === "already", reply } };
}
