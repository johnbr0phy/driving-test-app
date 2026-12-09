/**
 * Year-end review (.github/workflows/year-review.yml, lib/yearReview.ts,
 * docs/claude/question-quality.md "Year-end review"). Runs on the Claude
 * subscription through Claude Code: this script calls no API.
 *
 *   python3 -I tools/check_banks.py --export /tmp/questions.json
 *   npx tsx scripts/year-review.ts --pick <dir> --index /tmp/questions.json [--max 25] [--only id,id]
 *     Picks up to --max exams not yet screened this season (November to
 *     January; the season is next year's exams) and writes, for Claude Code:
 *     <dir>/INSTRUCTIONS.md, <dir>/tasks.json and one <dir>/<id>.md per exam
 *     (its facts, fees, sources.md, its official pages fetched here, PDFs
 *     through pdftotext, and up to 60 questions that state dates, money,
 *     limits or ages). Prints the count on its last line.
 *
 *   npx tsx scripts/year-review.ts --apply <dir> --index /tmp/questions.json [--report out.md]
 *     Reads <dir>/results/<id>.json, files each change as a dated event in
 *     lib/examFreshness.json for the exam upkeep, and records every exam in
 *     audits/year-review/<season>.json, so the next run carries on where this
 *     one stopped and next year starts afresh. An exam with no usable result
 *     counts an attempt. Writes the heartbeat when FIREBASE_SERVICE_ACCOUNT_KEY
 *     is set. Prints the count of exams handled on its last line.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ALL_EXAMS } from "@/lib/exams";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { EXAM_FACTS, examCostRows } from "@/lib/examFacts";
import LANDING_DATES from "@/lib/landingDates.json";
import SOURCES from "@/lib/examSources.json";
import {
  YEAR_REVIEW_MAX_ATTEMPTS,
  eventsFrom,
  examsToScreen,
  pageText,
  parseScreen,
  screenInstructions,
  seasonOf,
  volatileFirst,
  type FreshEvent,
  type SeasonFile,
} from "@/lib/yearReview";

const MAX_QUESTIONS = 60;
const PAGE_CHARS = 9000;
const FRESHNESS_PATH = "lib/examFreshness.json";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const PICK = flag("pick");
const APPLY = flag("apply");
const MAX = parseInt(flag("max") ?? "25", 10);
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
const valid = new Set<string>(["dmv", ...ALL_EXAMS.map((e) => e.id), ...EXAMS_V2.map((e) => e.id)]);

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

const readSeason = (): SeasonFile => (existsSync(seasonPath) ? JSON.parse(readFileSync(seasonPath, "utf-8")) : { season, exams: {} });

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

async function examBrief(exam: string, questions: IndexQuestion[]): Promise<string> {
  const facts = EXAM_FACTS[exam];
  const costs = examCostRows(exam);
  const urls = ((SOURCES as Record<string, string[]>)[exam] ?? []).slice(0, 3);
  const pages: string[] = [];
  for (const url of urls) pages.push(`### ${url}\n${await fetchPage(url)}`);
  const qs = volatileFirst(questions, MAX_QUESTIONS).map(
    (q) => `- ${q.id} [${q.category}] ${q.stem.replace(/\s+/g, " ").slice(0, 400)}\n  Key: ${keyText(q).slice(0, 200)}\n  Explanation: ${q.explanation.replace(/\s+/g, " ").slice(0, 250)}`,
  );
  return [
    `# Exam: ${names.get(exam) ?? exam} (id ${exam})`,
    facts ? `## What the site states about the exam\n${facts.answer}\n${facts.rows.map((r) => `- ${r.label}: ${r.value}`).join("\n")}\nBased on: ${facts.basedOn}${facts.source ? `\nOfficial source: ${facts.source.url}` : ""}` : "",
    costs.length ? `## Fees the site states\n${costs.map((r) => `- ${r.label}: ${r.value} (${r.url})`).join("\n")}` : "",
    sourcesMd(exam) ? `## The bank's sources (sources.md, start)\n${sourcesMd(exam)}` : "",
    pages.length ? `## Official pages, fetched ${today}\n${pages.join("\n\n")}` : "## Official pages\nNone on file: find the official one.",
    `## Questions that state dates, money, limits or ages (${qs.length} of ${questions.length} in the bank)\n${qs.join("\n") || "None."}`,
  ]
    .filter(Boolean)
    .join("\n\n") + "\n";
}

// ── --pick ──────────────────────────────────────────────────────────────────
async function pick(dir: string) {
  const byExam = loadQuestions();
  const all = Object.keys(LANDING_DATES).filter((id) => valid.has(id));
  if (!all.includes("dmv")) all.unshift("dmv");
  // The DMV first (most students), then the exams whose bank or landing changed longest ago.
  const changed = (id: string) => (id === "dmv" ? "" : (LANDING_DATES as Record<string, string>)[id] ?? "");
  const ordered = (ONLY ?? all).filter((id) => valid.has(id)).sort((a, b) => changed(a).localeCompare(changed(b)) || a.localeCompare(b));
  const file = readSeason();
  const picks = examsToScreen(ordered, file, MAX);
  console.log(`[year-review] season ${season}: ${Object.keys(file.exams).length} of ${all.length} screened, ${picks.length} this run`);

  mkdirSync(join(dir, "results"), { recursive: true });
  writeFileSync(join(dir, "INSTRUCTIONS.md"), screenInstructions(today, season, dir));
  writeFileSync(join(dir, "tasks.json"), JSON.stringify({ season, today, exams: picks }, null, 1) + "\n");
  for (const exam of picks) {
    const brief = await examBrief(exam, byExam.get(exam) ?? []);
    writeFileSync(join(dir, `${exam}.md`), brief);
    console.log(`[year-review] ${exam}: ${brief.length} chars`);
  }
  console.log(picks.length);
}

// ── --apply ─────────────────────────────────────────────────────────────────
async function apply(dir: string) {
  const byExam = loadQuestions();
  const { exams } = JSON.parse(readFileSync(join(dir, "tasks.json"), "utf-8")) as { exams: string[] };
  const file = readSeason();
  const freshness = JSON.parse(readFileSync(FRESHNESS_PATH, "utf-8")) as { events: FreshEvent[] };
  const lines: string[] = [];
  let screened = 0;
  let added = 0;

  for (const exam of exams) {
    const path = join(dir, "results", `${exam}.json`);
    const result = existsSync(path) ? parseScreen(readFileSync(path, "utf-8")) : null;
    if (!result) {
      const attempts = (file.attempts?.[exam] ?? 0) + 1;
      file.attempts = { ...file.attempts, [exam]: attempts };
      const why = existsSync(path) ? "result file not usable" : "no result file";
      if (attempts >= YEAR_REVIEW_MAX_ATTEMPTS) file.exams[exam] = { at: today, verdict: "failed", summary: why, events: 0, questions: [] };
      lines.push(`- **${exam}**: not screened (${why}, attempt ${attempts})`);
      continue;
    }
    const questions = byExam.get(exam) ?? [];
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
  }

  mkdirSync(join("audits", "year-review"), { recursive: true });
  writeFileSync(seasonPath, JSON.stringify(file, null, 1) + "\n");
  if (added) writeFileSync(FRESHNESS_PATH, JSON.stringify(freshness, null, 2) + "\n");

  const total = Object.keys(LANDING_DATES).filter((id) => valid.has(id)).length;
  const done = Object.keys(file.exams).length;
  const counts = Object.values(file.exams).reduce<Record<string, number>>((m, e) => ({ ...m, [e.verdict]: (m[e.verdict] ?? 0) + 1 }), {});
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const { getAdminDb } = await import("@/lib/firebase-admin");
    await getAdminDb().doc("globalStats/yearReview").set({ updatedAt: new Date().toISOString(), season, screened: done, total, counts, lastRun: { screened, events: added } });
  }

  const report = [
    `# Year-end review ${season}: ${screened} exams screened`,
    "",
    `${done} of ${total} exams screened this season (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ") || "none yet"}). This run added ${added} dated events to lib/examFreshness.json for the exam upkeep.`,
    "",
    ...lines,
    "",
    "The screen edits no question: each event is made, or closed as not needed, by the exam upkeep from the official source with a second reviewer.",
  ].join("\n");
  if (REPORT) writeFileSync(REPORT, report + "\n");
  console.log(report);
  // Exams without a result count too: their attempts must reach main.
  console.log(exams.length);
}

async function main() {
  if (PICK) return pick(PICK);
  if (APPLY) return apply(APPLY);
  console.error("usage: --pick <dir> | --apply <dir>  [--index questions.json] [--max N] [--only id,id] [--report out.md]");
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
