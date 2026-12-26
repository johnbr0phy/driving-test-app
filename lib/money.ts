// Profit for the /admin Money page and the Home scoreboard: revenue minus
// variable costs (lib/costs.ts sources) minus the fixed monthly bills John
// enters by hand. Pure functions only, so tests load this without Firebase
// (tests/money-admin.test.cjs); lib/server/moneyAdmin.ts does the reads.
// Every amount is US cents, like every revenue figure in /admin.

import { COST_SOURCES, COST_SOURCE_LABELS, type CostSource, type SourceStatus } from "@/lib/costs";

// ─── Covered by credits ─────────────────────────────────────────────────────

/**
 * Sources paid for by the API credits that come with John's plans each month
 * (John, Dec 12 2026: "we are never going to go over the free API credits that
 * come with our plans"). Their use is still shown, marked covered, but it is
 * not a cost: it is left out of variable costs and profit, and a day without
 * figures never makes a period incomplete.
 */
export const CREDIT_COVERED: readonly CostSource[] = ["claude", "openai"];
export const isCovered = (s: CostSource) => CREDIT_COVERED.includes(s);
/** The sources that count as costs. */
export const PAID_SOURCES: readonly CostSource[] = COST_SOURCES.filter((s) => !isCovered(s));

// ─── Fixed bills ────────────────────────────────────────────────────────────

/** A bill that costs the same every month (Resend, the domain...), stored in adminSettings/fixedCosts. */
export interface FixedCost {
  id: string;
  name: string;
  monthlyCents: number;
}

export const FIXED_COSTS_DOC = "adminSettings/fixedCosts";
export const FIXED_COSTS_MAX = 30;
export const FIXED_COST_NAME_MAX = 60;
/** A sanity cap on one bill, in US dollars a month. */
export const FIXED_COST_MAX_USD = 100_000;

const ID_RE = /^[a-z0-9-]{1,40}$/;
// Letters, digits, spaces and ordinary punctuation; no control characters or markup.
const NAME_RE = /^[^\u0000-\u001f\u007f<>]+$/;

export type FixedCostsResult = { ok: true; costs: FixedCost[] } | { ok: false; error: string };

/**
 * Checks the list the Money page posts: { costs: [{ id?, name, monthlyUsd }] }.
 * Amounts are US dollars (a number or a numeric string, at most two decimals)
 * and come back as cents. Ids are kept when valid and unique, else given one.
 */
export function validateFixedCosts(input: unknown): FixedCostsResult {
  const list = (input as { costs?: unknown } | null)?.costs;
  if (!Array.isArray(list)) return { ok: false, error: "Send { costs: [...] }." };
  if (list.length > FIXED_COSTS_MAX) return { ok: false, error: `At most ${FIXED_COSTS_MAX} bills.` };
  const out: FixedCost[] = [];
  const names = new Set<string>();
  const ids = new Set<string>();
  for (const [i, raw] of list.entries()) {
    const row = (raw ?? {}) as { id?: unknown; name?: unknown; monthlyUsd?: unknown };
    const name = typeof row.name === "string" ? row.name.trim().replace(/\s+/g, " ") : "";
    if (!name) return { ok: false, error: `Bill ${i + 1} needs a name.` };
    if (name.length > FIXED_COST_NAME_MAX) return { ok: false, error: `"${name.slice(0, 20)}..." is longer than ${FIXED_COST_NAME_MAX} characters.` };
    if (!NAME_RE.test(name)) return { ok: false, error: `Bill ${i + 1}'s name has characters that are not allowed.` };
    if (names.has(name.toLowerCase())) return { ok: false, error: `"${name}" is listed twice.` };
    names.add(name.toLowerCase());

    const amountText = typeof row.monthlyUsd === "number" ? String(row.monthlyUsd) : typeof row.monthlyUsd === "string" ? row.monthlyUsd.trim().replace(/^\$/, "") : "";
    if (!/^\d+(\.\d{1,2})?$/.test(amountText)) return { ok: false, error: `"${name}" needs a monthly amount in dollars, like 20 or 12.50.` };
    const usd = Number(amountText);
    if (!Number.isFinite(usd) || usd > FIXED_COST_MAX_USD) return { ok: false, error: `"${name}" is over $${FIXED_COST_MAX_USD.toLocaleString("en-US")} a month.` };

    let id = typeof row.id === "string" && ID_RE.test(row.id) && !ids.has(row.id) ? row.id : "";
    for (let n = i + 1; !id || ids.has(id); n++) id = `bill-${n}`;
    ids.add(id);
    out.push({ id, name, monthlyCents: Math.round(usd * 100) });
  }
  return { ok: true, costs: out };
}

