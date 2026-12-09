/**
 * Year-end review (.github/workflows/year-review.yml, lib/yearReview.ts,
 * docs/claude/question-quality.md "Year-end review").
 *
 *   python3 -I tools/check_banks.py --export /tmp/questions.json
 *   npx tsx scripts/year-review.ts --index /tmp/questions.json [--max 35] [--only id,id] [--report out.md] [--dry-run]
 *
 * Screens up to --max exams not yet screened this season (November to
 * January; the season is next year's exams). For each, one Sonnet call with
 * one web search reads: the exam's official pages (lib/examSources.json,
 * fetched here), its facts, fees and sources.md, and the questions that state
 * dates, money, limits or ages. It answers whether next year's exam changes
 * anything Tigertest asks or states. Changes become dated events in
 * lib/examFreshness.json, which the exam upkeep then makes from the official
 * sources with a second reviewer; the screen itself never edits a question.
 * Every result goes in audits/year-review/<season>.json, so the next run
 * carries on where this one stopped and next year starts afresh.
 *
 * --dry-run calls no API and needs no Firestore: it prints what it would send.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { AiSession } from "@/lib/server/ai";
import { AiUnavailable } from "@/lib/ai/budget";
import type { Block, Message } from "@/lib/ai/protocol";
import { ALL_EXAMS } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { EXAM_FACTS, examCostRows } from "@/lib/examFacts";
import LANDING_DATES from "@/lib/landingDates.json";
import SOURCES from "@/lib/examSources.json";
import {
  YEAR_REVIEW_JOB,
  YEAR_REVIEW_MAX_ATTEMPTS,
  YEAR_REVIEW_MODEL,
  eventsFrom,
  examsToScreen,
  pageText,
  parseScreen,
  seasonOf,
  volatileFirst,
  type FreshEvent,
  type SeasonFile,
} from "@/lib/yearReview";

/** Most one run may spend; the month's share is in lib/apiBudget.ts (YEAR_END_BUDGETS_USD). */
const RUN_CAP_USD = 5;
const MAX_QUESTIONS = 60;
const PAGE_CHARS = 9000;
const FRESHNESS_PATH = "lib/examFreshness.json";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = args.includes("--dry-run");
const MAX = parseInt(flag("max") ?? "35", 10);
const ONLY = flag("only")?.split(",").filter(Boolean);
const REPORT = flag("report");
const INDEX = flag("index") ?? "/tmp/questions.json";

interface IndexQuestion {
  id: string;
  engine: "v1" | "v2";
  exam?: string;
  file: string;
  category: string;
  stem: string;
  options: string[];
  key: number[] | string[] | null;
  explanation: string;
}

const now = new Date();
const today = now.toISOString().slice(0, 10);
const season = seasonOf(now);
const seasonPath = join("audits", "year-review", `${season}.json`);

// ── Exams and their questions ───────────────────────────────────────────────
const names = new Map<string, string>([["dmv", "US DMV written permit test (knowledge test), all 50 states and DC"]]);
for (const e of ALL_EXAMS) names.set(e.id, e.jurisdiction ? `${e.name} (${e.jurisdiction.name})` : e.name);
for (const e of EXAMS_V2) names.set(e.id, e.english?.fullName ?? e.name);

const prefixes = ALL_EXAMS.filter((e) => e.questionIdPrefix)
  .map((e) => ({ id: e.id, prefix: e.questionIdPrefix }))
  .sort((a, b) => b.prefix.length - a.prefix.length);
function examOf(q: IndexQuestion): string {
  if (q.engine === "v2") return q.exam!;
  if (q.file === "data/questions.json") return "dmv";
  return prefixes.find((p) => q.id.startsWith(p.prefix))?.id ?? q.file.replace(/^data\/|-questions\.json$/g, "");
}

