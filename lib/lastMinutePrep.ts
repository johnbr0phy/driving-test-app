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
export type PrepRates = ReadonlyMap<string, number>;

/**
 * Use the learner's mistakes first. A topic with several missed items
 * deserves more practice than one with a single unlucky guess. Smooth the
 * rate with two correct answers, then favor fresh items and Common Mistakes.
 * For a longer study horizon, cover more topics before repeating one.
 */
export function prepRound<T extends PrepCandidate>(
  items: T[],
  mode: PrepMode,
  unlocked: boolean,
  history: PrepHistory,
  community: PrepRates,
  random: () => number = Math.random,
) {
  const unique = new Map<string, T>();
  for (const item of items) {
    // If two sets share an item, membership in either free set is enough.
    if (!unique.has(item.id) || item.free) unique.set(item.id, item);
  }
  const total = Math.min(PREP_LENGTH[mode], unique.size);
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
    const common = (community.get(item.id) ?? 0) / 100;
    const fresh = p?.answered ? 0 : 1;
    const priority = personal + weakTopic * (mode === "quick" ? 1 : 2) + common + fresh;
    return { item, priority, tie: random() };
  }).sort((a, b) => b.priority - a.priority || a.tie - b.tie);

  const count = unlocked ? total : Math.min(total, PREP_PREVIEW);
  if (mode === "week") {
    // The best-ranked question from each topic first, then round-robin.
    const next = new Map<string, number>();
    const positions = ranked.map(row => {
      const position = next.get(row.item.topic) ?? 0;
      next.set(row.item.topic, position + 1);
      return { item: row.item, position };
    });
    positions.sort((a, b) => a.position - b.position);
    return { total, questions: positions.slice(0, count).map(row => row.item) };
  }
  return { total, questions: ranked.slice(0, count).map(row => row.item) };
}
