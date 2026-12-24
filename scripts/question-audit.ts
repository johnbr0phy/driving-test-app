/**
 * Weekly question audit: Claude re-answers questions without seeing the key,
 * then checks every disagreement (and every reported or flagged question)
 * against the key, the explanation and the exam's sources.md.
 *
 *   python3 -I tools/check_banks.py --export /tmp/questions.json
 *   npx tsx scripts/question-audit.ts --index /tmp/questions.json [--sweep 300] [--out audits] [--dry-run]
 *
 * The queue, worst first:
 *   1. open "Report this question" reports (questionReports)
 *   2. the nightly statistical flags (globalStats/questionFlags)
 *   3. time-sensitive questions in exams with a dated change due within 60
 *      days (lib/examFreshness.json) or a changed official page (sourceWatch)
 *   4. a random sweep of --sweep questions not audited in the last 90 days
 *      (the Action passes 1,000; the Monday budget decides how many are reached)
 * Without FIREBASE_SERVICE_ACCOUNT_KEY only steps 3 (registry part) and 4 run.
 * --signals runs steps 1 and 2 only: the daily run, so a new flag or report is
 * checked the morning after it appears instead of the next Monday.
 *
 * Every flagged or reported question the judge rules on gets a review in
 * questionFlagReviews/{examId} (verdict, reason, answers at the time). A flag
 * reviewed "ok" is cleared on /admin and not sent again until its answers
 * double or 180 days pass (reviewFresh in lib/questionQuality.ts). A verdict
 * too unsure to be a finding keeps the question as it is. A question with an
 * open finding is not judged again.
 *
 * Only an "ok" verdict immediately queues a "right" reply. Low-confidence
 * doubts wait for an owner decision. A confirmed finding closes when the
 * fix merges (--resolve) with a "fixed" reply, or a
 * "right" reply when the fix run checked the source and kept the key
 * (lib/server/reportClose.ts; /api/cron/report-replies sends the emails).
 * Findings the fix run did not settle are carried into the next run's report
 * (attempts on the finding doc); after MAX_ATTEMPTS they are closed with the
 * question kept as it is.
 *
 * Writes audits/<date>.json and audits/<date>.md (the PR body the GitHub
 * Action uses), and in Firestore questionAudits/{runId}, one
 * questionAuditFindings/{exam__id} per confirmed problem (shown on the /admin
 * Questions tab) and questionAuditLog/{examId} (when each question was last
 * audited). A finding someone dismissed is not raised again unless the
 * verdict changes. The audit never edits a bank: the Action hands the
 * findings to Claude Code, which fixes the sources and opens a PR for review.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { AiSession } from "@/lib/server/ai";
import { AiUnavailable } from "@/lib/ai/budget";
import { ALL_EXAMS } from "@/lib/exams";
import { nationalQuestionId } from "@/lib/stateUniversal";
import FRESHNESS from "@/lib/examFreshness.json";
import { SIGN_BY_QUESTION_ID, SIGN_DESCRIPTIONS } from "@/lib/signImages";
import { reviewFresh, type FlagReview } from "@/lib/questionQuality";
import { closeReviewedReports } from "@/lib/server/reportClose";
import { NOT_IN_BANK_REASON } from "@/lib/reportOutcome";
import { HAIKU_PRICES, PRICES } from "@/lib/apiBudget";
import { gaveUpNote, parseResolutions, toFixNote, withFixNote } from "@/lib/auditFixNotes";

const MODEL = "claude-opus-5-5";
// The blind first pass: most questions just agree with the key, so the small model does it.
const BLIND_MODEL = "claude-haiku-5-5";
const RECENT_DAYS = 90;
const LETTERS = "ABCDEF";
/** A finding the fix run could not settle this many times is closed, question kept as it is. */
const MAX_ATTEMPTS = 3;

// ── Arguments ───────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const arg = (name: string, fallback?: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const INDEX = arg("index", "/tmp/questions.json")!;
const SWEEP = parseInt(arg("sweep", "300")!, 10);
const MAX_FLAGS = parseInt(arg("flags", "150")!, 10);
const MAX_FRESH = parseInt(arg("fresh", "60")!, 10);
const OUT = arg("out", "audits")!;
const DRY = args.includes("--dry-run");
// Reports and statistical flags only: no freshness checks, no sweep.
const SIGNALS = args.includes("--signals");
// Writes the findings still open in Firestore to the report files and the log, without calling Claude.
const EXPORT_OPEN = args.includes("--export-open");
const RESOLVE = arg("resolve");
// Records what a fix run found on each finding it worked on (resolutions file), merged or not.
const NOTES = arg("notes");

// ── The question index (tools/check_banks.py --export) ──────────────────────
interface IndexQuestion {
  id: string;
  engine: "v1" | "v2";
  exam?: string;
  file: string;
  category: string;
  format?: string;
  stem: string;
  passage?: string;
  /** v2: the alt text of the figure shown with the question. */
  figure?: string;
  options: string[];
  key: number[] | string[] | null;
  explanation: string;
}