function loadQuestions(): Map<string, IndexQuestion[]> {
  const byExam = new Map<string, IndexQuestion[]>();
  if (!existsSync(INDEX)) throw new Error(`No question index at ${INDEX}: run python3 -I tools/check_banks.py --export ${INDEX}`);
  for (const q of JSON.parse(readFileSync(INDEX, "utf-8")) as IndexQuestion[]) {
    const exam = examOf(q);
    byExam.set(exam, [...(byExam.get(exam) ?? []), q]);
  }
  return byExam;
}

function keyText(q: IndexQuestion): string {
  if (!q.key) return "";
  return (q.key as (number | string)[]).map((k) => (typeof k === "number" ? q.options[k] ?? String(k) : k)).join(" | ");
}

// ── Sources ─────────────────────────────────────────────────────────────────
const sourcesMd = (() => {
  const map = new Map<string, string>();
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(join(dir, e.name));
      else if (e.name === "sources.md") map.set(dir.split("/").pop()!, join(dir, e.name));
    }
  };
  walk("tools");
  return (exam: string) => {
    const f = map.get(exam);
    return f ? readFileSync(f, "utf-8").slice(0, 3000) : "";
  };
})();

/** Keeps the lines that talk about dates and changes, then the start of the page, within PAGE_CHARS. */
function trimPage(text: string): string {
  if (text.length <= PAGE_CHARS) return text;
  const lines = text.split("\n");
  const keyLines = lines.filter((l) => new RegExp(`\\b(${season}|${season - 1})\\b|effective|updat|chang|new |revis|replac|edition|version`, "i").test(l));
  const head = keyLines.join("\n").slice(0, PAGE_CHARS / 2);
  return `${head}\n[...]\n${text.slice(0, PAGE_CHARS - head.length)}`;
}

async function fetchPage(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; exam-year-review)" },
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) return `[could not read: HTTP ${res.status}]`;
    const type = res.headers.get("content-type") ?? "";
    if (type.includes("pdf") || url.toLowerCase().endsWith(".pdf")) {
      const dir = join(tmpdir(), "year-review");
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "page.pdf");
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      try {
        return trimPage(execFileSync("pdftotext", ["-q", "-l", "40", file, "-"], { encoding: "utf-8", maxBuffer: 20_000_000 }));
      } catch {
        return "[PDF: could not read]";
      }
    }
    if (!type.includes("html") && !type.includes("text")) return `[not text: ${type}]`;
    return trimPage(pageText(await res.text()));
  } catch (error) {
    return `[could not read: ${error instanceof Error ? error.message : String(error)}]`;
  }
}

// ── The prompt ──────────────────────────────────────────────────────────────
const SYSTEM = `You keep a practice test site in step with the real exams. Today is ${today}. You check whether the real exam named below changes in ${season} (or changed in the past year) in a way that makes something the site asks or states out of date.

Only official sources count: the exam owner's, the government's or the regulator's own pages, or the primary law or standard. The pages below were fetched from the exam's official sources. You may run one web search, for "<exam> ${season} changes" or similar, but report a change only when an official page says it. Prep sites, news and forums are never enough.

Answer with one JSON object and nothing else:
{"verdict": "no_change" | "change" | "unsure",
 "summary": "one or two sentences: what you checked and what you found",
 "changes": [{"date": "YYYY-MM-DD it takes effect (the 1st when only a month is given)", "kind": "outline" | "law" | "format" | "notice" | "sunset", "what": "the change, one sentence", "action": "what the practice test must change, one sentence", "source": "https URL of the official page that says it"}],
 "questions": [{"id": "question id from the list", "why": "what it states that is or will be out of date"}]}

Kinds: outline = syllabus, content outline, blueprint, handbook or standard edition; law = statute, regulation, rule or a figure set in law; format = number of questions, time, pass mark, delivery; notice = fee or policy; sunset = the exam is retired or replaced.
Rules: "change" needs at least one change or question. Include a change that already took effect if the facts or questions below still state the old rule. A change with no official source goes in the summary only. Use "no_change" when the official pages match what we state and announce nothing for ${season}; "unsure" only when the pages could not be read and the search found nothing official. Do not report wording you would merely write differently, or questions that are right as written.`;

