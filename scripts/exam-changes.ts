/**
 * Exam change scan (the /scan-changes skill, lib/examChanges.ts,
 * docs/claude/question-quality.md "Exam change scan"). Calls no API: the
 * scanning is done by Claude Code agents on the subscription.
 *
 *   npx tsx scripts/exam-changes.ts next --dir <dir> [--max 50] [--only id,id] [--unclear] [--season 2027]
 *     Picks up to --max exams not yet in audits/exam-changes/<season>.json
 *     (the DMV's 51 states first, each its own "dmv-<code>" scan, then the
 *     exams whose bank or landing changed longest ago) and writes one brief per exam, <dir>/<id>.md: what Tigertest states
 *     about it (facts, fees), the start of its sources.md, its official URLs and
 *     their text fetched now (PDFs through pdftotext when it is installed).
 *     With --unclear it picks the exams whose scan came back unclear instead.
 *     Prints the picked ids as a JSON list on the last line.
 *
 *   npx tsx scripts/exam-changes.ts record --dir <dir> [--season 2027]
 *     Reads <dir>/results/<id>.json, checks each (lib/examChanges.ts readScan)
 *     and writes it into audits/exam-changes/<season>.json, then rewrites the
 *     readable audits/exam-changes/<season>.md.
 *
 *   npx tsx scripts/exam-changes.ts status [--season 2027]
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
import { states } from "@/data/states";
import { stateLandingData } from "@/data/stateLandingData";
import DMV_STATE_SOURCES from "@/data/dmvStateSources.json";
import { changeReport, pageText, readScan, seasonOf, unscanned, type ChangeDb } from "@/lib/examChanges";

const PAGE_CHARS = 6000;

const [cmd, ...rest] = process.argv.slice(2);
const flag = (name: string) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
const today = new Date().toISOString().slice(0, 10);
const season = parseInt(flag("season") ?? String(seasonOf()), 10);
const DB_DIR = join("audits", "exam-changes");
const DB_PATH = join(DB_DIR, `${season}.json`);

// The DMV covers 51 jurisdictions with their own laws and handbooks, so each state is its own
// scan, "dmv-<code>" (dmv-ca), instead of one "dmv" entry.
const dmvId = (code: string) => `dmv-${code.toLowerCase()}`;
const names: Record<string, string> = {};
for (const st of states) names[dmvId(st.code)] = `DMV written permit test: ${st.name}`;
for (const e of ALL_EXAMS) names[e.id] = e.jurisdiction ? `${e.name} (${e.jurisdiction.name})` : e.name;
for (const e of EXAMS_V2) names[e.id] = e.english?.fullName ?? e.name;
const ALL = [...states.map((st) => dmvId(st.code)), ...Object.keys(LANDING_DATES).filter((id) => id !== "dmv" && id in names)];

const readDb = (): ChangeDb => (existsSync(DB_PATH) ? JSON.parse(readFileSync(DB_PATH, "utf-8")) : { season, updated: today, exams: {} });

function writeDb(db: ChangeDb) {
  mkdirSync(DB_DIR, { recursive: true });
  db.updated = today;
  // Sorted keys keep diffs small when chunks are recorded in any order.
  db.exams = Object.fromEntries(Object.entries(db.exams).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(DB_PATH, JSON.stringify(db, null, 1) + "\n");
  writeFileSync(join(DB_DIR, `${season}.md`), changeReport(db, ALL.length, names));
}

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
    return f ? readFileSync(f, "utf-8").slice(0, 2500) : "";
  };
})();

/** Keeps the lines about dates and changes, then the start of the page, within PAGE_CHARS. */
function trimPage(text: string): string {
  if (text.length <= PAGE_CHARS) return text;
  const keyLines = text
    .split("\n")
    .filter((l) => new RegExp(`\\b(${season}|${season - 1})\\b|effective|updat|chang|revis|replac|edition|version|retire`, "i").test(l));
  const head = keyLines.join("\n").slice(0, PAGE_CHARS / 2);
  return `${head}\n[...]\n${text.slice(0, PAGE_CHARS - head.length)}`;
}

async function fetchPage(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; exam-change-scan)" },
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) return `[could not read: HTTP ${res.status}]`;
    const type = res.headers.get("content-type") ?? "";
    if (type.includes("pdf") || url.toLowerCase().endsWith(".pdf")) {
      const file = join(tmpdir(), `exam-change-scan-${process.pid}.pdf`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      try {
        return trimPage(execFileSync("pdftotext", ["-q", "-l", "30", file, "-"], { encoding: "utf-8", maxBuffer: 20_000_000 }));
      } catch {
        return "[PDF: could not read here; WebFetch it]";
      }
    }
    if (!type.includes("html") && !type.includes("text")) return `[not text: ${type}]`;
    return trimPage(pageText(await res.text()));
  } catch (error) {
    return `[could not read: ${error instanceof Error ? error.message : String(error)}]`;
  }
}

