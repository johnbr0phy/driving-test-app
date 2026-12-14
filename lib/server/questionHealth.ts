import { getAdminDb } from "@/lib/firebase-admin";
import FRESHNESS from "@/lib/examFreshness.json";
import EXAM_SOURCES from "@/lib/examSources.json";
import { applyFlagReviews, sourceNeedsPerson, type QuestionFlag, type WatchedSource } from "@/lib/questionQuality";
import type { HandledWeek } from "@/lib/ownerWatch";
import { loadFlagReviews } from "@/lib/server/questionFlagReviews";
import { readHandledWeek } from "@/lib/server/ownerWatch";
import { isHeldForOwner, replyOutcomeOf, type ReplyOutcome } from "@/lib/reportOutcome";
import { HELD_REPORT_DAYS } from "@/lib/server/ownerWatch";
import type { HeldReportCard } from "@/lib/heldReportCard";
import { buildHeldReportCards } from "@/lib/server/heldReportCards";

// The /admin Questions tab (components/admin/QuestionsTab.tsx): a log of what
// the question automation did. The daily audit settles flags and student
// reports and fixes findings in PRs that merge themselves, the source triage
// settles changed official pages, the weekly exam upkeep applies dated exam
// changes and yearly reviews, and every student who left an email is told how
// their report ended. One thing waits for John (Dec 12 2026): a report the
// audit could not settle ("Not confirmed") is held, with no student email,
// until he decides it (`held`, decision cards from lib/heldReportCard.ts,
// acted on by POST /api/admin/questions or the review dashboard's feed).

export interface ClosedFinding {
  examId: string;
  questionId: string;
  verdict: string;
  outcome: "fixed" | "kept" | "gave_up";
  note: string;
  at: string;
}

export interface ClosedReport {
  /** The questionReports doc id, for John's reply on a held report. */
  id: string;
  examId: string;
  questionId: string;
  /** What the student said: the reason they picked and their own words. */
  reason: string;
  note: string;
  /** What the audit found when it checked (its reason, or the fix note). */
  checked: string;
  outcome: ReplyOutcome;
  /**
   * sent: emailed at replyAt. queued: goes out at the next daily reply run (14:20 UTC).
   * held: not confirmed, waits for John's reply. closed: John closed it with no email.
   * no_email: a guest who left no address.
   */
  reply: "sent" | "queued" | "held" | "closed" | "no_email";
  /** The student left an address, so a reply can be sent. */
  hasEmail: boolean;
  /** John picked the reply (or closed it). */
  ownerDecided: boolean;
  replyAt: string | null;
  lang: string;
  at: string;
  /** When the student filed it. */
  createdAt?: string;
}

export interface QuestionHealthPayload {
  lastAudit: { at: string; checked: number; findings: number; signalsCleared: number } | null;
  week: HandledWeek;
  /** Still inside the automatic runs (they settle each within a few days). */
  inProgress: { findings: number; reports: number; flags: number; sources: number };
  findings: ClosedFinding[];
  reports: ClosedReport[];
  /** Reports the audit could not settle, waiting for John to decide, as decision cards. Oldest first. */
  held: HeldReportCard[];
  /** Dated exam changes not done yet: the weekly upkeep takes each when it is due. */
  upcoming: { exam: string; date: string; what: string; recheck?: string }[];
  generatedAt: string;
}

const DAY = 86_400_000;

type ReportDoc = FirebaseFirestore.QueryDocumentSnapshot;

function toReport(d: ReportDoc): ClosedReport {
  const r = d.data();
  const held = isHeldForOwner(r);
  const closed = Boolean(r.ownerDecidedAt) && r.ownerDecision === "none";
  return {
    id: d.id,
    examId: r.examId,
    questionId: r.questionId,
    reason: r.reason,
    note: r.note ?? "",
    checked: r.closedReason ?? "",
    outcome: replyOutcomeOf(r) ?? "kept",
    reply: r.emailedAt ? "sent" : held ? "held" : closed ? "closed" : r.email ? "queued" : "no_email",
    replyAt: r.emailedAt ?? null,
    hasEmail: Boolean(r.email),
    ownerDecided: Boolean(r.ownerDecidedAt),
    lang: r.lang ?? "en",
    at: r.closedAt,
    ...(r.createdAt ? { createdAt: r.createdAt } : {}),
  };
}