const index: IndexQuestion[] = RESOLVE || NOTES ? [] : JSON.parse(readFileSync(INDEX, "utf-8"));
const prefixes = ALL_EXAMS.filter((e) => e.questionIdPrefix)
  .map((e) => ({ id: e.id, prefix: e.questionIdPrefix }))
  .sort((a, b) => b.prefix.length - a.prefix.length);
function examOf(q: IndexQuestion): string {
  if (q.engine === "v2") return q.exam!;
  if (q.file === "data/questions.json") return "dmv";
  return prefixes.find((p) => q.id.startsWith(p.prefix))?.id ?? q.file.replace(/^data\/|-questions\.json$/g, "");
}
const byKey = new Map<string, IndexQuestion & { examId: string }>();
for (const q of index) byKey.set(`${examOf(q)}|${q.id}`, { ...q, examId: examOf(q) });
// v1 ids are unique across banks; reports from a state version name the family or the variant.
const byId = new Map<string, IndexQuestion & { examId: string }>();
for (const q of byKey.values()) if (!byId.has(q.id)) byId.set(q.id, q);
/** A question a state version lists by ID lives in its family's national bank (lib/stateUniversal.ts). */
function nationalId(id: string): string | null {
  const exam = ALL_EXAMS.find((e) => e.stateBank && id.startsWith(e.questionIdPrefix));
  const family = exam && ALL_EXAMS.find((e) => e.id === exam.variantOf);
  return family ? nationalQuestionId(id, { state: exam.questionIdPrefix, national: family.questionIdPrefix }) : null;
}
const find = (examId: string, id: string) => byKey.get(`${examId}|${id}`) ?? byId.get(id) ?? byId.get(nationalId(id) ?? "");

/** Formats the blind pass can grade: one or more option picks. */
const choiceFormat = (q: IndexQuestion) => q.engine === "v1" || q.format === "single" || q.format === "multi";

// ── Sources (tools/**/<exam>/sources.md) ────────────────────────────────────
const sourcesFor = (() => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(dir, e.name));
      else if (e.name === "sources.md") files.push(join(dir, e.name));
    }
  };
  walk("tools");
  const map = new Map<string, string>();
  for (const f of files) map.set(f.split("/").slice(-2)[0], f);
  return (examId: string): string => {
    const f = map.get(examId);
    if (!f) return "";
    const text = readFileSync(f, "utf-8");
    return text.length > 8000 ? `${text.slice(0, 8000)}\n[truncated]` : text;
  };
})();

// Facts that go out of date: years, money, limits, "currently", officeholders.
const VOLATILE = /\b(19|20)\d{2}\b|\$|£|€|₹|\bfee\b|\bcurrent(ly)?\b|\bas of\b|\blimit\b|\bpenalt|\bfine[sd]?\b|\bminister\b|\bpresident\b|\bpercent\b|%/i;

async function main() {
// ── Firestore (optional) ────────────────────────────────────────────────────
type Db = import("firebase-admin/firestore").Firestore;
let db: Db | null = null;
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  const { getAdminDb } = await import("@/lib/firebase-admin");
  db = getAdminDb();
}

interface QueueItem {
  q: IndexQuestion & { examId: string };
  trigger: Set<string>;
  notes: string[];
  /** The exam id the flag or report was filed under (where its pick counts and review live). */
  signalExamId?: string;
  /** Answers the question had when a statistical flag sent it here. */
  n?: number;
}
const queue = new Map<string, QueueItem>();
function enqueue(q: (IndexQuestion & { examId: string }) | undefined, trigger: string, note?: string, signal?: { examId: string; n?: number }) {
  if (!q) return;
  const key = `${q.examId}|${q.id}`;
  const item: QueueItem = queue.get(key) ?? { q, trigger: new Set<string>(), notes: [] };
  item.trigger.add(trigger);
  if (note) item.notes.push(note);
  if (signal) {
    item.signalExamId ??= signal.examId;
    item.n = Math.max(item.n ?? 0, signal.n ?? 0);
  }
  queue.set(key, item);
}

const today = new Date().toISOString().slice(0, 10);

// Keeps what the fix run found on each finding in the resolutions file
// (lib/auditFixNotes.ts), whether or not its PR merges, so a finding the
// audit later gives up on reaches John with what was checked.
if (NOTES) {
  if (!db) throw new Error("--notes needs FIREBASE_SERVICE_ACCOUNT_KEY");
  const rows = parseResolutions(JSON.parse(readFileSync(NOTES, "utf-8")));
  const at = new Date().toISOString();
  let n = 0;
  for (const r of rows) {
    const ref = db.collection("questionAuditFindings").doc(r.id);
    const snap = await ref.get();
    if (!snap.exists) continue;
    await ref.update({ fixNotes: withFixNote(snap.data()!.fixNotes, toFixNote(r, at, process.env.GITHUB_RUN_ID)) });
    n++;
  }
  console.log(`[audit] recorded ${n} fix notes from ${NOTES}`);
  return;
}