/** Reads a stored list leniently: rows that no longer pass are dropped, never thrown. */
export function readFixedCosts(data: unknown): FixedCost[] {
  const list = (data as { costs?: unknown } | null)?.costs;
  if (!Array.isArray(list)) return [];
  return list.filter(
    (c): c is FixedCost =>
      !!c && typeof c.id === "string" && typeof c.name === "string" && Number.isInteger(c.monthlyCents) && c.monthlyCents >= 0,
  );
}

// ─── Days ───────────────────────────────────────────────────────────────────

const DAY_MS = 86_400_000;
export const dayKeyOf = (t: number) => new Date(t).toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => dayKeyOf(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS);

/** Every UTC day from `from` to `to`, both included, oldest first. */
export function dayRange(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

export function daysInMonth(day: string): number {
  const [y, m] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** The fixed bills' share of one day: each bill's month divided by that month's days. */
export function fixedCentsForDay(costs: FixedCost[], day: string): number {
  const monthly = costs.reduce((n, c) => n + c.monthlyCents, 0);
  return monthly / daysInMonth(day);
}

// ─── What the server sends ──────────────────────────────────────────────────

export interface MoneyData {
  builtAt: string;
  /** The UTC day the payload was built on; the newest day in every map. */
  today: string;
  /** The oldest day read. */
  from: string;
  /** Net revenue after refunds, US cents, by UTC day (internal accounts left out). */
  missingByDay?: Record<string, number>;
  revenueByDay: Record<string, number>;
  purchasesByDay: Record<string, number>;
  costByDay: Record<CostSource, Record<string, number>>;
  /** Days in [from, today] a source has no figures for, so a total that includes them is incomplete, not zero. */
  uncovered: Record<CostSource, string[]>;
  sources: Record<CostSource, SourceStatus>;
  /** Complete Claude API totals by month (the ledger's month total covers days before daily recording). */
  claudeMonths: Record<string, number>;
}

/** What /api/admin/money answers: the cached data plus the fixed bills, read fresh. */
export type MoneyResponse = MoneyData & { fixedCosts: FixedCost[]; fixedCostsUpdatedAt: string | null };

// ─── Periods ────────────────────────────────────────────────────────────────

export interface Period {
  key: string;
  label: string;
  from: string;
  to: string;
  /** The period has not ended yet (it holds today). */
  inProgress: boolean;
  kind: "week" | "month" | "window";
}

const fmtShort = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** The last `n` weeks, Monday to Sunday (UTC), newest first. */
export function weekPeriods(today: string, n = 12): Period[] {
  const dow = (new Date(`${today}T12:00:00Z`).getUTCDay() + 6) % 7; // Monday 0
  const monday = addDays(today, -dow);
  return Array.from({ length: n }, (_, i) => {
    const from = addDays(monday, -7 * i);
    const to = addDays(from, 6);
    return { key: from, label: `Week of ${fmtShort(from)}`, from, to, inProgress: to >= today, kind: "week" as const };
  });
}

/** The last `n` calendar months (UTC), newest first. */
export function monthPeriods(today: string, n = 6): Period[] {
  const [y, m] = today.split("-").map(Number);
  return Array.from({ length: n }, (_, i) => {
    const start = new Date(Date.UTC(y, m - 1 - i, 1));
    const from = start.toISOString().slice(0, 10);
    const to = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).toISOString().slice(0, 10);
    const label = start.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
    return { key: from.slice(0, 7), label, from, to, inProgress: to >= today, kind: "month" as const };
  });
}

/**
 * The scoreboard windows, the same days as lib/server/opportunities.ts:
 * the last 7 (or 30) days up to today, and the 7 (or 30) before.
 */
export function windowPeriods(today: string): Record<"cur7" | "prev7" | "cur30" | "prev30", Period> {
  const w = (key: string, fromAgo: number, toAgo: number): Period => ({
    key,
    label: key,
    from: addDays(today, -fromAgo),
    to: addDays(today, -toAgo),
    inProgress: toAgo === 0,
    kind: "window",
  });
  return { cur7: w("cur7", 6, 0), prev7: w("prev7", 13, 7), cur30: w("cur30", 29, 0), prev30: w("prev30", 59, 30) };
}

/** The oldest day the Money page needs: its weeks, its months and the scoreboard's earlier 30 days. */
export function moneyFrom(today: string, weeks = 12, months = 6): string {
  return [weekPeriods(today, weeks).at(-1)!.from, monthPeriods(today, months).at(-1)!.from, windowPeriods(today).prev30.from].sort()[0];
}

// ─── Profit ─────────────────────────────────────────────────────────────────

export interface ProfitRow extends Period {
  revenue: number;
  purchases: number;
  /** Every source's figures, covered ones included, for showing. */
  costs: Record<CostSource, number>;
  /** Paid sources only: covered AI use is not a cost. */
  variable: number;
  /** API use the plan credits paid for (CREDIT_COVERED), as recorded; not in profit. */
  covered: number;
  fixed: number;
  /** revenue - variable - fixed. With no fixed bills entered it is profit before fixed bills. */
  profit: number;
  /** Paid sources with no figures for some of the period's days (or the period reaches before the data). */
  missingPayments?: number;
  missing: CostSource[];
}

/** Parse an optional, manually chosen reserve rate into whole basis points. */
export function parseTaxReserveRate(value: string): number | null {
  const text = value.trim();
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(text)) return null;
  const rate = Number(text);
  return rate <= 100 ? Math.round(rate * 100) : null;
}

