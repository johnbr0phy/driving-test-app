import type { Firestore, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { classExamInfo } from "@/lib/classes";
import { findingRow, reportRow, sortSheet, type SheetFinding, type SheetRow } from "@/lib/questionSheet";
import { replyOutcomeOf } from "@/lib/reportOutcome";
import { classQuestionLookup, loadClassBank } from "@/lib/server/classQuestions";

// Rows for the /admin Questions sheet (lib/questionSheet.ts): every student
// report and audit finding joined with its question as it stands now. No
// student address leaves the server, only whether there is one.

export interface QuestionSheet {
  reports: SheetRow[];
  findings: SheetRow[];
}

export async function buildQuestionSheet(reports: QueryDocumentSnapshot[], findings: QueryDocumentSnapshot[], waiting: ReadonlySet<string>): Promise<QuestionSheet> {
  const docs = [...reports, ...findings].map((d) => d.data());
  await Promise.all([...new Set(docs.map((r) => r.examId as string))].map((e) => loadClassBank(e)));
  const base = (d: QueryDocumentSnapshot) => {
    const { examId, questionId } = d.data() as { examId: string; questionId: string };
    return { id: d.id, examId, examName: classExamInfo(examId)?.name ?? examId, questionId };
  };
  const question = (d: QueryDocumentSnapshot) => classQuestionLookup(d.data().examId)(d.data().questionId);

  // Newest finding per question. A state version's report can carry another exam id than its finding, so the question id joins them.
  const newest = new Map<string, SheetFinding>();
  for (const d of [...findings].sort((a, b) => String(a.data().createdAt ?? "").localeCompare(String(b.data().createdAt ?? "")))) {
    newest.set(d.data().questionId, d.data() as SheetFinding);
  }

  return {
    reports: sortSheet(
      reports.map((d) => {
        const r = d.data();
        return reportRow(base(d), { ...r, outcome: replyOutcomeOf(r), hasEmail: Boolean(r.email) }, newest.get(r.questionId), question(d));
      }),
      waiting,
    ),
    findings: sortSheet(findings.map((d) => findingRow(base(d), d.data() as SheetFinding, question(d)))),
  };
}

/** Newest first, enough for years at today's pace. */
const SHEET_LIMIT = 500;

export async function loadSheetDocs(db: Firestore) {
  const [reports, findings] = await Promise.all([
    db.collection("questionReports").orderBy("createdAt", "desc").limit(SHEET_LIMIT).get(),
    db.collection("questionAuditFindings").orderBy("createdAt", "desc").limit(SHEET_LIMIT).get(),
  ]);
  return { reports: reports.docs, findings: findings.docs };
}