// Closes findings from a reviewed file ([{ id, status: "fixed" | "dismissed" | "unsettled", note }]), the same
// write as the Fixed and Not a problem buttons on /admin. Run when the fixes reach main. unsettled entries stay open.
if (RESOLVE) {
  if (!db) throw new Error("--resolve needs FIREBASE_SERVICE_ACCOUNT_KEY");
  const rows = parseResolutions(JSON.parse(readFileSync(RESOLVE, "utf-8")));
  const closedAt = new Date().toISOString();
  let n = 0;
  for (const r of rows) {
    if (r.status === "unsettled") continue;
    const ref = db.collection("questionAuditFindings").doc(r.id);
    const snap = await ref.get();
    if (!snap.exists) {
      console.log(`[audit] ${r.id}: no such finding, skipped`);
      continue;
    }
    // John decided this question should change (lib/server/heldReportDecision.ts): only a fix settles it.
    if (r.status === "dismissed" && snap.data()!.ownerAsk) {
      console.log(`[audit] ${r.id}: John asked for a change, so a dismissal leaves it open`);
      continue;
    }
    await ref.update({ status: r.status, closedAt, closedNote: r.note ?? "" });
    if (r.status === "fixed") {
      // The pick counts describe the old key or wording: start them again, and close the reports it answers.
      const f = snap.data()!;
      const { resetQuestionSignals } = await import("@/lib/server/questionFlagReviews");
      await resetQuestionSignals(db, f.signalExamId || f.examId, f.questionId);
      const { closeQuestionReports } = await import("@/lib/server/reportClose");
      await closeQuestionReports(db, f.questionId, "fixed", "fixed", r.note ?? "Fixed by the question audit.");
    } else {
      const f = snap.data()!;
      const { clearQuestionReview } = await import("@/lib/server/questionFlagReviews");
      await clearQuestionReview(db, f.signalExamId || f.examId, f.questionId, r.note || "Checked in review: not a problem.");
      // Checked against the official source and kept: the reporter hears why the answer stands.
      const { closeQuestionReports } = await import("@/lib/server/reportClose");
      await closeQuestionReports(db, f.questionId, "dismissed", "right", r.note || "Checked against the official source: the key is right.");
    }
    n++;
  }
  console.log(`[audit] closed ${n} of ${rows.length} findings from ${RESOLVE}`);
  return;
}