/** Cash planning only. Never reserve against negative or incomplete tracked profit. */
export function estimatedTaxReserve(row: Pick<ProfitRow, "profit" | "missing" | "missingPayments">, rateBps: number | null): number | null {
  if (rateBps === null || row.missingPayments || row.missing.length > 0) return null;
  return Math.round(Math.max(0, row.profit) * rateBps / 10_000);
}

/** Revenue, costs and profit for one period. Days after `data.today` do not count yet. */
export function profitRow(p: Period, data: MoneyData, fixedCosts: FixedCost[]): ProfitRow {
  const to = p.to < data.today ? p.to : data.today;
  const days = p.from <= to ? dayRange(p.from, to) : [];
  const costs = Object.fromEntries(COST_SOURCES.map((s) => [s, 0])) as Record<CostSource, number>;
  const uncovered = Object.fromEntries(COST_SOURCES.map((s) => [s, new Set(data.uncovered[s] ?? [])])) as Record<CostSource, Set<string>>;
  const missing = new Set<CostSource>();
  let revenue = 0;
  let purchases = 0;
  let fixed = 0;
  for (const d of days) {
    revenue += data.revenueByDay[d] ?? 0;
    purchases += data.purchasesByDay[d] ?? 0;
    fixed += fixedCentsForDay(fixedCosts, d);
    for (const s of COST_SOURCES) {
      costs[s] += data.costByDay[s]?.[d] ?? 0;
      // Before the data starts is as unknown as a day that failed to read.
      if (uncovered[s].has(d) || d < data.from) missing.add(s);
    }
  }
  // A whole month: the Claude ledger's month total is complete even before daily recording.
  if (p.kind === "month" && data.claudeMonths[p.key] !== undefined) {
    costs.claude = data.claudeMonths[p.key];
    missing.delete("claude");
  }
  const variable = PAID_SOURCES.reduce((n, s) => n + costs[s], 0);
  const covered = CREDIT_COVERED.reduce((n, s) => n + costs[s], 0);
  const fixedCents = Math.round(fixed);
  return {
    ...p,
    revenue,
    purchases,
    costs,
    variable,
    covered,
    fixed: fixedCents,
    missingPayments: days.reduce((n, d) => n + (data.missingByDay?.[d] ?? 0), 0),
    profit: revenue - variable - fixedCents,
    missing: PAID_SOURCES.filter((s) => missing.has(s)),
  };
}

