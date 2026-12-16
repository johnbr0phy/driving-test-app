import { getAdminDb } from "@/lib/firebase-admin";
import type { ExamCommunityStats } from "@/lib/communityStats";
import { FieldPath } from "firebase-admin/firestore";

// The nightly document contains every exam. Keep the exam id a single field
// segment even when it comes from a query string (dots are literal).
export async function readExamStats(examId?: string) {
  const db = getAdminDb();
  const ref = db.collection("globalStats").doc("examWrongQuestions");
  const fieldMask = examId === undefined
    ? ["available"]
    : ["available", "updatedAt", new FieldPath("exams", examId)];
  const [snap] = await db.getAll(ref, { fieldMask });
  return snap.data();
}

// Topic pages are generated in parallel. Share only the public availability
// list within a worker, never the individual exam results or failed reads.
let listing: { at: number; ids: Promise<string[]> } | undefined;

/**
 * Common Mistakes for the public most-missed pages (lib/topicPages.ts), read
 * from the nightly globalStats/examWrongQuestions doc. Null without a
 * Firestore credential (a local build) or before the exam has the data.
 */
export async function examMostMissed(examId: string): Promise<(ExamCommunityStats & { updatedAt: string | null }) | null> {
  try {
    const data = await readExamStats(examId);
    const stats = data?.exams?.[examId] as ExamCommunityStats | undefined;
    if (!data || !stats || !Array.isArray(stats.questions) || !Array.isArray(data?.available) || !data.available.includes(examId)) return null;
    const updated = data.updatedAt;
    const updatedAt = typeof updated === "string" ? updated.slice(0, 10) : typeof updated?.toDate === "function" ? updated.toDate().toISOString().slice(0, 10) : null;
    return { ...stats, updatedAt };
  } catch {
    return null;
  }
}

/** Exam ids that have Common Mistakes, for the sitemap. */
export async function examsWithMostMissed(): Promise<string[]> {
  const now = Date.now();
  if (!listing || now - listing.at >= 60_000) {
    const ids: Promise<string[]> = readExamStats().then(data => {
      const available = data?.available;
      if (!Array.isArray(available)) {
        if (listing?.ids === ids) listing = undefined;
        return [];
      }
      return available.filter((x): x is string => typeof x === "string");
    }).catch(() => {
      if (listing?.ids === ids) listing = undefined;
      return [];
    });
    listing = { at: now, ids };
  }
  return (await listing.ids).slice();
}
