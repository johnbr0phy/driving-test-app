// Server-safe measurement rules. Counts are per signed-in learner per Eastern day.
export const TIGER_ENGAGEMENT_WINDOW_MS = 30 * 60_000;
export const TIGER_CHECK_GAP_MS = 30_000;
export const TIGER_ENGAGEMENT_DAYS = 'tigerTimeEngagementDays';

export const TIGER_METRICS = [
  'checks', 'checkers', 'repeatCheckers', 'resumed', 'loops', 'loopCheckers',
  'answers', 'correct', 'nearTop', 'nearTopResumed', 'reachedFirst',
] as const;
export type TigerMetric = typeof TIGER_METRICS[number];
export type TigerCounts = Record<TigerMetric, number>;
export type TigerDelta = Partial<TigerCounts>;
export type TigerEngagement = {
  checks: number;
  lastCheckAt: number;
  lastPlace: number;
  answersSinceCheck: number;
  correctSinceCheck: number;
  resumed: boolean;
  looped: boolean;
  nearTop: boolean;
  nearTopResumed: boolean;
  reachedFirst: boolean;
};
export type TigerEngagementDay = TigerCounts & { day: string; startedAt: string };
export type TigerEngagementPayload = { today: string; days: TigerEngagementDay[] };

export function emptyTigerCounts(): TigerCounts {
  return Object.fromEntries(TIGER_METRICS.map(k => [k, 0])) as TigerCounts;
}

/** A visible stats panel, not a background status refresh or a results card. */
export function tigerCheck(before: TigerEngagement | undefined, place: number, now: number): { state: TigerEngagement; delta: TigerDelta } | null {
  if (!Number.isInteger(place) || place < 1) return null;
  if (before && (now - before.lastCheckAt < TIGER_CHECK_GAP_MS || before.checks >= 200)) return null;
  const s: TigerEngagement = before ? { ...before } : {
    checks: 0, lastCheckAt: 0, lastPlace: place, answersSinceCheck: 0, correctSinceCheck: 0,
    resumed: false, looped: false, nearTop: false, nearTopResumed: false, reachedFirst: false,
  };
  const delta: TigerDelta = { checks: 1 };
  if (!s.checks) delta.checkers = 1;
  if (s.checks === 1) delta.repeatCheckers = 1;
  const inWindow = !!before && now - s.lastCheckAt <= TIGER_ENGAGEMENT_WINDOW_MS;
  if (inWindow && s.answersSinceCheck > 0) {
    delta.loops = 1;
    if (!s.looped) delta.loopCheckers = 1;
    s.looped = true;
    if (s.lastPlace > 1 && place === 1 && s.correctSinceCheck > 0 && !s.reachedFirst) {
      delta.reachedFirst = 1;
      s.reachedFirst = true;
    }
  }
  if (place >= 2 && place <= 10 && !s.nearTop) {
    delta.nearTop = 1;
    s.nearTop = true;
  }
  return { state: { ...s, checks: s.checks + 1, lastCheckAt: now, lastPlace: place, answersSinceCheck: 0, correctSinceCheck: 0 }, delta };
}

/** Only newly accepted first attempts count; replays and guest merges do not. */
export function tigerAnswers(before: TigerEngagement | undefined, answers: number, correct: number, now: number): { state: TigerEngagement; delta: TigerDelta } | null {
  if (!before || answers <= 0 || now < before.lastCheckAt || now - before.lastCheckAt > TIGER_ENGAGEMENT_WINDOW_MS) return null;
  const state = { ...before, resumed: true, answersSinceCheck: before.answersSinceCheck + answers, correctSinceCheck: before.correctSinceCheck + correct };
  const delta: TigerDelta = { answers, correct };
  if (!before.resumed) delta.resumed = 1;
  if (before.lastPlace >= 2 && before.lastPlace <= 10 && !before.nearTopResumed) {
    state.nearTopResumed = true;
    delta.nearTopResumed = 1;
  }
  return { state, delta };
}

export function sumTigerDays(days: TigerCounts[]): TigerCounts {
  const total = emptyTigerCounts();
  for (const day of days) for (const k of TIGER_METRICS) total[k] += day[k] || 0;
  return total;
}
