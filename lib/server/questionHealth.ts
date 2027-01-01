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
import { buildQuestionSheet, loadSheetDocs, type QuestionSheet } from "@/lib/server/questionSheet";

// The /admin Questions tab (components/admin/QuestionsTab.tsx): a sheet of every
// student report and audit finding (lib/questionSheet.ts) and what the question
// automation did. The daily audit settles flags and student
// reports and fixes findings in PRs that merge themselves, the source triage
// settles changed official pages, the weekly exam upkeep applies dated exam
// changes and yearly reviews. Two things wait for John: a report the audit
// could not settle (Dec 12 2026), and the reply to any student who left an
// email, since nothing is sent without his okay (Dec 30 2026). Both are held
// until he decides (`held`, decision cards from lib/heldReportCard.ts,
// acted on by POST /api/admin/questions or the review dashboard's feed).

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
   * sent: emailed at replyAt. queued: John okayed it and the send is retried at the next daily run.
   * held: waits for John's okay. closed: John closed it with no email.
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
  /** Every student report and audit finding, one row each. */
  sheet: QuestionSheet;
  /** Reports waiting for John's call or his okay on the reply, as decision cards. Oldest first. */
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

/** Only the held reports, as decision cards: what /api/cron/review-dash posts to the review dashboard. */
export async function buildHeldReportFeed(): Promise<{ cards: HeldReportCard[]; generatedAt: string }> {
  const db = getAdminDb();
  const heldSince = new Date(Date.now() - HELD_REPORT_DAYS * DAY).toISOString();
  const [snap, reviews] = await Promise.all([db.collection("questionReports").where("closedAt", ">=", heldSince).get(), loadFlagReviews(db)]);
  return { cards: await heldCards(db, snap.docs, reviews), generatedAt: new Date().toISOString() };
}

export async function buildQuestionHealth(): Promise<QuestionHealthPayload> {
  const db = getAdminDb();
  const [week, flagsDoc, docs, auditSnap, sourcesSnap, reviews] = await Promise.all([
    readHandledWeek(db),
    db.doc("globalStats/questionFlags").get(),
    loadSheetDocs(db),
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

  const held = await heldCards(db, docs.reports, reviews);
  const sheet = await buildQuestionSheet(docs.reports, docs.findings, new Set(held.map((c) => c.id)));
  const open = (list: ReportDoc[]) => list.filter((d) => d.data().status === "open").length;

  const audit = auditSnap.docs[0]?.data();
  const upcoming = (FRESHNESS.events as { exam: string; date: string; what: string; done?: string; recheck?: string }[])
    .filter((e) => !e.done)
    .map(({ exam, date, what, recheck }) => ({ exam, date, what, ...(recheck ? { recheck } : {}) }))
    .sort((a, b) => (a.recheck ?? a.date).localeCompare(b.recheck ?? b.date));

  return {
    lastAudit: audit ? { at: audit.at, checked: audit.checked ?? 0, findings: audit.findings ?? 0, signalsCleared: audit.signalsCleared ?? 0 } : null,
    week,
    inProgress: { findings: open(docs.findings), reports: open(docs.reports), flags: flags.open, sources },
    sheet,
    held,
    upcoming,
    generatedAt: new Date().toISOString(),
  };
}
