import { REPORT_REASONS } from "@/lib/questionQuality";
import type { ReplyOutcome } from "@/lib/reportOutcome";

// One student report the question audit could not settle, laid out for John
// to decide (John, Dec 14 2026: "Question said this. Answer is this, student
// said "xxxxx". I've researched and found this out but I still don't know.
// Should we do this, this or this?"). The same card shows on the review
// dashboard (as a question there, lib/reviewDashQuestion.ts, docs/claude/review-dashboard.md)
// and on the /admin Questions tab. Built on the server by
// lib/server/heldReportCards.ts; pure here so tests and the client share it.

/** What one audit fix run found on a finding it did not settle (questionAuditFindings.fixNotes). */
export interface FixNote {
  at: string;
  runId?: string;
  /** fixed / dismissed: the run proposed that (it counts only once its PR merged). unsettled: it could not decide. */
  status: "fixed" | "dismissed" | "unsettled";
  note: string;
  /** What the run read and found, in a sentence or two. */
  found?: string;
  /** What it still could not settle. */
  unclear?: string;
  sources?: string[];
}

/** John's choices on a held report. change and reword send the question back to the audit's fix step with his call. */
export type HeldDecision = ReplyOutcome | "none" | "change" | "reword";

export const HELD_DECISIONS: readonly HeldDecision[] = ["kept", "right", "fixed", "removed", "none", "change", "reword"];

export interface HeldChoice {
  decision: HeldDecision;
  label: string;
  /** What the student gets. */
  email: string;
  /** What happens to the question. */
  question: string;
  /** Text sent with the decision (the new answer or the rewording), prefilled from the audit; John may edit it. */
  detail?: string;
  /** change and reword need a detail before they can be sent. */
  needsDetail?: boolean;
}

export interface HeldReportCard {
  /** The questionReports doc id: what a decision is sent with. */
  id: string;
  examId: string;
  examName: string;
  questionId: string;
  reportedAt: string;
  closedAt: string;
  /** The language the student reported in (their reply goes out in it). */
  lang: string;
  hasEmail: boolean;
  /** How the audit ended it. "kept": it could not settle it, so John decides. Anything else only waits for his okay on the email. */
  outcome: ReplyOutcome;
  /** The question as it stands, or null when it is no longer in the bank. */
  question: string | null;
  options: string[];
  markedAnswer: string | null;
  explanation: string;
  studentSaid: { reason: string; words: string };
  /** What the audit checked and found, one line each, oldest first. Never empty. */
  found: string[];
  /** Why it is still not settled. */
  unclear: string;
  choices: HeldChoice[];
}

export interface HeldReportInput {
  report: { id: string; examId: string; questionId: string; reason: string; note: string; checked: string; hasEmail: boolean; lang: string; at: string; createdAt?: string; outcome?: ReplyOutcome };
  examName: string;
  question?: { question: string; options: string[]; answer: string; explanation: string };
  /** The audit finding on this question, newest one, if it has any. */
  finding?: {
    verdict?: string;
    reason?: string;
    fix?: string;
    modelAnswer?: string;
    correctAnswer?: string[];
    closedNote?: string;
    fixNotes?: FixNote[];
    gaveUp?: boolean;
  };
  /** The judge's review of the flagged or reported question (questionFlagReviews), when no finding has more. */
  review?: { verdict?: string; reason?: string };
  /** A fix to this question merged after the report was closed, so "fixed" is a true reply. */
  fixMerged: boolean;
}

const REASON_LABEL: Record<string, string> = Object.fromEntries(REPORT_REASONS.map((r) => [r.value, r.label]));
const LETTERS = "ABCDEF";

/** "B" or "A, C" from the audit, as the option text where the question has it. */
export function answerText(letters: string[] | string | undefined, options: string[]): string {
  const list = (Array.isArray(letters) ? letters : (letters ?? "").split(/[,\s]+/)).map((s) => s.trim()).filter(Boolean);
  return list
    .map((l) => {
      const i = LETTERS.indexOf(l.toUpperCase());
      return l.length === 1 && i >= 0 && options[i] ? `${l.toUpperCase()}) ${options[i]}` : l;
    })
    .join("; ");
}

const GENERIC_GAVE_UP = /^Not settled after \d+ fix runs/;
const clean = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

const OKAY_ONLY: Record<Exclude<ReplyOutcome, "kept">, string> = {
  right: "Nothing. The audit found the marked answer right. The student is only emailed if you okay it.",
  fixed: "Nothing. The question has been fixed. The student is only emailed if you okay it.",
  removed: "Nothing. The question has left the bank. The student is only emailed if you okay it.",
};
const OFFERED: Partial<Record<ReplyOutcome, HeldDecision[]>> = {
  right: ["right", "change", "reword", "none"],
  fixed: ["fixed", "none"],
  removed: ["removed", "none"],
};

