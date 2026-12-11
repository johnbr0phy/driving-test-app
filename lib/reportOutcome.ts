// How a "Report this question" report ended, and so which reply the student
// gets (lib/server/reportReply.ts) and how /admin shows it. Every closed
// report gets a reply when the student left an email (John, Dec 8 2026):
// - fixed: the question was changed; the student was right.
// - right: checked against the official sources; the key stands.
// - kept: the audit could not settle a doubt either way; the question stays.
// - removed: the question left the bank (rewritten or retired).

export type ReplyOutcome = "fixed" | "right" | "kept" | "removed";

export const NOT_IN_BANK_REASON = "The question is no longer in the bank.";

/** The reply a closed report gets. Older reports closed before "kept" and "removed" existed are read from their reason. */
export function replyOutcomeOf(r: { status?: string; replyOutcome?: string | null; closedReason?: string | null }): ReplyOutcome | null {
  if (r.replyOutcome === "fixed" || r.replyOutcome === "right" || r.replyOutcome === "kept" || r.replyOutcome === "removed") return r.replyOutcome;
  if (!r.status || r.status === "open") return null;
  if ((r.closedReason ?? "").includes("no longer in the bank")) return "removed";
  return "kept";
}