async function stateBrief(exam: string): Promise<string> {
  const st = states.find((x) => dmvId(x.code) === exam)!;
  const info = stateLandingData[st.code];
  const urls = [
    ...new Set([info?.handbookUrl, ...((DMV_STATE_SOURCES as Record<string, { sources: { url: string }[] }>)[st.code]?.sources ?? []).map((x) => x.url)].filter(Boolean) as string[]),
  ].slice(0, 3);
  const pages: string[] = [];
  for (const url of urls) pages.push(`### ${url}\n${await fetchPage(url)}`);
  return (
    [
      `# ${names[exam]} (id ${exam}, state ${st.code})`,
      `## What Tigertest states about ${st.name}'s written permit test\n- Given by: ${info?.testGivenBy ?? st.dmvName}\n- Questions: ${st.writtenTestQuestions}, pass with ${st.passCount}${info?.passRule ? ` (${info.passRule})` : ""}\n- Minimum permit age: ${st.minPermitAge}${info?.retakeInfo ? `\n- Retakes: ${info.retakeInfo}` : ""}${info?.onlineTestInfo ? `\n- Online test: ${info.onlineTestInfo}` : ""}\n- Handbook: ${info?.handbookName ?? "?"} (${info?.handbookUrl ?? "?"})${info?.notableRules?.length ? `\n- Rules stated on the page:\n${info.notableRules.map((r) => `  - ${r}`).join("\n")}` : ""}`,
      "The practice bank has universal US driving questions plus at least 40 questions on this state's own laws, from its handbook.",
      `## Official pages on file, fetched ${today}\n${pages.join("\n\n")}`,
    ].join("\n\n") + "\n"
  );
}

async function brief(exam: string): Promise<string> {
  if (exam.startsWith("dmv-")) return stateBrief(exam);
  const facts = EXAM_FACTS[exam];
  const costs = examCostRows(exam);
  const urls = ((SOURCES as Record<string, string[]>)[exam] ?? []).slice(0, 3);
  const pages: string[] = [];
  for (const url of urls) pages.push(`### ${url}\n${await fetchPage(url)}`);
  return (
    [
      `# ${names[exam] ?? exam} (id ${exam})`,
      facts
        ? `## What Tigertest states about the real exam\n${facts.answer}\n${facts.rows.map((r) => `- ${r.label}: ${r.value}`).join("\n")}\nBased on: ${facts.basedOn}${facts.source ? `\nOfficial source: ${facts.source.url}` : ""}`
        : "",
      costs.length ? `## Fees Tigertest states\n${costs.map((r) => `- ${r.label}: ${r.value} (${r.url})`).join("\n")}` : "",
      sourcesMd(exam) ? `## The bank's sources (sources.md, start)\n${sourcesMd(exam)}` : "",
      pages.length ? `## Official pages on file, fetched ${today}\n${pages.join("\n\n")}` : "## Official pages on file\nNone: find the official one.",
    ]
      .filter(Boolean)
      .join("\n\n") + "\n"
  );
}

async function main() {
  if (cmd === "next") {
    const dir = flag("dir");
    if (!dir) throw new Error("next needs --dir");
    const only = flag("only")?.split(",").filter(Boolean);
    const max = parseInt(flag("max") ?? "50", 10);
    const changed = (id: string) => (id.startsWith("dmv-") ? "" : (LANDING_DATES as Record<string, string>)[id] ?? "");
    const ordered = (only ?? ALL).filter((id) => id in names).sort((a, b) => changed(a).localeCompare(changed(b)) || a.localeCompare(b));
    // --unclear: scan again the exams that came back unclear (official sites blocked or down).
    const db = readDb();
    const picks = rest.includes("--unclear")
      ? ordered.filter((id) => db.exams[id]?.verdict === "unclear").slice(0, max)
      : unscanned(ordered, db, max);
    mkdirSync(join(dir, "results"), { recursive: true });
    for (const exam of picks) writeFileSync(join(dir, `${exam}.md`), await brief(exam));
    console.error(`[exam-changes] season ${season}: ${picks.length} briefs in ${dir}`);
    console.log(JSON.stringify(picks));
    return;
  }

  if (cmd === "record") {
    const dir = flag("dir");
    if (!dir) throw new Error("record needs --dir");
    const db = readDb();
    const resultsDir = join(dir, "results");
    const bad: string[] = [];
    let n = 0;
    for (const f of existsSync(resultsDir) ? readdirSync(resultsDir).filter((x) => x.endsWith(".json")) : []) {
      const id = f.replace(/\.json$/, "");
      let scan = null;
      try {
        scan = readScan(JSON.parse(readFileSync(join(resultsDir, f), "utf-8")), today);
      } catch {
        // falls through to bad
      }
      if (!scan || !(id in names)) {
        bad.push(id);
        continue;
      }
      db.exams[id] = scan;
      n++;
    }
    writeDb(db);
    console.log(`[exam-changes] recorded ${n} exams${bad.length ? `; not usable: ${bad.join(", ")}` : ""}`);
  }

  if (cmd === "record" || cmd === "status") {
    const db = readDb();
    const scans = Object.values(db.exams);
    const changes = scans.reduce((s, x) => s + x.changes.length, 0);
    console.log(
      `[exam-changes] season ${season}: ${scans.length} of ${ALL.length} scanned, ${scans.filter((s) => s.verdict === "change").length} with changes (${changes} changes), ${scans.filter((s) => s.verdict === "unclear").length} unclear, ${ALL.length - scans.length} to go`,
    );
    return;
  }

  console.error("usage: exam-changes.ts next --dir <dir> [--max N] [--only ids] | record --dir <dir> | status   [--season YYYY]");
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