export function buildHeldReportCard(input: HeldReportInput): HeldReportCard {
  const { report, question, finding, review } = input;
  const options = question?.options ?? [];
  const marked = question?.answer || null;

  const found: string[] = [];
  if (clean(finding?.reason)) found.push(`The audit's check: ${clean(finding!.reason)}`);
  else if (clean(review?.reason)) found.push(`The audit's check: ${clean(review!.reason)}`);
  const blind = answerText(finding?.modelAnswer, options);
  if (blind && marked && !marked.includes(blind.replace(/^[A-F]\) /, ""))) found.push(`Answering without seeing the key, it picked ${blind}.`);
  for (const n of finding?.fixNotes ?? []) {
    const line = clean(n.found) || clean(n.note);
    if (line) found.push(`Fix run ${n.at.slice(0, 10)}: ${line}${n.sources?.length ? ` (read: ${n.sources.join(", ")})` : ""}`);
  }
  if (clean(report.checked) && !GENERIC_GAVE_UP.test(report.checked) && !found.some((l) => l.includes(clean(report.checked)))) found.push(clean(report.checked));
  if (!found.length) found.push("The audit kept no note on this report: it was closed before the audit recorded what it checked.");

  const outcome = report.outcome ?? "kept";
  const lastUnclear = [...(finding?.fixNotes ?? [])].reverse().find((n) => clean(n.unclear));
  const unclear = outcome !== "kept"
    ? OKAY_ONLY[outcome]
    : lastUnclear
    ? clean(lastUnclear.unclear)
    : finding?.gaveUp || GENERIC_GAVE_UP.test(report.checked)
      ? "No fix run could confirm a change on an official source, so the question was kept as it is. Nobody has decided whether the student is right."
      : "The audit did not settle whether the student is right.";

  const emailed = (what: string) => (report.hasEmail ? `Emails the student now: ${what}` : "No email: the student left no address.");
  const later = report.hasEmail ? "No email now. Once the change merges you are asked to okay the \"we fixed it\" email." : "No email: the student left no address.";
  const changeTo = finding?.correctAnswer?.length ? answerText(finding.correctAnswer, options) : finding?.verdict === "wrong_key" ? blind : "";

  const all: HeldChoice[] = [
    { decision: "kept", label: "Keep it as is", email: emailed("we checked it and kept the question as it is."), question: "Stays as it is." },
    { decision: "right", label: "The marked answer is right", email: emailed("the answer matches the official source, with its explanation."), question: "Stays as it is." },
    ...(question
      ? [
          {
            decision: "change" as const,
            label: changeTo ? `Change the answer to ${changeTo}` : "Change the answer",
            email: later,
            question: "The next audit run makes the change, a second reviewer checks it, and it merges.",
            detail: changeTo ? `Change the answer to ${changeTo}` : "",
            needsDetail: true,
          },
          {
            decision: "reword" as const,
            label: "Reword the question",
            email: later,
            question: "The next audit run rewords it so only the marked answer fits, a second reviewer checks it, and it merges.",
            detail: clean(finding?.fix),
            needsDetail: true,
          },
        ]
      : []),
    ...(input.fixMerged || outcome === "fixed" ? [{ decision: "fixed" as const, label: "Tell the student it's fixed", email: emailed("you were right, we fixed it."), question: "Already fixed: the fix has merged." }] : []),
    ...(outcome === "removed" ? [{ decision: "removed" as const, label: "Tell the student it was removed", email: emailed("we took the question out."), question: "Already gone from the bank." }] : []),
    { decision: "none", label: "Close with no email", email: "No email.", question: "Stays as it is." },
  ];
  // The audit settled it: offer that reply first, then the ways to overrule it.
  const offered = OFFERED[outcome];
  const choices = offered ? offered.flatMap((d) => all.filter((c) => c.decision === d)) : all;

  return {
    id: report.id,
    examId: report.examId,
    examName: input.examName,
    questionId: report.questionId,
    reportedAt: report.createdAt ?? report.at,
    closedAt: report.at,
    lang: report.lang,
    hasEmail: report.hasEmail,
    outcome,
    question: question?.question ?? null,
    options,
    markedAnswer: marked,
    explanation: question?.explanation ?? "",
    studentSaid: { reason: REASON_LABEL[report.reason] ?? report.reason, words: clean(report.note) },
    found,
    unclear,
    choices,
  };
}