if (EXPORT_OPEN) {
  if (!db) throw new Error("--export-open needs FIREBASE_SERVICE_ACCOUNT_KEY");
  const snap = await db.collection("questionAuditFindings").where("status", "==", "open").get();
  const open = snap.docs.map((d) => {
    const f = d.data();
    const q = find(f.examId, f.questionId);
    return { ...f, file: q?.file ?? "", question: q ? render(q, true) : "(not in the index)" };
  });
  const text = [
    `# Open question audit findings ${today}`,
    "",
    `${open.length} open.`,
    "",
    ...open.flatMap((f: Record<string, unknown>) => [
      `## ${String(f.verdict).replace("_", " ")}: ${f.examId} ${f.questionId} (${f.confidence})`,
      "",
      `- File: \`${f.file}\``,
      `- Run: ${f.runId}; why it was checked: ${(f.trigger as string[] | undefined)?.join(", ") ?? ""}; blind answer: ${f.modelAnswer || "n/a"}`,
      `- Finding: ${f.reason}`,
      `- Fix: ${f.fix || "(none given)"}`,
      "",
      "```",
      String(f.question),
      "```",
      "",
    ]),
  ].join("\n");
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}/${today}-open.json`, JSON.stringify(open, null, 1) + "\n");
  writeFileSync(`${OUT}/${today}-open.md`, text + "\n");
  console.log(text);
  return;
}

const reviewCutoff = new Date().toISOString();
const recentCutoff = new Date(Date.now() - RECENT_DAYS * 86_400_000).toISOString();
const auditedAt = new Map<string, string>();
const openFindings = new Map<string, { status: string; verdict: string; ownerAsk?: boolean }>();
const reviews = new Map<string, FlagReview>();
/** Findings an earlier run raised and no fix settled: handed to the fix step again. */
const carried: Record<string, unknown>[] = [];

if (db) {
  const [reports, flagsDoc, log, findings, sources, reviewDocs] = await Promise.all([
    db.collection("questionReports").where("status", "==", "open").limit(500).get(),
    db.doc("globalStats/questionFlags").get(),
    db.collection("questionAuditLog").get(),
    db.collection("questionAuditFindings").get(),
    db.collection("sourceWatch").where("changed", "==", true).select("exams").get(),
    db.collection("questionFlagReviews").get(),
  ]);
  for (const d of reviewDocs.docs) for (const [id, r] of Object.entries(d.data())) reviews.set(`${d.id}|${id}`, r as FlagReview);
  // A question whose finding is still open is waiting for its fix, not for another opinion.
  const awaitingFix = (q: { examId: string; id: string } | undefined) => !!q && openFindings.get(`${q.examId}__${q.id}`)?.status === "open";
  for (const d of log.docs) for (const [id, at] of Object.entries(d.data())) auditedAt.set(`${d.id}|${id}`, at as string);
  for (const d of findings.docs) openFindings.set(d.id, { status: d.data().status, verdict: d.data().verdict, ownerAsk: !!d.data().ownerAsk });
  const { closeQuestionReports } = await import("@/lib/server/reportClose");
  // Open findings no fix settled: retried by the next fix run, then closed with the question kept.
  for (const d of findings.docs) {
    const f = d.data();
    if (f.status !== "open") continue;
    const attempts = (f.attempts as number | undefined) ?? 1;
    if (attempts >= MAX_ATTEMPTS) {
      if (DRY) continue;
      const note = gaveUpNote(attempts, f.fixNotes);
      await d.ref.update({ status: "dismissed", closedAt: new Date().toISOString(), closedNote: note, gaveUp: true });
      const { clearQuestionReview } = await import("@/lib/server/questionFlagReviews");
      await clearQuestionReview(db, f.signalExamId || f.examId, f.questionId, note);
      // Unsure either way, so the reply says it stays for now, not that the key is right.
      await closeQuestionReports(db, f.questionId, "dismissed", "kept", note);
      openFindings.set(d.id, { status: "dismissed", verdict: f.verdict });
      continue;
    }
    const q = find(f.examId, f.questionId);
    carried.push({ ...f, id: d.id, attempts, file: q?.file ?? "", question: q ? render(q, true) : "(not in the index)" });
  }
  for (const d of reports.docs) {
    const r = d.data();
    const q = find(r.examId, r.questionId);
    if (!q) {
      // The question left the bank (rewritten or retired): nothing to judge or reply about.
      if (!DRY) await d.ref.update({ status: "dismissed", closedAt: new Date().toISOString(), closedReason: NOT_IN_BANK_REASON, replyOutcome: "removed" });
      continue;
    }
    // John decided it should change: it waits for that fix to merge, not for another verdict.
    if (r.ownerAsk) continue;
    if (awaitingFix(q)) continue;
    // Judged since it was made (a report filed before this change, or one the
    // judge saw with another report): close it on that verdict now.
    const review = reviews.get(`${r.examId}|${r.questionId}`);
    if (review && review.at > (r.createdAt ?? "")) {
      if (!DRY) await closeReviewedReports(db, r.questionId, review, review.at);
      continue;
    }
    enqueue(q, "report", `A student reported: ${r.reason}${r.note ? `: "${r.note}"` : ""}`, { examId: r.examId });
  }
  for (const f of (flagsDoc.data()?.flags ?? []).slice(0, MAX_FLAGS)) {
    if (!f.kinds.some((k: string) => k === "keySuspect" || k === "splitAnswer")) continue;
    const q = find(f.examId, f.questionId);
    if (awaitingFix(q) || reviewFresh(reviews.get(`${f.examId}|${f.questionId}`), f.n)) continue;
    enqueue(
      q,
      "stats",
      `Answer statistics: ${f.n} answers, ${f.correctPct}% correct${f.strongCorrectPct !== null ? `, ${f.strongCorrectPct}% among strong students` : ""}${f.topWrong !== null ? `; option ${LETTERS[f.topWrong]} (bank order) is the most picked wrong answer at ${f.topWrongPct}%` : ""}. Flags: ${f.kinds.join(", ")}. A hard question also looks like this, so the statistics alone do not show the key is wrong.`,
      { examId: f.examId, n: f.n },
    );
  }
  const changedExams = new Set(SIGNALS ? [] : sources.docs.flatMap((d) => (d.data().exams as string[]) ?? []));
  for (const exam of changedExams) addFresh(exam, "source", "An official source page for this exam changed recently; check the question is still correct.");
}

// Dated changes due within 60 days, or already past and not marked done.
const soon = new Date(Date.now() + 60 * 86_400_000).toISOString().slice(0, 10);
for (const e of FRESHNESS.events as { exam: string; date: string; done?: string; what: string }[]) {
  if (!SIGNALS && !e.done && e.date <= soon) addFresh(e.exam, "freshness", `Upcoming or past change to the real exam (${e.date}): ${e.what}`);
}
function addFresh(examId: string, trigger: string, note: string) {
  const items = [...byKey.values()].filter((q) => q.examId === examId && VOLATILE.test(`${q.stem} ${q.options.join(" ")} ${q.explanation}`));
  for (const q of items.slice(0, Math.ceil(MAX_FRESH / 4))) enqueue(q, trigger, note);
}

// Random sweep, stable per day, skipping anything audited recently.
const pool = [...byKey.values()].filter((q) => choiceFormat(q) && !queue.has(`${q.examId}|${q.id}`) && (auditedAt.get(`${q.examId}|${q.id}`) ?? "") < recentCutoff);
const seeded = (s: string) => createHash("sha1").update(`${today}:${s}`).digest("hex");
pool.sort((a, b) => seeded(a.id).localeCompare(seeded(b.id)));
for (const q of pool.slice(0, SIGNALS ? 0 : SWEEP)) enqueue(q, "sweep");

console.log(`[audit] ${index.length} questions indexed, ${queue.size} queued (${[...queue.values()].filter((i) => !i.trigger.has("sweep")).length} from reports, stats and freshness)`);
if (!queue.size && !carried.length && !DRY) {
  console.log("[audit] nothing new to check");
  return;
}
if (DRY) {
  for (const i of [...queue.values()].slice(0, 20)) console.log(`  ${i.q.examId} ${i.q.id} [${[...i.trigger].join(",")}]`);
  return;
}

// ── Claude ──────────────────────────────────────────────────────────────────


// ── API budget (lib/apiBudget.ts) ───────────────────────────────────────────
// Reports, flags and freshness are queued before the sweep, so they get the budget first.
const { getAdminDb } = await import("@/lib/firebase-admin");
const RUN_CAP_USD = SIGNALS ? 2 : 8;
/** The workflow's per-run caps for the fix and verify steps (api-budget.ts check question-audit 5, then 2). */
const FIX_RUN_CAP_USD = 5;
const VERIFY_RUN_CAP_USD = 2;
/** Below this a fix run cannot do real work and have it reviewed, so it does not use up an attempt. */
const FIX_MIN_USD = 3;
const ai = new AiSession(db ?? getAdminDb(), "question-audit", RUN_CAP_USD);
let budgetUsd = 0;
try {
  // Without Firestore (a local run) the per-run cap is the only limit.
  budgetUsd = await ai.allowance();
} catch (err) {
  console.error("[audit] could not read the API budget, auditing nothing:", err);
}
let spentUsd = 0;
console.log(`[audit] API budget for this run: $${budgetUsd.toFixed(2)}`);

const BLIND_SCHEMA = {
  type: "object",
  properties: {
    answer: { type: "array", items: { type: "string", enum: [...LETTERS] }, description: "The letter(s) of the correct option(s)." },
    confidence: { type: "string", enum: ["high", "medium", "low"] },
    defensibleOthers: { type: "array", items: { type: "string", enum: [...LETTERS] }, description: "Other options a well-prepared candidate could defend as correct." },
    problem: { type: "string", description: "Anything wrong with the question itself (empty if none)." },
  },
  required: ["answer", "confidence", "defensibleOthers", "problem"],
  additionalProperties: false,
} as const;

const VERDICT_SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["ok", "wrong_key", "ambiguous", "outdated", "unclear", "typo"] },
    confidence: { type: "string", enum: ["high", "medium", "low"] },
    correctAnswer: { type: "array", items: { type: "string", enum: [...LETTERS] } },
    reason: { type: "string", description: "Two to four sentences: what is wrong, citing the rule or source." },
    fix: { type: "string", description: "The exact change: new key, rewritten stem or option, or updated explanation. Empty when ok." },
  },
  required: ["verdict", "confidence", "correctAnswer", "reason", "fix"],
  additionalProperties: false,
} as const;

const BLIND_SYSTEM = `You are an expert examiner checking practice questions for a test-prep site. Answer each question as a top candidate would on the real exam, using the rules and facts in force today (${today}) in the jurisdiction the question is about. Then say how sure you are, which other options a well-prepared candidate could also defend, and whether anything is wrong with the question itself: a factual error, two right answers, a missing fact needed to answer, a rule that has changed, or a typo. Do not invent problems; most questions are fine.`;

const JUDGE_SYSTEM = `You review practice exam questions for a test-prep site whose reputation depends on every answer key being right. You are given a question, its answer key and explanation, why it was sent for review, and the sources its author used. Decide, using the rules and facts in force today (${today}):
- ok: the key is right, no other option is defensible, and the explanation is accurate.
- wrong_key: another option is the correct answer.
- ambiguous: more than one option is defensible, or the question lacks a fact needed to answer.
- outdated: the rule, figure or format it tests has changed.
- unclear: the wording would mislead a well-prepared candidate.
- typo: a spelling, grammar or formatting error only.
A student report or a disagreement is evidence to weigh, not proof: students often report questions they simply got wrong. Say "ok" unless you are confident there is a real problem. In fix, give the exact replacement text a builder can apply.`;

function render(q: IndexQuestion, withKey: boolean): string {
  const lines = [];
  if (q.passage) lines.push(`Passage:\n${q.passage}\n`);
  // The candidate sees a picture the model cannot: say what it shows.
  if (q.figure) lines.push(`Figure shown with the question (described): ${q.figure}\n`);
  const sign = q.engine === "v1" ? SIGN_BY_QUESTION_ID[q.id] : undefined;
  if (sign) lines.push(`The question shows a picture of a road sign: ${SIGN_DESCRIPTIONS[sign] ?? sign.split("/").pop()!.replace(/-/g, " ")}\n`);
  lines.push(`Question: ${q.stem}`);
  q.options.forEach((o, i) => lines.push(`${LETTERS[i]}) ${o}`));
  if (q.format === "multi") lines.push("(Select all that apply.)");
  if (withKey) {
    const key = (q.key as number[]).map((i) => LETTERS[i]).join(", ");
    lines.push(`\nAnswer key: ${key}`, `Explanation: ${q.explanation}`);
  }
  return lines.join("\n");
}

// Requests use the same atomic ledger as the site and maintenance agents.
// A budget stop leaves unanswered items queued. No missing verdict is logged as audited.
const EST_BLIND_USD = 0.004;
function estJudgeUsd(system: string, user: string): number {
  return ((system.length + user.length) / 4 * PRICES.input + 8000 * PRICES.output) / 1_000_000;
}
const EST_JUDGE_USD = 0.18;
interface BatchAsk { id: string; system: string; user: string; schema: object }
const batchOutcomes: Record<string, number> = {};
async function batchStructured<T>(asks: BatchAsk[], model: string, _prices: typeof PRICES, effort: "low" | "medium" | "high"): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  for (const a of asks) {
    try {
      const response = await ai.create({ model, max_tokens: 8000, system: a.system,
        output_config: { effort, format: { type: "json_schema", schema: a.schema } },
        messages: [{ role: "user", content: a.user }] });
      const text = response.content.filter((b) => b.type === "text").map((b) => String(b.text)).join("");
      if (response.stop_reason !== "end_turn") throw new Error("Audit response did not complete");
      out.set(a.id, JSON.parse(text) as T);
      batchOutcomes.succeeded = (batchOutcomes.succeeded ?? 0) + 1;
    } catch (err) {
      if (err instanceof AiUnavailable) { batchOutcomes.budget = (batchOutcomes.budget ?? 0) + asks.length - out.size; break; }
      batchOutcomes.errored = (batchOutcomes.errored ?? 0) + 1;
      console.error("[audit] request failed; question remains queued");
      process.exitCode = 1;
    }
  }
  spentUsd = budgetUsd - await ai.allowance();
  return out;
}

interface Blind { answer: string[]; confidence: string; defensibleOthers: string[]; problem: string }
interface Verdict { verdict: string; confidence: string; correctAnswer: string[]; reason: string; fix: string }
interface Result {
  examId: string;
  questionId: string;
  file: string;
  trigger: string[];
  notes: string[];
  key: string[];
  blind: Blind | null;
  disagreed: boolean;
  verdict: Verdict | null;
  signalExamId?: string;
  n?: number;
}

function keyOf(q: IndexQuestion): string[] {
  return Array.isArray(q.key) && typeof q.key[0] === "number" ? (q.key as number[]).map((i) => LETTERS[i]) : [];
}

function judgeUser(item: QueueItem, blind: Blind | null, disagreed: boolean): string {
  const { q } = item;
  const evidence = [
    ...item.notes,
    ...(blind && disagreed
      ? [`An independent examiner answering without the key chose ${blind.answer.join(", ") || "nothing"} (${blind.confidence} confidence)${blind.defensibleOthers.length ? `, and thought ${blind.defensibleOthers.join(", ")} also defensible` : ""}${blind.problem ? `. They noted: ${blind.problem}` : ""}.`]
      : []),
  ];
  const sources = sourcesFor(q.examId);
  return [
    `Exam: ${q.examId}. Topic: ${q.category}.`,
    choiceFormat(q) ? render(q, true) : `${render({ ...q, options: [] }, false)}\nAnswer: ${JSON.stringify(q.key)}\nExplanation: ${q.explanation}`,
    `\nWhy it is being reviewed:\n${evidence.map((e) => `- ${e}`).join("\n") || "- Routine check."}`,
    sources ? `\nThe author's sources (sources.md):\n${sources}` : "",
  ].join("\n");
}

