// A replay of existing practice questions. A round is a snapshot and cannot
// mark a training step complete or unlock a drill by creating progress in it.
export const PREP_LENGTH = { quick: 10, tomorrow: 20, week: 30 } as const;
export type PrepMode = keyof typeof PREP_LENGTH;

export interface PrepCandidate {
  id: string;
  topic: string;
}

export type PrepHistory = ReadonlyMap<string, { answered: number; wrong: number }>;
export type CommonMistake = { questionId: string; errorRate: number };

/** Prioritize mistakes from the open list, then earlier personal misses.
 * Questions already answered correctly are a last resort. */
export function prepRound<T extends PrepCandidate>(
  items: readonly T[],
  mode: PrepMode,
  history: PrepHistory,
  mistakes: readonly CommonMistake[],
  attempts: ReadonlyMap<string, boolean> = new Map(),
  random: () => number = Math.random,
) {
  const pool = new Map(items.map(item => [item.id, item]));
  const topics = new Map<string, { wrong: number; answered: number }>();
  for (const item of pool.values()) {
    const seen = history.get(item.id);
    if (!seen) continue;
    const t = topics.get(item.topic) ?? { wrong: 0, answered: 0 };
    t.wrong += seen.wrong;
    t.answered += seen.answered;
    topics.set(item.topic, t);
  }

  // Preserve report order within each group. Only practice items can enter
  // the round, even if a test-only question appears in Common Mistakes.
  const report = new Map<string, number>();
  const ordered: T[] = [];
  for (const row of mistakes) {
    const item = pool.get(row.questionId);
    if (!item) continue;
    pool.delete(item.id);
    report.set(item.id, row.errorRate);
    ordered.push(item);
  }
  const rest = [...pool.values()].map(item => {
    const seen = history.get(item.id);
    const perf = seen?.wrong ? seen : topics.get(item.topic);
    const priority = perf ? perf.wrong / (2 + perf.answered) : 0;
    return { item, priority, tie: random() };
  }).sort((a, b) => b.priority - a.priority || a.tie - b.tie);

  const retry: T[] = [], personal: T[] = [], common: T[] = [], fresh: T[] = [];
  const practiced: T[] = [], justCorrect: T[] = [];
  for (const item of [...ordered, ...rest.map(row => row.item)]) {
    const answer = attempts.get(item.id);
    const seen = history.get(item.id);
    if (answer === false) retry.push(item);
    else if (answer === true) justCorrect.push(item);
    else if (seen?.wrong) personal.push(item);
    else if (seen?.answered) practiced.push(item);
    else if (report.has(item.id)) common.push(item);
    else fresh.push(item);
  }

  const first = [...retry, ...personal, ...common];
  if (mode === "week") {
    // Fill from the least represented topics first for a broader review.
    const counts = new Map<string, number>();
    for (const { topic } of first) counts.set(topic, (counts.get(topic) ?? 0) + 1);
    const positions = fresh.map(item => {
      const position = counts.get(item.topic) ?? 0;
      counts.set(item.topic, position + 1);
      return { item, position };
    });
    positions.sort((a, b) => a.position - b.position);
    first.push(...positions.map(row => row.item));
  } else {
    first.push(...fresh);
  }
  const questions = [...first, ...practiced, ...justCorrect].slice(0, PREP_LENGTH[mode]);
  const rates = new Map<string, number>();
  for (const { id } of questions) {
    const rate = report.get(id);
    if (rate !== undefined) rates.set(id, rate);
  }
  return { questions, rates };
}
