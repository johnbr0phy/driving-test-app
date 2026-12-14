import type { FixNote } from "@/lib/heldReportCard";

// What each question audit fix run found, kept on the finding
// (questionAuditFindings.fixNotes) so a report the audit cannot settle reaches
// John with what was checked, never "No note recorded" (John, Dec 14 2026).
//
// The fix step writes audits/resolutions/<date>-<run>.json: one entry per
// finding it worked on. fixed and dismissed settle the finding once the PR
// merges (scripts/question-audit.ts --resolve). unsettled leaves it open and
// says what the run read, what it found and what is still unclear. Every
// entry is recorded as a note by --notes, merged or not.

export interface ResolutionRow {
  id: string;
  status: "fixed" | "dismissed" | "unsettled";
  note: string;
  found?: string;
  unclear?: string;
  sources?: string[];
}

/** Notes kept per finding: enough for the last three fix runs and a little history. */
export const MAX_FIX_NOTES = 6;

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** Reads and checks a resolutions file. Throws on an entry the fix step was not allowed to write. */
export function parseResolutions(raw: unknown): ResolutionRow[] {
  if (!Array.isArray(raw)) throw new Error("resolutions must be a JSON array");
  return raw.map((r: Record<string, unknown>, i) => {
    const id = text(r?.id, 200);
    const status = r?.status;
    if (!/^[A-Za-z0-9_-]+__[A-Za-z0-9_-]+$/.test(id)) throw new Error(`entry ${i}: id must be <examId>__<questionId>`);
    if (status !== "fixed" && status !== "dismissed" && status !== "unsettled") throw new Error(`${id}: status must be fixed, dismissed or unsettled`);
    const sources = Array.isArray(r.sources) ? r.sources.map((s) => text(s, 300)).filter((s) => /^https?:\/\//.test(s)).slice(0, 5) : [];
    return {
      id,
      status,
      note: text(r.note, 500),
      ...(text(r.found, 600) ? { found: text(r.found, 600) } : {}),
      ...(text(r.unclear, 400) ? { unclear: text(r.unclear, 400) } : {}),
      ...(sources.length ? { sources } : {}),
    };
  });
}

/** True when the file settles at least one finding (an unsettled-only file has nothing to merge). */
export function settlesAny(rows: ResolutionRow[]): boolean {
  return rows.some((r) => r.status !== "unsettled");
}

export function toFixNote(row: ResolutionRow, at: string, runId?: string): FixNote {
  return {
    at,
    ...(runId ? { runId } : {}),
    status: row.status,
    note: row.note,
    ...(row.found ? { found: row.found } : {}),
    ...(row.unclear ? { unclear: row.unclear } : {}),
    ...(row.sources ? { sources: row.sources } : {}),
  };
}

/** The finding's notes with one more, oldest dropped past MAX_FIX_NOTES. */
export function withFixNote(notes: FixNote[] | undefined, note: FixNote): FixNote[] {
  return [...(notes ?? []), note].slice(-MAX_FIX_NOTES);
}

/** The reason a report gets when the audit gives up: the last run's finding, not only "not settled". */
export function gaveUpNote(attempts: number, notes: FixNote[] | undefined): string {
  const last = [...(notes ?? [])].reverse().find((n) => n.found || n.unclear || n.note);
  const head = `Not settled after ${attempts} fix runs, so the question is kept as it is.`;
  if (!last) return `${head} No fix run recorded what it found.`;
  return [head, last.found || last.note ? `Last run found: ${last.found || last.note}` : "", last.unclear ? `Still unclear: ${last.unclear}` : ""].filter(Boolean).join(" ");
}