// Signals (reports, flags, freshness) are queued first, so a tight budget keeps them.
const allItems = [...queue.values()];
const isSweepOnly = (i: QueueItem) => i.trigger.size === 1 && i.trigger.has("sweep");
// Room for: a blind answer for every item, and a judge for every signal plus
// an expected 1 in 3 sweep questions sent on.
const estimate = (i: QueueItem) => EST_BLIND_USD + (isSweepOnly(i) ? EST_JUDGE_USD / 3 : EST_JUDGE_USD);
const items: QueueItem[] = [];
let planned = 0;
for (const i of allItems) {
  if (planned + estimate(i) > budgetUsd) break;
  items.push(i);
  planned += estimate(i);
}
if (items.length < allItems.length) console.log(`[audit] budget covers ${items.length}/${allItems.length} queued questions`);

// Pass 1: the blind answer, on the small model.
const blindAsks: BatchAsk[] = [];
items.forEach((item, n) => {
  if (choiceFormat(item.q) && keyOf(item.q).length) blindAsks.push({ id: `b${n}`, system: BLIND_SYSTEM, user: render(item.q, false), schema: BLIND_SCHEMA });
});
let blinds = new Map<string, Blind>();
try {
  blinds = await batchStructured<Blind>(blindAsks, BLIND_MODEL, HAIKU_PRICES, "low");
} catch (err) {
  console.error(`[audit] blind batch failed: ${err instanceof Error ? err.message : err}`);
}

