import { answerText, type FixNote } from "@/lib/heldReportCard";
import type { ReplyOutcome } from "@/lib/reportOutcome";
import { REPORT_REASONS } from "@/lib/questionQuality";

// The /admin Questions tab as a sheet (John, Dec 30 2026: he liked the
// spreadsheet of reported questions, so the tab follows its columns). One row
// per student report and one per audit finding, each with a plain "Best course
// of action", who is right, why, what to change and what happened so far.
// Pure, so tests and the client share it; rows are built by
// lib/server/questionSheet.ts and shown by components/admin/QuestionSheet.tsx.

export type SheetAction = "change" | "reword" | "explain" | "look" | "checking" | "keep" | "fixed" | "removed";

/** Most urgent first: the order rows and the summary are listed in. */
export const SHEET_ACTIONS: readonly { value: SheetAction; label: string; means: string }[] = [
  { value: "change", label: "Change the answer", means: "Our marked answer looks wrong. It needs an official source, then a change." },
  { value: "reword", label: "Reword the question", means: "The answer stands, but the wording lets another answer be right or confuses people." },
  { value: "look", label: "Look into it", means: "Nobody could settle it yet." },
  { value: "explain", label: "Improve the explanation", means: "The question and answer are fine. The explanation has a gap or a mistake." },
  { value: "checking", label: "Being checked", means: "New. The next daily check looks at it." },
  { value: "keep", label: "Keep as is", means: "The question is right and clear enough." },
  { value: "fixed", label: "Already fixed", means: "The question has been corrected." },
  { value: "removed", label: "Question gone", means: "The question was rewritten or retired before it was checked." },
];

const ORDER = new Map(SHEET_ACTIONS.map((a, i) => [a.value, i]));
const VALUES = new Set<string>(SHEET_ACTIONS.map((a) => a.value));

/** A person's own read of a report or finding (`sheetNote` on its doc). It wins over what the audit recorded. */
export interface SheetNote {
  action: SheetAction;
  who?: string;
  why?: string;
  change?: string;
  at?: string;
}

export function parseSheetNote(v: unknown): SheetNote | undefined {
  const n = v as Partial<SheetNote> | null | undefined;
  return n && typeof n === "object" && VALUES.has(String(n.action)) ? (n as SheetNote) : undefined;
}

export interface SheetRow {
  id: string;
  action: SheetAction;
  examId: string;
  examName: string;
  questionId: string;
  /** Null once the question is no longer in the bank. */
  question: string | null;
  options: string[];
  answer: string;
  /** Student reports only. */
  picked: string;
  reason: string;
  words: string;
  who: string;
  why: string;
  change: string;
  happened: string;
  at: string;
  /** Path of the practice page it was reported from. */
  page: string;
  lang: string;
}

export interface SheetFinding {
  status?: string;
  verdict?: string;
  reason?: string;
  fix?: string;
  correctAnswer?: string[];
  closedNote?: string;
  closedAt?: string;
  createdAt?: string;
  attempts?: number;
  gaveUp?: boolean;
  fixNotes?: FixNote[];
  sheetNote?: unknown;
}

export interface SheetReport {
  status?: string;
  outcome: ReplyOutcome | null;
  reason?: string;
  note?: string;
  picked?: number | null;
  createdAt?: string;
  closedReason?: string;
  emailedAt?: string | null;
  hasEmail: boolean;
  ownerDecision?: string | null;
  ownerAsk?: { kind?: string; detail?: string } | null;
  page?: string;
  lang?: string;
  sheetNote?: unknown;
}

export interface SheetQuestion {
  question: string;
  options: string[];
  answer: string;
}

type Base = Pick<SheetRow, "id" | "examId" | "examName" | "questionId">;

const REASON_LABEL: Record<string, string> = Object.fromEntries(REPORT_REASONS.map((r) => [r.value, r.label]));
const clean = (s: string | undefined | null) => (s ?? "").replace(/\s+/g, " ").trim();
const LETTERS = "ABCDEF";

/** An option as "B) text", the way the sheet writes answers. */
export function lettered(text: string, options: string[]): string {
  return text
    .split("; ")
    .map((t) => {
      const i = options.indexOf(t);
      return i >= 0 && LETTERS[i] ? `${LETTERS[i]}) ${t}` : t;
    })
    .join("; ");
}

const verdictAction = (verdict: string | undefined): SheetAction => (verdict === "wrong_key" || verdict === "outdated" ? "change" : "reword");

/** A finding nobody settled: still open, or closed unchanged after the audit gave up. */
const unsettled = (f: SheetFinding | undefined): f is SheetFinding => !!f && (f.status === "open" || (Boolean(f.gaveUp) && f.status !== "fixed"));

const WHO: Record<SheetAction, string> = {
  change: "Student",
  reword: "Student has a point",
  explain: "Partly the student",
  look: "Not clear yet",
  checking: "Being checked",
  keep: "Our answer",
  fixed: "Student",
  removed: "Not checked",
};

export function reportAction(r: SheetReport, f: SheetFinding | undefined): SheetAction {
  if (r.outcome === "removed") return "removed";
  if (r.outcome === "fixed" || (f?.status === "fixed" && (f.closedAt ?? "") > (r.createdAt ?? ""))) return "fixed";
  const note = parseSheetNote(r.sheetNote);
  if (note) return note.action;
  if (r.ownerAsk) return r.ownerAsk.kind === "change" ? "change" : "reword";
  if (unsettled(f)) return verdictAction(f.verdict);
  if (!r.outcome) return "checking";
  return r.outcome === "right" ? "keep" : "look";
}

