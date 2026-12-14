// A replay of existing practice questions. A round is a snapshot and cannot
// mark a training step complete or unlock a drill by creating progress in it.
export const PREP_PREVIEW = 5;
export const PREP_LENGTH = { quick: 10, tomorrow: 20, week: 30 } as const;
export type PrepMode = keyof typeof PREP_LENGTH;

export interface PrepCandidate {
  id: string;
  topic: string;
  free: boolean;
}

export type PrepHistory = ReadonlyMap<string, { answered: number; wrong: number }>;
export type CommonMistake = { questionId: string; errorRate: number };

/** Start with eligible Common Mistakes in the order shown on Stats. Fill
 * remaining places from personal misses, weak topics and fresh practice.
 * The full list is never a source of extra free questions behind the lock. */
export function prepRound<T extends PrepCandidate>(
  items: T[],
  mode: PrepMode,
  unlocked: boolean,
  history: PrepHistory,
  mistakes: readonly CommonMistake[],
  visibleRows: number,
  random: () => number = Math.random,
) {
  const unique = new Map<string, T>();
  for (const item of items) {
    // If two sets share an item, membership in either free set is enough.
    if (!unique.has(item.id) || item.free) unique.set(item.id, item);
  }
  const total = Math.min(PREP_LENGTH[mode], unique.size);
  const count = unlocked ? total : Math.min(total, PREP_PREVIEW);
  const first: T[] = [];
  const rates = new Map<string, number>();
  for (const [i, row] of mistakes.entries()) {
    const item = unique.get(row.questionId);
    if (!item) continue; // A Stats row may come from a test-only question.
    unique.delete(item.id); // Never put a hidden row back in the personal pool.
    if (!unlocked && (i >= visibleRows || !item.free)) continue;
    if (first.length < count) {
      first.push(item);
      rates.set(item.id, row.errorRate);
    }
  }
  const finish = (rest: T[]) => ({ total, questions: [...first, ...rest].slice(0, count), rates });
  if (first.length === count) return finish([]);
  const pool = Array.from(unique.values()).filter(item => unlocked || item.free);
  const topics = new Map<string, { wrong: number; answered: number }>();
  for (const item of pool) {
    const seen = history.get(item.id);
    if (!seen) continue;
    const t = topics.get(item.topic) ?? { wrong: 0, answered: 0 };
    t.wrong += seen.wrong;
    t.answered += seen.answered;
    topics.set(item.topic, t);
  }

  const ranked = pool.map(item => {
    const t = topics.get(item.topic);
    const p = history.get(item.id);
    const personal = p?.wrong ? 4 + p.wrong / (2 + p.answered) : 0;
    const weakTopic = t ? t.wrong / (2 + t.answered) : 0;
    const fresh = p?.answered ? 0 : 1;
    const priority = personal + weakTopic * (mode === "quick" ? 1 : 2) + fresh;
    return { item, priority, tie: random() };
  }).sort((a, b) => b.priority - a.priority || a.tie - b.tie);

  if (mode === "week") {
    // The best-ranked question from each topic first, then round-robin.
    const next = new Map<string, number>();
    const positions = ranked.map(row => {
      const position = next.get(row.item.topic) ?? 0;
      next.set(row.item.topic, position + 1);
      return { item: row.item, position };
    });
    positions.sort((a, b) => a.position - b.position);
    return finish(positions.map(row => row.item));
  }
  return finish(ranked.map(row => row.item));
}