/** "Vercel and Firebase", for the notes under a tile or a row. */
export function missingLabel(missing: CostSource[]): string {
  const names = missing.map((s) => COST_SOURCE_LABELS[s]);
  return names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** Variable cost windows for the Home scoreboard, next to the opportunities Win objects. */
export function costWindows(data: MoneyData, fixedCosts: FixedCost[]) {
  const w = windowPeriods(data.today);
  return {
    cur7: profitRow(w.cur7, data, fixedCosts),
    prev7: profitRow(w.prev7, data, fixedCosts),
    cur30: profitRow(w.cur30, data, fixedCosts),
    prev30: profitRow(w.prev30, data, fixedCosts),
  };
}

/**
 * Which days in [from, today] a source can vouch for. Stripe fees count from
 * every balance transaction, so a working read covers every day. Vercel and
 * Firebase count from their first day with any charge (the billing export
 * starts the day it was turned on), minus days that failed to read. Claude and
 * OpenAI are by day from `apiDailySince`; earlier days count only when the
 * ledgers hold no spend without a day (Claude by month, OpenAI overall).
 */
export function uncoveredDays(opts: {
  days: string[];
  sources: Record<CostSource, SourceStatus>;
  costByDay: Record<CostSource, Record<string, number>>;
  vercelFailedDays: string[];
  apiDailySince: string;
  claudeMonths: Record<string, number>;
  openaiUndatedCents: number;
}): Record<CostSource, string[]> {
  const { days, sources, costByDay } = opts;
  const out = Object.fromEntries(COST_SOURCES.map((s) => [s, [] as string[]])) as Record<CostSource, string[]>;
  const firstDay = (s: CostSource) => Object.keys(costByDay[s] ?? {}).filter((d) => (costByDay[s][d] ?? 0) !== 0).sort()[0] ?? null;
  const failed = new Set(opts.vercelFailedDays);
  // Claude spend recorded by day, per month, to compare with the month total.
  const claudeDaySums: Record<string, number> = {};
  for (const [d, c] of Object.entries(costByDay.claude ?? {})) claudeDaySums[d.slice(0, 7)] = (claudeDaySums[d.slice(0, 7)] ?? 0) + c;
  for (const s of COST_SOURCES) {
    if (sources[s]?.state !== "ok") {
      out[s] = [...days];
      continue;
    }
    if (s === "stripe") continue;
    if (s === "vercel" || s === "firebase") {
      const first = firstDay(s);
      out[s] = days.filter((d) => !first || d < first || (s === "vercel" && failed.has(d)));
      continue;
    }
    if (s === "claude") {
      out[s] = days.filter((d) => {
        if (d >= opts.apiDailySince) return false;
        const m = d.slice(0, 7);
        const total = opts.claudeMonths[m];
        return total === undefined || total - (claudeDaySums[m] ?? 0) > 1;
      });
      continue;
    }
    // openai
    out[s] = opts.openaiUndatedCents > 1 ? days.filter((d) => d < opts.apiDailySince) : [];
  }
  return out;
}
