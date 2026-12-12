// How a "Report this question" report ended, and so which reply the student
// gets (lib/server/reportReply.ts) and how /admin shows it. Every closed
// report gets a reply when the student left an email (John, Dec 8 2026):
// - fixed: the question was changed; the student was right.
// - right: checked against the official sources; the key stands.
// - kept: the audit could not settle a doubt either way; the question stays.
// - removed: the question left the bank (rewritten or retired).
//
// Except "kept" ("Not confirmed" in /admin): since John, Dec 12 2026, those
// wait for him. No student is emailed until he picks a reply on the /admin
// Questions tab (or closes it with no email). His pick is ownerDecision on the
// report, with ownerDecidedAt.

export type ReplyOutcome = "fixed" | "right" | "kept" | "removed";

/** What John picked for a held report: send that reply, or "none" to close it with no email. */
export type OwnerReplyDecision = "fixed" | "right" | "kept" | "none";

export const OWNER_REPLY_DECISIONS: readonly OwnerReplyDecision[] = ["kept", "right", "fixed", "none"];

export const NOT_IN_BANK_REASON = "The question is no longer in the bank.";

type ReportFields = {
  status?: string;
  replyOutcome?: string | null;
  closedReason?: string | null;
  ownerDecision?: string | null;
  ownerDecidedAt?: string | null;
  emailedAt?: string | null;
};

const isOutcome = (v: unknown): v is ReplyOutcome => v === "fixed" || v === "right" || v === "kept" || v === "removed";

/** The audit's own outcome, before any call by John. Older reports closed before "kept" and "removed" existed are read from their reason. */
function auditOutcomeOf(r: ReportFields): ReplyOutcome | null {
  if (isOutcome(r.replyOutcome)) return r.replyOutcome;
  if (!r.status || r.status === "open") return null;
  if ((r.closedReason ?? "").includes("no longer in the bank")) return "removed";
  return "kept";
}

/** The reply a closed report gets: John's pick when he made one, otherwise the audit's outcome. */
export function replyOutcomeOf(r: ReportFields): ReplyOutcome | null {
  if (r.ownerDecidedAt && isOutcome(r.ownerDecision)) return r.ownerDecision;
  return auditOutcomeOf(r);
}

/** A report the audit could not settle, not emailed yet, that John has not decided: it waits for him. */
export function isHeldForOwner(r: ReportFields): boolean {
  return auditOutcomeOf(r) === "kept" && !r.ownerDecidedAt && !r.emailedAt;
}

/** The reply the daily run may send now, or null: still open, held for John, or closed by John with no email. */
export function replyDueOutcome(r: ReportFields): ReplyOutcome | null {
  if (isHeldForOwner(r)) return null;
  if (r.ownerDecidedAt && r.ownerDecision === "none") return null;
  return replyOutcomeOf(r);
}
