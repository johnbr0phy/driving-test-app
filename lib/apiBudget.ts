/**
 * Claude API spend budget (docs/claude/question-quality.md, "API budget").
 *
 * The Console caps the organization at MONTHLY_LIMIT_USD a month; past it every
 * request fails until the 1st. Every job that calls the API checks its share
 * here before it starts, passes the result as a hard cap (Claude Code's
 * --max-budget-usd, or a running total in scripts), and records what it spent
 * in Firestore apiSpend/{YYYY-MM} (lib/server/apiBudget.ts).
 *
 * Pure functions only, so tests load this without Firebase.
 */

export const MONTHLY_LIMIT_USD = 200;

/** Nothing new starts once the month's total reaches this; kept far under the Console cap since Dec 2026. */
export const STOP_AT_USD = 165;

/**
 * Each job's share of a month (outside November to January, see YEAR_END_BUDGETS_USD). Sums to 153, under STOP_AT_USD. Each share covers its runs at their per-run caps,
 * so no job runs out part way through a month. Steps that change
 * what customers see (bank fixes, source updates, exam upkeep, new tests) keep
 * their model and per-run caps; the savings come from schedules, the admin-only
 * daily update and the audit's batched first pass.
 */
export const JOB_BUDGETS_USD: Readonly<Record<string, number>> = {
  // Admin page only: Sonnet, numbers only; the web search runs on Mondays. About 22 runs at well under $0.25.
  'daily-brief': 6,
  // Mon, Wed, Fri at up to $8; spend follows the pages that changed.
  'source-triage': 40,
  // Daily signals ($2), Monday sweep ($8), fix ($5) and verify ($2) when there are findings.
  // Small-model blind pass, judge on anything less than a sure match, both batched at half price.
  'question-audit': 60,
  // Weekly (was Tue, Thu, Sat) at up to $8: about 2 test builds a month.
  'search-gaps': 16,
  // Weekly, fix $8 and verify $3 in a week with tasks.
  'exam-upkeep': 22,
  // AI answer check (lib/aiAnswers.ts): 25 questions on Mondays, about $1.70 a run.
  'ai-answers': 9,
};

/**
 * Months of the year-end review (scripts/year-review.ts, lib/yearReview.ts): November to January, when exam
 * bodies publish next year's outlines, laws and fees. In those months the shares below replace
 * JOB_BUDGETS_USD: money moves from the random audit sweep, source triage (the review reads the same pages),
 * new test builds and the AI answer check to the review and to the upkeep that makes the changes it finds.
 * The rest of the year 'year-review' has no share, so its workflow does nothing.
 */
export const YEAR_END_MONTHS: readonly number[] = [11, 12, 1];
export const YEAR_END_BUDGETS_USD: Readonly<Record<string, number>> = {
  ...JOB_BUDGETS_USD,
  'source-triage': 30,
  'question-audit': 45,
  'search-gaps': 6,
  'ai-answers': 3,
  // Up to three runs a week in season, each fix $8 and verify $3 at most.
  'exam-upkeep': 40,
  // Sonnet screen with one web search, about $0.10 an exam: the whole catalog in one season.
  'year-review': 35,
};

/** The shares that apply in a month ("YYYY-MM"). */
export function jobBudgetsUsd(month: string = monthKey()): Readonly<Record<string, number>> {
  return YEAR_END_MONTHS.includes(Number(month.slice(5, 7))) ? YEAR_END_BUDGETS_USD : JOB_BUDGETS_USD;
}

/** A run with less than this to spend would stop before doing anything useful, so it does not start. */
export const MIN_RUN_USD = 1;

/** Spend before the ledger existed (Console figure, Nov 20 2026), counted in the month's total. */
export const UNTRACKED_USD: Readonly<Record<string, number>> = { '2026-11': 165 };

/** Claude Opus 5.5 list prices, US dollars per million tokens; web search per request. */
export const PRICES = {
  input: 4,
  output: 20,
  cacheWrite: 5,
  cacheRead: 0.2,
  webSearch: 0.01,
};

/** Claude Sonnet 5.5 list prices, same units as PRICES. */
export const SONNET_PRICES: typeof PRICES = {
  input: 2,
  output: 10,
  cacheWrite: 2.5,
  cacheRead: 0.1,
  webSearch: 0.01,
};

/** Claude Haiku 5.5 list prices (prompts up to 100K tokens), same units as PRICES. */
export const HAIKU_PRICES: typeof PRICES = {
  input: 0.1,
  output: 0.5,
  cacheWrite: 0.125,
  cacheRead: 0.01,
  webSearch: 0.01,
};

export interface MonthSpend {
  totalUsd: number;
  jobs: Record<string, number>;
}

export interface UsageLike {
  input_tokens?: number | null;
  output_tokens?: number | null;
  cache_creation_input_tokens?: number | null;
  cache_read_input_tokens?: number | null;
  server_tool_use?: { web_search_requests?: number | null } | null;
}

export function monthKey(date = new Date()): string {
  return date.toISOString().slice(0, 7);
}

/** Dollar cost of one response's usage, at Opus 5.5 prices unless others are given. */
export function usageCostUsd(u: UsageLike | null | undefined, prices: typeof PRICES = PRICES): number {
  if (!u) return 0;
  const m = 1_000_000;
  return (
    ((u.input_tokens ?? 0) * prices.input) / m +
    ((u.output_tokens ?? 0) * prices.output) / m +
    ((u.cache_creation_input_tokens ?? 0) * prices.cacheWrite) / m +
    ((u.cache_read_input_tokens ?? 0) * prices.cacheRead) / m +
    (u.server_tool_use?.web_search_requests ?? 0) * prices.webSearch
  );
}

/**
 * Most a run of `job` may spend now: the smallest of its per-run cap, what is
 * left of the job's month, and what is left before STOP_AT_USD. 0 means skip.
 */
export function allowanceUsd(spend: MonthSpend, job: string, perRunCapUsd: number, month: string = monthKey()): number {
  const jobLeft = (jobBudgetsUsd(month)[job] ?? 0) - (spend.jobs[job] ?? 0);
  const totalLeft = STOP_AT_USD - spend.totalUsd;
  const left = Math.min(perRunCapUsd, jobLeft, totalLeft);
  return left >= MIN_RUN_USD ? Math.floor(left * 100) / 100 : 0;
}

/** Sums total_cost_usd over the result messages of a Claude Code run (the action's execution file). */
export function claudeCodeRunCostUsd(execution: unknown): number {
  const items = Array.isArray(execution) ? execution : [execution];
  let sum = 0;
  for (const item of items) {
    if (item && typeof item === 'object' && (item as { type?: string }).type === 'result') {
      const cost = (item as { total_cost_usd?: unknown }).total_cost_usd;
      if (typeof cost === 'number' && Number.isFinite(cost)) sum += cost;
    }
  }
  return sum;
}