const heldCards = (db: FirebaseFirestore.Firestore, docs: ReportDoc[], reviews: Awaited<ReturnType<typeof loadFlagReviews>>) =>
  buildHeldReportCards(
    db,
    docs
      .filter((d) => isHeldForOwner(d.data()))
      .map(toReport)
      .sort((a, b) => a.at.localeCompare(b.at)),
    reviews,
  );

/** Only the held reports, as decision cards: the review dashboard's feed (app/api/review/held-reports). */
export async function buildHeldReportFeed(): Promise<{ cards: HeldReportCard[]; generatedAt: string }> {
  const db = getAdminDb();
  const heldSince = new Date(Date.now() - HELD_REPORT_DAYS * DAY).toISOString();
  const [snap, reviews] = await Promise.all([db.collection("questionReports").where("closedAt", ">=", heldSince).get(), loadFlagReviews(db)]);
  return { cards: await heldCards(db, snap.docs, reviews), generatedAt: new Date().toISOString() };
}

export async function buildQuestionHealth(): Promise<QuestionHealthPayload> {
  const db = getAdminDb();
  const since = new Date(Date.now() - 14 * DAY).toISOString();
  // Held reports stay listed longer than the 14-day log, so none drops out unanswered.
  const heldSince = new Date(Date.now() - HELD_REPORT_DAYS * DAY).toISOString();
  const [week, flagsDoc, openFindings, openReports, closedFindings, closedReports, auditSnap, sourcesSnap, reviews] = await Promise.all([
    readHandledWeek(db),
    db.doc("globalStats/questionFlags").get(),
    db.collection("questionAuditFindings").where("status", "==", "open").select().get(),
    db.collection("questionReports").where("status", "==", "open").select().get(),
    db.collection("questionAuditFindings").where("closedAt", ">=", since).get(),
    db.collection("questionReports").where("closedAt", ">=", heldSince).get(),
    db.collection("questionAudits").orderBy("at", "desc").limit(1).get(),
    db.collection("sourceWatch").select("url", "changed", "changedAt", "failures", "triage").get(),
    loadFlagReviews(db),
  ]);

  const flags = applyFlagReviews((flagsDoc.data()?.flags as QuestionFlag[]) ?? [], reviews);
  const watched = new Set(Object.values(EXAM_SOURCES as Record<string, string[]>).flat());
  const sources = sourcesSnap.docs.filter((d) => {
    const v = d.data();
    const s: WatchedSource = { url: v.url, changed: v.changed === true, changedAt: v.changedAt ?? null, failures: v.failures ?? 0, triage: v.triage ?? null };
    return sourceNeedsPerson(s, watched);
  }).length;

  const findings: ClosedFinding[] = closedFindings.docs
    .map((d) => {
      const f = d.data();
      return {
        examId: f.examId,
        questionId: f.questionId,
        verdict: f.verdict,
        outcome: (f.status === "fixed" ? "fixed" : f.gaveUp ? "gave_up" : "kept") as ClosedFinding["outcome"],
        note: f.closedNote ?? f.reason ?? "",
        at: f.closedAt,
      };
    })
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 100);

  const reports: ClosedReport[] = closedReports.docs
    .filter((d) => (d.data().closedAt ?? "") >= since)
    .map(toReport)
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 100);
  const held = await heldCards(db, closedReports.docs, reviews);

  const audit = auditSnap.docs[0]?.data();
  const upcoming = (FRESHNESS.events as { exam: string; date: string; what: string; done?: string; recheck?: string }[])
    .filter((e) => !e.done)
    .map(({ exam, date, what, recheck }) => ({ exam, date, what, ...(recheck ? { recheck } : {}) }))
    .sort((a, b) => (a.recheck ?? a.date).localeCompare(b.recheck ?? b.date));

  return {
    lastAudit: audit ? { at: audit.at, checked: audit.checked ?? 0, findings: audit.findings ?? 0, signalsCleared: audit.signalsCleared ?? 0 } : null,
    week,
    inProgress: { findings: openFindings.size, reports: openReports.size, flags: flags.open, sources },
    findings,
    reports,
    held,
    upcoming,
    generatedAt: new Date().toISOString(),
  };
}
