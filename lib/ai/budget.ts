import { JOB_BUDGETS_USD, STOP_AT_USD, UNTRACKED_USD, monthKey } from '@/lib/apiBudget';

export type Provider = 'claude' | 'openai';
export interface BudgetWindow { path: string; limit: number; untracked: number; expiresAt: number }

/**
 * The owner's rule (Dec 12 2026): each month the subscriptions include $200 of Claude API credit and
 * $200 of OpenAI API credit, and AI spend must never go over $400 a month in total. Each provider has
 * its own calendar-month ledger and stops at its own line, under its $200, so the two together stay
 * under the combined limit (tests/ai-provider-fallback.test.cjs checks the sum).
 */
export const OPENAI_MONTHLY_LIMIT_USD = 200;
/** Nothing new starts on OpenAI once the month's total reaches this, the same margin as Claude's STOP_AT_USD. */
export const OPENAI_STOP_AT_USD = 165;
/** Claude and OpenAI together, a month. */
export const COMBINED_MONTHLY_LIMIT_USD = 400;
/** OpenAI spend outside the monthly ledger: the Nov 28 to Dec 5 2026 grant ($50 at most) counts in December. */
export const OPENAI_UNTRACKED_USD: Readonly<Record<string, number>> = { '2026-12': 50 };

/** Both providers reset on the 1st (UTC) with a fresh calendar-month window. */
export function budgetWindow(provider: Provider, now = new Date()): BudgetWindow {
  const month = monthKey(now);
  const expiresAt = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1);
  if (provider === 'claude') return { path: `apiSpend/${month}`, limit: STOP_AT_USD, untracked: UNTRACKED_USD[month] ?? 0, expiresAt };
  return { path: `openaiSpend/${month}`, limit: OPENAI_STOP_AT_USD, untracked: OPENAI_UNTRACKED_USD[month] ?? 0, expiresAt };
}

export function remainingUsd(window: BudgetWindow, data: { totalUsd?: number; jobs?: Record<string, number> }, job: string): number {
  return Math.max(0, Math.min(window.limit - window.untracked - (data.totalUsd ?? 0),
    (JOB_BUDGETS_USD[job] ?? 0) - (data.jobs?.[job] ?? 0)));
}

export class AiUnavailable extends Error {}
/** The provider refused this request as written. Sending it again unchanged cannot work. */
export class AiRejected extends Error {
  constructor(readonly provider: Provider, readonly status: number, readonly reason = '') { super(`${provider} rejected the request (${status})`); }
}
/** The provider's own error message, without anything it quotes from the request. For logs. */
export function refusalReason(body: string): string {
  try {
    const m = (JSON.parse(body) as { error?: { message?: unknown } }).error?.message;
    return typeof m === 'string' ? m.replace(/(["'`])[\s\S]*?\1/g, '$1...$1').replace(/\s+/g, ' ').slice(0, 200) : '';
  } catch { return ''; }
}
export function mayFallback(status: number): boolean {
  return [401, 402, 403, 408, 429].includes(status) || status >= 500;
}
