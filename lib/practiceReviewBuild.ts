// Build-time only. The app receives approved labels, never source records or bank files.
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import reviews from "./practiceReviews.json";
import { isHeld } from "./indexHold";

type Review = {
  exam: string; lang: string; path: string; reviewed: string; effective: string;
  source: string; outcome: string; repair?: string; checkedFiles: Partial<Record<string, string>>;
};

/**
 * What a label vouches for: a whole file, or "file.ts#exam" for that exam's own
 * entry in a shared file, so adding another exam there does not retire the label.
 */
export function checkedText(key: string): string | undefined {
  const [file, exam] = key.split("#");
  if (!existsSync(file)) return undefined;
  const text = readFileSync(file, "utf8");
  if (!exam) return text;
  const start = text.indexOf(`\n  ${exam}: {\n`);
  const end = text.indexOf("\n  },\n", start);
  return start < 0 || end < 0 ? undefined : text.slice(start, end);
}

const matches = (key: string, digest?: string) => {
  const text = checkedText(key);
  return text !== undefined && createHash("sha256").update(text).digest("hex") === digest;
};

export function practiceReviews(rows: Review[] = reviews) {
  const labels: Record<string, string> = {};
  for (const row of rows) {
    if (row.exam === "cafsc" || !row.path.startsWith("/") || isHeld(row.path)) continue;
    const key = row.exam + ":" + row.lang;
    if (key in labels) throw new Error("Duplicate practice review: " + key);
    if (!row.source.startsWith("https://") || !row.reviewed) continue;
    const files = Object.entries(row.checkedFiles);
    if (files.length < 2 || !files.every(([key, digest]) => matches(key, digest))) continue;
    if (row.outcome === "verified unchanged") labels[key] = "reviewed";
    if (row.outcome === "verified repair" && row.repair?.trim()) labels[key] = "updated";
  }
  return JSON.stringify(labels);
}

/** The rows of audits/exam-changes/2027-review.csv, one per exam. Build-time only, like the labels. */
export function reviewAudit(file = "audits/exam-changes/2027-review.csv"): Record<string, string>[] {
  const cells: string[][] = [[]];
  for (const m of readFileSync(file, "utf8").matchAll(/(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r?\n|$)/g)) {
    if (!m[0]) break;
    cells[cells.length - 1].push(m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2]);
    if (m[3] !== ",") cells.push([]);
  }
  const [head, ...rows] = cells.filter((row) => row.length > 1);
  return rows.map((row) => Object.fromEntries(head.map((key, i) => [key, row[i] ?? ""])));
}

/**
 * The homepages say "All tests reviewed for 2027" only when that is true: every
 * exam has been checked, and nothing found to have changed is still waiting to be fixed.
 * An exam whose owner publishes too little to confirm ("source blocked") has been
 * reviewed; it gets no label of its own and /reviewed-for-2027 says so.
 */
export function allTestsReviewed(audit = reviewAudit(), rows: { exam: string }[] = reviews): boolean {
  const settled = new Set(rows.map((row) => row.exam));
  return audit.length > 0 && audit.every(({ exam, review }) =>
    review === "verified unchanged" || review === "source blocked" || (review === "confirmed changed" && settled.has(exam)));
}
