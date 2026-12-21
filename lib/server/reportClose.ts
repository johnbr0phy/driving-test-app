import type { Firestore } from "firebase-admin/firestore";

// Closes the open "Report this question" reports on one question and records
// the reply the student should get. Inconclusive reports wait for John. The
// question audit (scripts/question-audit.ts) judges each one, and this is how
// its decision reaches the report. The email itself goes out from
// /api/cron/report-replies (Vercel has the Resend key; the audit runs in
// GitHub Actions), once per report through emailReporter().
//
// - fixed: the question was changed. Reply "you were right, we fixed it".
// - right: the audit checked the question against its sources and the key
//   stands. Reply with the answer and its explanation.
// - kept: the audit could not settle a doubt and kept the question as it is.
// - removed: the question left the bank.
// Only replyDueOutcome() can release a reply. A kept report starts on hold.

import type { ReplyOutcome } from "@/lib/reportOutcome";
export type { ReplyOutcome };

/** The same decision for a saved review and a verdict from this run. */
export async function closeReviewedReports(
  db: Firestore,
  questionId: string,
  review: { verdict: string; confidence: string; reason: string },
  reviewedBefore: string,
): Promise<number> {
  if (review.verdict === "ok") {
    return closeQuestionReports(db, questionId, "dismissed", "right",
      review.reason || "Checked against the sources: the key is right.", reviewedBefore);
  }
  if (review.confidence === "low") {
    return closeQuestionReports(db, questionId, "dismissed", "kept",
      review.reason || "The audit could not confirm the answer. Awaiting a decision.", reviewedBefore);
  }
  // A finding needs a source review or a merged correction first.
  return 0;
}

export async function closeQuestionReports(
  db: Firestore,
  questionId: string,
  status: "fixed" | "dismissed",
  reply: ReplyOutcome,
  reason: string,
  reviewedBefore?: string,
): Promise<number> {
  const snap = await db.collection("questionReports").where("questionId", "==", questionId).get();
  const open = snap.docs.filter((d) => {
    const report = d.data();
    if (report.status !== "open") return false;
    // A verdict cannot settle a later report or override a requested change.
    return reviewedBefore === undefined || (!report.ownerAsk && (report.createdAt ?? "") < reviewedBefore);
  });
  if (!open.length) return 0;
  const closedAt = new Date().toISOString();
  const batch = db.batch();
  for (const d of open) {
    batch.update(d.ref, { status, closedAt, closedReason: reason.slice(0, 300), replyOutcome: reply });
  }
  await batch.commit();
  return open.length;
}