// Pass 2: the judge, only where a signal or a disagreement calls for one.
const partial = items.map((item, n) => {
  const key = keyOf(item.q);
  const blind = blinds.get(`b${n}`) ?? null;
  // The small model's answer only clears a question when it is sure and matches the key exactly;
  // anything less goes to the judge, so the cheaper first pass never lets a doubt through.
  const disagreed = !!blind && (!(blind.answer.length === key.length && blind.answer.every((a) => key.includes(a))) || blind.defensibleOthers.length > 0 || blind.problem.trim().length > 0 || blind.confidence !== "high");
  return { item, n, key, blind, disagreed };
});
const judgeAsks: BatchAsk[] = [];
let judgePlanned = 0;
for (const p of partial) {
  if (isSweepOnly(p.item) && !p.disagreed) continue;
  const user = judgeUser(p.item, p.blind, p.disagreed);
  const cost = estJudgeUsd(JUDGE_SYSTEM, user);
  if (spentUsd + judgePlanned + cost > budgetUsd) {
    console.log(`[audit] budget stops the judge at ${judgeAsks.length} questions`);
    break;
  }
  judgePlanned += cost;
  judgeAsks.push({ id: `j${p.n}`, system: JUDGE_SYSTEM, user, schema: VERDICT_SCHEMA });
}
let verdicts = new Map<string, Verdict>();
try {
  verdicts = await batchStructured<Verdict>(judgeAsks, MODEL, PRICES, "high");
} catch (err) {
  console.error(`[audit] judge batch failed: ${err instanceof Error ? err.message : err}`);
}

