/**
 * Exam change scan (the /scan-changes skill, scripts/exam-changes.ts,
 * .claude/workflows/scan-exam-changes.js, docs/claude/question-quality.md
 * "Exam change scan"). Once a season, each exam is checked on the web for
 * changes coming next year (new outlines, laws, formats, fees, retirements),
 * and every finding is kept in audits/exam-changes/<season>.json with its
 * official source. Runs in a Claude Code session on the Claude subscription;
 * nothing here calls an API. Deciding how the questions change is a later step.
 *
 * Pure rules only, pinned by tests/exam-changes.test.cjs.
 */

export const CHANGE_KINDS = ["outline", "law", "format", "fee", "notice", "sunset"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

export interface ExamChange {
  /** When it takes effect, YYYY-MM-DD (the 1st when only a month is published). */
  date: string;
  kind: ChangeKind;
  /** The change, one sentence. */
  what: string;
  /** What on Tigertest it touches: topics, facts, fees, pass mark, which questions. */
  affects: string;
  /** Official page that says it. */
  source: string;
  /** high: the official page states it; medium: official but not final (draft, consultation, "planned"). */
  confidence: "high" | "medium";
  /** Set by the confirm step after a second reader opened the source. */
  confirmed?: boolean;
}

export interface ExamScan {
  scannedAt: string;
  /** change: at least one change; none: official pages checked and nothing announced; unclear: no official page could be read. */
  verdict: "change" | "none" | "unclear";
  summary: string;
  changes: ExamChange[];
  /** Official pages read. */
  checked: string[];
}

export interface ChangeDb {
  season: number;
  updated: string;
  exams: Record<string, ExamScan>;
}

/** The year a scan looks at: from July on, next year; before July, this year. */
export function seasonOf(d: Date = new Date()): number {
  const y = d.getUTCFullYear();
  return d.getUTCMonth() + 1 >= 7 ? y + 1 : y;
}

/** Exams not yet scanned this season, in the order given. */
export function unscanned(ordered: string[], db: ChangeDb, max = Infinity): string[] {
  return ordered.filter((id) => !db.exams[id]).slice(0, max);
}

const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isHttps = (s: unknown): s is string => typeof s === "string" && /^https:\/\/\S+$/.test(s);
const text = (s: unknown, max: number) => (typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, max) : "");

/**
 * A result file from a scan agent, checked: changes need a real date, a known
 * kind, text and an official https source, or they are dropped. A "change"
 * verdict with nothing left becomes "unclear". null when the file is not a scan.
 */
export function readScan(raw: unknown, today: string): ExamScan | null {
  if (!raw || typeof raw !== "object") return null;
  const v = raw as Record<string, unknown>;
  if (!["change", "none", "unclear"].includes(v.verdict as string)) return null;
  const changes: ExamChange[] = (Array.isArray(v.changes) ? v.changes : [])
    .map((c: Record<string, unknown>) => ({
      date: c?.date as string,
      kind: c?.kind as ChangeKind,
      what: text(c?.what, 400),
      affects: text(c?.affects, 400),
      source: c?.source as string,
      confidence: (c?.confidence === "medium" ? "medium" : "high") as ExamChange["confidence"],
      ...(typeof c?.confirmed === "boolean" ? { confirmed: c.confirmed } : {}),
    }))
    .filter((c) => isDate(c.date) && CHANGE_KINDS.includes(c.kind) && c.what && isHttps(c.source));
  const verdict = v.verdict === "change" && !changes.length ? "unclear" : (v.verdict as ExamScan["verdict"]);
  return {
    scannedAt: today,
    verdict,
    summary: text(v.summary, 600),
    changes: changes.sort((a, b) => a.date.localeCompare(b.date)),
    checked: (Array.isArray(v.checked) ? v.checked : []).filter(isHttps).slice(0, 10),
  };
}

/** The Markdown view of the database: counts, then every change by date. */
export function changeReport(db: ChangeDb, total: number, names: Record<string, string> = {}): string {
  const scans = Object.entries(db.exams);
  const count = (v: ExamScan["verdict"]) => scans.filter(([, s]) => s.verdict === v).length;
  const rows = scans
    .flatMap(([id, s]) => s.changes.map((c) => ({ id, ...c })))
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const cell = (s: string) => s.replace(/\|/g, "/");
  return [
    `# Exam changes for ${db.season}`,
    "",
    `Updated ${db.updated}. ${scans.length} of ${total} exams scanned: ${count("change")} with changes (${rows.length} changes), ${count("none")} with none announced, ${count("unclear")} unclear.`,
    "",
    "Made by the /scan-changes skill (docs/claude/question-quality.md, \"Exam change scan\"). The data is in the JSON file beside this one.",
    "",
    "| Date | Exam | Kind | Change | Affects | Source | Sure |",
    "|---|---|---|---|---|---|---|",
    ...rows.map(
      (r) =>
        `| ${r.date} | ${cell(names[r.id] ? `${names[r.id]} (${r.id})` : r.id)} | ${r.kind} | ${cell(r.what)} | ${cell(r.affects)} | [link](${r.source}) | ${r.confidence}${r.confirmed === true ? ", confirmed" : r.confirmed === false ? ", not confirmed" : ""} |`,
    ),
    "",
    "## Unclear",
    "",
    ...scans.filter(([, s]) => s.verdict === "unclear").map(([id, s]) => `- **${id}**: ${s.summary}`),
    "",
  ].join("\n");
}

const NAMED_ENTITIES: Record<string, string> = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", times: "×" };

/** Plain text of an HTML page: no scripts, styles or tags, entities decoded, whitespace squeezed. */
export function pageText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg|nav|footer)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    // One pass, so a decoded "&" is never read again as the start of another entity.
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
      if (name[0] === "#") {
        const code = name[1] === "x" || name[1] === "X" ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
      }
      return NAMED_ENTITIES[name.toLowerCase()] ?? whole;
    })
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n\s*/g, "\n")
    .trim();
}
