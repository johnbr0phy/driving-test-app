// Build-time only. The app receives approved labels, never source records or bank files.
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import reviews from "./practiceReviews.json";
import { isHeld } from "./indexHold";

type Review = {
  exam: string; lang: string; path: string; reviewed: string; effective: string;
  source: string; outcome: string; repair?: string; checkedFiles: Partial<Record<string, string>>;
};

export function practiceReviews(rows: Review[] = reviews) {
  const labels: Record<string, string> = {};
  for (const row of rows) {
    if (row.exam === "cafsc" || !row.path.startsWith("/") || isHeld(row.path)) continue;
    const key = row.exam + ":" + row.lang;
    if (key in labels) throw new Error("Duplicate practice review: " + key);
    if (!row.source.startsWith("https://") || !row.reviewed) continue;
    const files = Object.entries(row.checkedFiles);
    if (files.length < 2 || !files.every(([file, digest]) =>
      existsSync(file) && createHash("sha256").update(readFileSync(file)).digest("hex") === digest)) continue;
    if (row.outcome === "verified unchanged") labels[key] = "reviewed";
    if (row.outcome === "verified repair" && row.repair?.trim()) labels[key] = "updated";
  }
  return JSON.stringify(labels);
}
