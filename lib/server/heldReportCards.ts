import type { Firestore } from "firebase-admin/firestore";
import { buildHeldReportCard, type FixNote, type HeldReportCard } from "@/lib/heldReportCard";
import { classExamInfo } from "@/lib/classes";
import { classQuestionLookup, loadClassBank } from "@/lib/server/classQuestions";
import type { FlagReviews } from "@/lib/server/questionFlagReviews";
import type { ClosedReport } from "@/lib/server/questionHealth";

// The cards John decides held student reports from (lib/heldReportCard.ts):
// each held report joined with its question as it stands, the audit's
// finding on that question (what it checked, what every fix run found) and
// the judge's review. Used by the /admin Questions tab and the review
// dashboard sync (lib/server/reviewDash.ts).

interface FindingDoc {
  status?: string;
  verdict?: string;
  reason?: string;
  fix?: string;
  modelAnswer?: string;
  correctAnswer?: string[];
  closedNote?: string;
  closedAt?: string;
  createdAt?: string;
  fixNotes?: FixNote[];
  gaveUp?: boolean;
}

export async function loadQuestionFindings(db: Firestore, questionIds: string[]): Promise<Map<string, FindingDoc[]>> {
  const byQuestion = new Map<string, FindingDoc[]>();
  const ids = [...new Set(questionIds)];
  for (let i = 0; i < ids.length; i += 30) {
    const snap = await db.collection("questionAuditFindings").where("questionId", "in", ids.slice(i, i + 30)).get();
    for (const d of snap.docs) {
      const f = d.data() as FindingDoc & { questionId: string };
      (byQuestion.get(f.questionId) ?? byQuestion.set(f.questionId, []).get(f.questionId)!).push(f);
    }
  }
  for (const list of byQuestion.values()) list.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
  return byQuestion;
}

/** A fix to the question merged after the report was closed: only then is "fixed" a true reply. */
export function fixMergedAfter(findings: FindingDoc[] | undefined, closedAt: string): boolean {
  return (findings ?? []).some((f) => f.status === "fixed" && (f.closedAt ?? "") > closedAt);
}

export async function buildHeldReportCards(db: Firestore, held: (ClosedReport & { createdAt?: string })[], reviews: FlagReviews): Promise<HeldReportCard[]> {
  if (!held.length) return [];
  const findings = await loadQuestionFindings(db, held.map((r) => r.questionId));
  await Promise.all([...new Set(held.map((r) => r.examId))].map((e) => loadClassBank(e)));
  // A guest's report whose question was fixed since: no email to okay and nothing left to decide.
  const waiting = held.filter((r) => r.hasEmail || !fixMergedAfter(findings.get(r.questionId), r.at));
  return waiting.map((r) => {
    const list = findings.get(r.questionId);
    const q = classQuestionLookup(r.examId)(r.questionId);
    return buildHeldReportCard({
      report: r,
      examName: classExamInfo(r.examId)?.name ?? r.examId,
      question: q ? { question: q.question, options: q.options, answer: q.answer, explanation: q.explanation } : undefined,
      finding: list?.[0],
      review: reviews[r.examId]?.[r.questionId],
      fixMerged: fixMergedAfter(list, r.at),
    });
  });
}
