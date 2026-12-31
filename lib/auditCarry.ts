/**
 * Which open findings one fix run gets. A run's fixes merge together or not at all: one
 * objection, or a second review that runs out of budget, holds back every fix in it. So a
 * backlog goes through in small groups, John's own calls first, then the least tried and oldest.
 */
export const MAX_PER_FIX_RUN = 6;

export function carryNow<T extends Record<string, unknown>>(open: readonly T[], newToday: number, max = MAX_PER_FIX_RUN): T[] {
  const asked = (f: T) => (f.ownerAsk ? 0 : 1);
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return [...open]
    .sort((a, b) => asked(a) - asked(b) || Number(a.attempts ?? 0) - Number(b.attempts ?? 0) || text(a.createdAt).localeCompare(text(b.createdAt)))
    .slice(0, Math.max(0, max - newToday));
}