// A question counts as checked only when every pass it needed came back. One the
// budget or a failed batch left half done is left out, so it stays in the queue
// (a report stays open, a sweep question is picked again) instead of being
// logged as audited with no verdict.
const complete = partial.filter((p) => {
  // Reports, flags and freshness always go to the judge, blind answer or not,
  // so a failed first pass never holds them back.
  if (!isSweepOnly(p.item)) return verdicts.has(`j${p.n}`);
  const hadBlind = !blindAsks.some((a) => a.id === `b${p.n}`) || !!p.blind;
  return hadBlind && (!p.disagreed || verdicts.has(`j${p.n}`));
});
if (complete.length < partial.length) console.log(`[audit] ${partial.length - complete.length} questions left for a later run (no verdict this time)`);
const results: Result[] = complete.map(({ item, n, key, blind, disagreed }) => ({
  examId: item.q.examId,
  questionId: item.q.id,
  file: item.q.file,
  trigger: [...item.trigger],
  notes: item.notes,
  key,
  blind,
  disagreed,
  verdict: verdicts.get(`j${n}`) ?? null,
  signalExamId: item.signalExamId,
  n: item.n,
}));

try {
  // Each request has already been recorded atomically.
  console.log(`[audit] spent $${spentUsd.toFixed(2)}`);
} catch (err) {
  console.error("[audit] could not record API spend:", err);
}

const confirmed = results.filter((r) => r.verdict && r.verdict.verdict !== "ok" && r.verdict.confidence !== "low");
const SEVERITY: Record<string, number> = { wrong_key: 0, outdated: 1, ambiguous: 2, unclear: 3, typo: 4 };
confirmed.sort((a, b) => (SEVERITY[a.verdict!.verdict] ?? 9) - (SEVERITY[b.verdict!.verdict] ?? 9));

// ── Write results ───────────────────────────────────────────────────────────
mkdirSync(OUT, { recursive: true });
const runId = `${today}-${createHash("sha1").update(String(Date.now())).digest("hex").slice(0, 6)}`;
const summary = {
  runId,
  at: new Date().toISOString(),
  model: MODEL,
  blindModel: BLIND_MODEL,
  batchOutcomes,
  checked: results.length,
  blindChecked: results.filter((r) => r.blind).length,
  disagreements: results.filter((r) => r.disagreed).length,
  adjudicated: results.filter((r) => r.verdict).length,
  findings: confirmed.length,
  // Flagged or reported questions the judge looked at and found nothing wrong with.
  signalsCleared: results.filter((r) => r.signalExamId && r.verdict?.verdict === "ok").length,
};
// Earlier findings no fix settled go to the fix step again, beside today's.
const ownerAskLine = (a: { kind: string; detail: string; at: string } | undefined) =>
  a ? [`- John decided (${a.at.slice(0, 10)}, the owner's call): ${a.kind === "change" ? "change the answer" : "reword the question"}. ${a.detail}`] : [];
const carriedFindings = carried.filter((c) => !confirmed.some((r) => `${r.examId}__${r.questionId}` === c.id));
writeFileSync(
  `${OUT}/${today}.json`,
  JSON.stringify({ ...summary, findings: [...confirmed, ...carriedFindings.map((c) => ({ ...c, carried: true }))] }, null, 1) + "\n",
);

