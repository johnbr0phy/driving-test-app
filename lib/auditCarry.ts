/**
 * Which open findings one fix run gets. A run's fixes merge together or not at all: one
 * objection, or a second review that runs out of budget, holds back every fix in it. So a
 * backlog goes through two at a time (on Jan 1 2027 a run with six ran out of budget and a run
 * with two finished), John's own calls first, then the least tried and oldest. The audit gives
 * today's new findings only the places the backlog leaves.
 */
export const MAX_PER_FIX_RUN = 2;

export function carryNow<T extends Record<string, unknown>>(open: readonly T[], max = MAX_PER_FIX_RUN): T[] {
  const asked = (f: T) => (f.ownerAsk ? 0 : 1);
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return [...open]
    .sort((a, b) => asked(a) - asked(b) || Number(a.attempts ?? 0) - Number(b.attempts ?? 0) || text(a.createdAt).localeCompare(text(b.createdAt)))
    .slice(0, max);
}