const day = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "short", timeZone: "America/Los_Angeles" }) : "");

const TOLD: Record<ReplyOutcome, string> = {
  fixed: "We fixed the question.",
  right: "We found our answer right.",
  kept: "We could not confirm a problem, so it stays.",
  removed: "The question had already gone.",
};

/** What happened so far, with whether the student has heard. Never says an email is on its way: none goes without John's okay. */
export function reportHappened(r: SheetReport): string {
  if (!r.outcome) return r.ownerAsk ? "You asked for a change. The next daily run makes it." : "Waiting for the next daily check.";
  const mail = r.emailedAt
    ? `Student emailed ${day(r.emailedAt)}.`
    : r.ownerDecision === "none"
      ? "You closed it with no email."
      : !r.hasEmail
        ? "The student left no email."
        : r.ownerDecision
          ? "You okayed the reply. It is still to send."
          : "Student not emailed: waiting for your okay.";
  return `${TOLD[r.outcome]} ${mail}`;
}

export function reportRow(base: Base, r: SheetReport, f: SheetFinding | undefined, q: SheetQuestion | undefined): SheetRow {
  const action = reportAction(r, f);
  const note = parseSheetNote(r.sheetNote);
  const options = q?.options ?? [];
  // Stored as a position in the options, so it means nothing once a fix has reordered or reworded them.
  const picked = action === "fixed" ? "Changed since" : typeof r.picked === "number" && r.picked >= 0 && options[r.picked] ? `${LETTERS[r.picked]}) ${options[r.picked]}` : "Not recorded";
  const audit = unsettled(f) || f?.status === "fixed" ? f : undefined;
  const change =
    action === "fixed" ? clean(note?.change) || clean(audit?.closedNote) || clean(r.closedReason) || "Done."
    : action === "keep" || action === "removed" ? clean(note?.change) || "Nothing."
    : clean(note?.change) || clean(r.ownerAsk?.detail) || clean(audit?.fix) || (action === "checking" ? "" : "Not worked out yet.");
  return {
    ...base,
    action,
    question: q?.question ?? null,
    options,
    answer: q ? lettered(q.answer, options) : "",
    picked,
    reason: REASON_LABEL[r.reason ?? ""] ?? r.reason ?? "",
    words: clean(r.note),
    who: clean(note?.who) || WHO[action],
    why: clean(note?.why) || clean(audit?.reason) || clean(r.closedReason) || (r.outcome ? "No note was kept." : ""),
    change,
    happened: `${reportHappened(r)}${action === "fixed" && r.outcome !== "fixed" ? " The question has been fixed since." : ""}`,
    at: r.createdAt ?? "",
    page: /^\/[A-Za-z0-9/_-]*$/.test(r.page ?? "") ? r.page! : "",
    lang: r.lang ?? "en",
  };
}

export function findingAction(f: SheetFinding): SheetAction {
  if (f.status === "fixed") return "fixed";
  return unsettled(f) ? (parseSheetNote(f.sheetNote)?.action ?? verdictAction(f.verdict)) : "keep";
}

export function findingRow(base: Base, f: SheetFinding, q: SheetQuestion | undefined): SheetRow {
  const action = findingAction(f);
  const note = parseSheetNote(f.sheetNote);
  const options = q?.options ?? [];
  const to = answerText(f.correctAnswer, options);
  const last = f.fixNotes?.[f.fixNotes.length - 1];
  return {
    ...base,
    action,
    question: q?.question ?? null,
    options,
    answer: q ? lettered(q.answer, options) : "",
    picked: "",
    reason: "",
    words: "",
    who: "",
    why: clean(note?.why) || clean(f.reason),
    change:
      action === "fixed" ? clean(note?.change) || clean(f.closedNote) || clean(f.fix) || "Done."
      : action === "keep" ? "Nothing."
      : clean(note?.change) || clean(f.fix) || (to ? `Change the answer to ${to}` : "Not worked out yet."),
    happened:
      f.status === "fixed" ? `Fixed ${day(f.closedAt)}.`
      : f.status === "open" ? `Waiting for the next fix run${f.attempts ? ` (tried ${f.attempts} of 3 times)` : ""}.${clean(last?.unclear) ? ` Still unclear: ${clean(last?.unclear)}` : ""}`
      : action === "fixed" ? `Fixed ${day(note?.at)}.`
      : f.gaveUp ? "Closed unchanged after 3 tries."
      : `Checked and kept ${day(f.closedAt)}. ${clean(f.closedNote)}`.trim(),
    at: f.createdAt ?? "",
    page: "",
    lang: "en",
  };
}

/** Rows that wait for John first, then the most urgent action, then newest. */
export function sortSheet(rows: SheetRow[], waiting: ReadonlySet<string> = new Set()): SheetRow[] {
  return [...rows].sort(
    (a, b) => Number(waiting.has(b.id)) - Number(waiting.has(a.id)) || ORDER.get(a.action)! - ORDER.get(b.action)! || b.at.localeCompare(a.at),
  );
}