const md = [
  `# Question audit ${today}`,
  "",
  `${summary.checked} questions checked (${summary.blindChecked} answered blind, ${summary.disagreements} disagreed with the key or raised a problem, ${summary.adjudicated} reviewed against the key and sources). ${summary.findings} confirmed problems.${summary.signalsCleared ? ` ${summary.signalsCleared} flagged or reported questions were checked and found right.` : ""}`,
  "",
  ...confirmed.flatMap((r) => [
    `## ${r.verdict!.verdict.replace("_", " ")}: ${r.examId} ${r.questionId} (${r.verdict!.confidence})`,
    "",
    `- File: \`${r.file}\` (fix the source in \`tools/\` when the bank is built from one)`,
    `- Key: ${r.key.join(", ") || "n/a"}${r.verdict!.correctAnswer.length ? `; should be ${r.verdict!.correctAnswer.join(", ")}` : ""}`,
    `- Why it was checked: ${r.trigger.join(", ")}`,
    `- Finding: ${r.verdict!.reason}`,
    `- Fix: ${r.verdict!.fix || "(none given)"}`,
    "",
  ]),
  ...(carriedFindings.length
    ? [
        "",
        `# Earlier findings not settled yet (${carriedFindings.length})`,
        "",
        `Raised by an earlier run; no fix settled them. Decide each one now. After ${MAX_ATTEMPTS} runs a finding is closed with the question kept as it is.`,
        "",
        ...carriedFindings.flatMap((c) => [
          `## ${String(c.verdict).replace("_", " ")}: ${c.examId} ${c.questionId} (${c.confidence}, attempt ${Number(c.attempts) + 1} of ${MAX_ATTEMPTS})`,
          "",
          `- File: \`${c.file}\``,
          ...ownerAskLine(c.ownerAsk as { kind: string; detail: string; at: string } | undefined),
          `- Finding: ${c.reason}`,
          `- Fix: ${c.fix || "(none given)"}`,
          ...((c.fixNotes as { at: string; status: string; found?: string; note: string; unclear?: string }[] | undefined) ?? []).map(
            (n) => `- Earlier fix run ${n.at.slice(0, 10)} (${n.status}): ${n.found || n.note}${n.unclear ? `; still unclear: ${n.unclear}` : ""}`,
          ),
          "",
          "```",
          String(c.question),
          "```",
          "",
        ]),
      ]
    : []),
].join("\n");
writeFileSync(`${OUT}/${today}.md`, md + "\n");
console.log(`[audit] ${summary.findings} findings; wrote ${OUT}/${today}.json and ${OUT}/${today}.md`);

if (db) {
  const batch = db.batch();
  batch.set(db.collection("questionAudits").doc(runId), summary);
  for (const r of confirmed) {
    const id = `${r.examId}__${r.questionId}`;
    const prev = openFindings.get(id);
    // A finding someone closed as not a problem stays closed for the same verdict.
    if (prev && prev.status === "dismissed" && prev.verdict === r.verdict!.verdict) continue;
    // John's call on it is still open: keep it and its attempts.
    if (prev && prev.status === "open" && prev.ownerAsk) continue;
    batch.set(db.collection("questionAuditFindings").doc(id), {
      examId: r.examId,
      questionId: r.questionId,
      verdict: r.verdict!.verdict,
      confidence: r.verdict!.confidence,
      reason: r.verdict!.reason,
      fix: r.verdict!.fix,
      correctAnswer: r.verdict!.correctAnswer ?? [],
      modelAnswer: r.blind?.answer.join(", ") ?? "",
      trigger: r.trigger,
      ...(r.signalExamId ? { signalExamId: r.signalExamId } : {}),
      runId,
      status: "open",
      createdAt: summary.at,
      attempts: 1,
    });
  }
  // One more fix run is about to see each carried finding, but only when the
  // budget lets the fix step run: a skipped fix must not use up an attempt, or
  // a real finding would be closed "kept as it is" without ever being worked on.
  let fixCanRun = false;
  try {
    // Enough for a real fix and its second review, not just the $1 a step needs to start.
    fixCanRun = await new AiSession(db, "question-audit", FIX_RUN_CAP_USD + VERIFY_RUN_CAP_USD).allowance() >= FIX_MIN_USD;
  } catch (err) {
    console.error("[audit] could not read the API budget for the fix step; attempts left as they are:", err);
  }
  if (fixCanRun) for (const c of carriedFindings) batch.update(db.collection("questionAuditFindings").doc(String(c.id)), { attempts: Number(c.attempts) + 1 });
  else if (carriedFindings.length) console.log(`[audit] no budget for the fix step: ${carriedFindings.length} carried findings keep their attempt count`);
  const log: Record<string, Record<string, string>> = {};
  for (const r of results) (log[r.examId] ??= {})[r.questionId] = summary.at;
  for (const [examId, entries] of Object.entries(log)) batch.set(db.collection("questionAuditLog").doc(examId), entries, { merge: true });
  // What the judge decided on each flagged or reported question: /admin shows it, and an "ok" clears the flag.
  const reviewed: Record<string, Record<string, FlagReview>> = {};
  for (const r of results) {
    if (!r.signalExamId || !r.verdict) continue;
    (reviewed[r.signalExamId] ??= {})[r.questionId] = { at: reviewCutoff, verdict: r.verdict.verdict, confidence: r.verdict.confidence, reason: r.verdict.reason, n: r.n ?? 0, runId };
  }
  for (const [examId, entries] of Object.entries(reviewed)) batch.set(db.collection("questionFlagReviews").doc(examId), entries, { merge: true });
  await batch.commit();
  // New and previously saved verdicts use the same reply and hold rules.
  let closed = 0;
  for (const r of results) {
    if (!r.trigger.includes("report") || !r.verdict) continue;
    closed += await closeReviewedReports(db, r.questionId, r.verdict, reviewCutoff);
  }
  if (closed) console.log(`[audit] closed ${closed} reports, including any held for a decision`);
  console.log(`[audit] saved run ${runId} to Firestore`);
}
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