async function promptFor(exam: string, questions: IndexQuestion[]): Promise<string> {
  const facts = EXAM_FACTS[exam];
  const costs = examCostRows(exam);
  const urls = ((SOURCES as Record<string, string[]>)[exam] ?? []).slice(0, 3);
  const pages: string[] = [];
  for (const url of urls) pages.push(`### ${url}\n${await fetchPage(url)}`);
  const qs = volatileFirst(questions, MAX_QUESTIONS).map((q) => `- ${q.id} [${q.category}] ${q.stem.replace(/\s+/g, " ").slice(0, 400)}\n  Key: ${keyText(q).slice(0, 200)}\n  Explanation: ${q.explanation.replace(/\s+/g, " ").slice(0, 250)}`);
  return [
    `# Exam: ${names.get(exam) ?? exam} (id ${exam})`,
    facts ? `## What the site states about the exam\n${facts.answer}\n${facts.rows.map((r) => `- ${r.label}: ${r.value}`).join("\n")}\nBased on: ${facts.basedOn}${facts.source ? `\nOfficial source: ${facts.source.url}` : ""}` : "",
    costs.length ? `## Fees the site states\n${costs.map((r) => `- ${r.label}: ${r.value} (${r.url})`).join("\n")}` : "",
    sourcesMd(exam) ? `## The bank's sources (sources.md, start)\n${sourcesMd(exam)}` : "",
    pages.length ? `## Official pages, fetched ${today}\n${pages.join("\n\n")}` : "## Official pages\nNone on file: use the web search to find the official one.",
    `## Questions that state dates, money, limits or ages (${qs.length} of ${questions.length} in the bank)\n${qs.join("\n") || "None."}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

// ── Run ─────────────────────────────────────────────────────────────────────
async function main() {
  const byExam = loadQuestions();
  const valid = new Set<string>(["dmv", ...ALL_EXAMS.map((e) => e.id), ...EXAMS_V2.map((e) => e.id)]);
  const all = Object.keys(LANDING_DATES).filter((id) => valid.has(id));
  if (!all.includes("dmv")) all.unshift("dmv");
  // The DMV first (most students), then the exams whose bank or landing changed longest ago.
  const changed = (id: string) => (id === "dmv" ? "" : (LANDING_DATES as Record<string, string>)[id] ?? "");
  const ordered = (ONLY ?? all).filter((id) => valid.has(id)).sort((a, b) => changed(a).localeCompare(changed(b)) || a.localeCompare(b));

  const file: SeasonFile = existsSync(seasonPath) ? JSON.parse(readFileSync(seasonPath, "utf-8")) : { season, exams: {} };
  const picks = examsToScreen(ordered, file, MAX);
  console.log(`[year-review] season ${season}: ${Object.keys(file.exams).length} of ${all.length} screened, ${picks.length} this run`);

  if (DRY) {
    for (const exam of picks) {
      const p = await promptFor(exam, byExam.get(exam) ?? []);
      console.log(`[year-review] ${exam}: ${p.length} chars, ${volatileFirst(byExam.get(exam) ?? [], MAX_QUESTIONS).length} questions shown`);
    }
    return;
  }

  if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY is required for the shared API budget");
  const { getAdminDb } = await import("@/lib/firebase-admin");
  const db = getAdminDb();
  const ai = new AiSession(db, YEAR_REVIEW_JOB, RUN_CAP_USD);
  let budgetUsd = 0;
  try {
    budgetUsd = await ai.allowance();
  } catch (error) {
    console.error("[year-review] could not read the API budget ledger, skipping:", error);
  }

  const freshness = JSON.parse(readFileSync(FRESHNESS_PATH, "utf-8")) as { events: FreshEvent[] };
  const lines: string[] = [];
  let spentUsd = 0;
  let screened = 0;
  let processed = 0;
  let added = 0;

  for (const exam of budgetUsd > 0 ? picks : []) {
    // One request reserves up to about $1 (a full search result priced as long context).
    if (spentUsd >= budgetUsd - 1) {
      console.log(`[year-review] stopping at $${spentUsd.toFixed(2)} of $${budgetUsd.toFixed(2)}`);
      break;
    }
    const questions = byExam.get(exam) ?? [];
    processed++;
    const before = await ai.allowance();
    try {
      const messages: Message[] = [{ role: "user", content: await promptFor(exam, questions) }];
      const content: Block[] = [];
      for (let i = 0; i < 3; i++) {
        const response = await ai.create({
          model: YEAR_REVIEW_MODEL,
          max_tokens: 3000,
          system: SYSTEM,
          tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 1 }],
          messages,
        });
        content.push(...response.content);
        if (response.stop_reason === "refusal") throw new Error("declined");
        if (response.stop_reason !== "pause_turn") break;
        messages.push({ role: "assistant", content: response.content });
      }
      const reply = content.filter((b) => b.type === "text").map((b) => String(b.text)).join("\n");
      const result = parseScreen(reply);
      if (!result) throw new Error(`no usable JSON in the reply: ${reply.slice(0, 200)}`);
      const events = eventsFrom(
        exam,
        season,
        result,
        freshness.events,
        today,
        new Set(questions.map((q) => q.id)),
        (SOURCES as Record<string, string[]>)[exam]?.[0] ?? EXAM_FACTS[exam]?.source?.url,
      );
      freshness.events.push(...events);
      added += events.length;
      file.exams[exam] = { at: today, verdict: result.verdict, summary: result.summary, events: events.length, questions: result.questions.map((q) => q.id) };
      lines.push(`- **${exam}**: ${result.verdict}${events.length ? `, ${events.length} event${events.length > 1 ? "s" : ""} added` : ""}. ${result.summary}`);
      screened++;
      console.log(`[year-review] ${exam}: ${result.verdict}, ${events.length} events`);
    } catch (error) {
      if (error instanceof AiUnavailable) break;
      const message = error instanceof Error ? error.message : String(error);
      const attempts = (file.attempts?.[exam] ?? 0) + 1;
      file.attempts = { ...file.attempts, [exam]: attempts };
      if (attempts >= YEAR_REVIEW_MAX_ATTEMPTS) {
        file.exams[exam] = { at: today, verdict: "failed", summary: message.slice(0, 300), events: 0, questions: [] };
      }
      lines.push(`- **${exam}**: failed (${message.slice(0, 200)})`);
      console.error(`[year-review] ${exam} failed: ${message}`);
    }
    spentUsd += Math.max(0, before - (await ai.allowance()));
  }

  mkdirSync(join("audits", "year-review"), { recursive: true });
  writeFileSync(seasonPath, JSON.stringify(file, null, 1) + "\n");
  if (added) writeFileSync(FRESHNESS_PATH, JSON.stringify(freshness, null, 2) + "\n");

  const done = Object.keys(file.exams).length;
  const counts = Object.values(file.exams).reduce<Record<string, number>>((m, e) => ({ ...m, [e.verdict]: (m[e.verdict] ?? 0) + 1 }), {});
  await db.doc("globalStats/yearReview").set({ updatedAt: new Date().toISOString(), season, screened: done, total: all.length, counts, lastRun: { screened, events: added, usd: Math.round(spentUsd * 100) / 100 } });

  const report = [
    `# Year-end review ${season}: ${screened} exams screened`,
    "",
    `${done} of ${all.length} exams screened this season (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ")}). This run added ${added} dated events to lib/examFreshness.json for the exam upkeep and spent about $${spentUsd.toFixed(2)}.`,
    "",
    ...lines,
    "",
    "The screen edits no question: each event is made, or closed as not needed, by the exam upkeep from the official source with a second reviewer.",
  ].join("\n");
  if (REPORT) writeFileSync(REPORT, report + "\n");
  console.log(report);
  // Failed screens count too: their attempts must reach main.
  console.log(`count=${processed}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
