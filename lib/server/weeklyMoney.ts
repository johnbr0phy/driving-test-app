import { isInternalEmail } from "@/lib/internal";
import { paymentNetUsdCents } from "@/lib/pricing";
import { API_DAILY_SINCE, COST_SOURCES, COST_SOURCE_LABELS, fmtUsd, type CostDay, type CostSource, type SourceStatus } from "@/lib/costs";

// How the business did last week, for the Monday owner digest (and later the
// admin pages). Pure functions only, pinned by tests/weekly-money.test.cjs;
// the Firestore, Stripe, Vercel and BigQuery reads are in
// lib/server/ownerWatch.ts (readWeeklyMoney) and lib/server/costsAdmin.ts.
//
// A week is 7 full days in Eastern time, ending yesterday. Sales follow
// lib/server/conversion.ts for revenue, including FX differences on full refunds.
// Use paymentNetUsdCents() and exclude fully refunded sales from counts,
// internal accounts left out. Costs are the variable costs of the /admin
// Costs tab (lib/costs.ts) for the same dates; those sources file spend by
// UTC day (Vercel by its billing day), so a cost day and a sales day can be a
// few hours apart. Fixed monthly bills are not included.

export const TIME_ZONE = "America/New_York";
const DAY = 86_400_000;

/** The date (YYYY-MM-DD) in Eastern time of an instant. */
export function easternDay(ms: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date(ms));
}

/** A YYYY-MM-DD date moved by whole days. */
export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T12:00:00.000Z`) + n * DAY).toISOString().slice(0, 10);
}

export interface WeekRange {
  /** First day, YYYY-MM-DD, Eastern time. */
  from: string;
  /** Last day, included. */
  to: string;
}

/** Last week (the 7 days ending yesterday, Eastern time) and the 7 days before it. */
export function moneyWeeks(now: number): { cur: WeekRange; prev: WeekRange } {
  const today = easternDay(now);
  return {
    cur: { from: addDays(today, -7), to: addDays(today, -1) },
    prev: { from: addDays(today, -14), to: addDays(today, -8) },
  };
}

/**
 * The lowest createdAt (an ISO string, as the Stripe webhook writes it) a
 * payment in either week can have. A day early, so no time zone offset can
 * drop a payment; weeklyMoney() filters by the exact Eastern day.
 */
export function paymentsSinceIso(now: number): string {
  return `${addDays(moneyWeeks(now).prev.from, -1)}T00:00:00.000Z`;
}

export interface PaymentDoc {
  userId?: unknown;
  email?: unknown;
  status?: unknown;
  createdAt?: unknown;
  amount?: unknown;
  currency?: unknown;
  amountUsdCents?: unknown;
  refundedCents?: unknown;
  refundedUsdCents?: unknown;
}

export interface MissingCost {
  source: CostSource;
  /** Why, in plain words. */
  why: string;
}

export interface WeekMoney extends WeekRange {
  purchases: number;
  missingPayments: number;
  revenueCents: number;
  /** Null when the costs could not be read at all. */
  costCents: number | null;
  /** Revenue minus the costs that could be read; null with costCents. */
  profitCents: number | null;
  /** Cost sources that are not in costCents. */
  missingSources: MissingCost[];
}

export interface WeeklyMoney {
  cur: WeekMoney;
  prev: WeekMoney;
}

export interface WeeklyMoneyInput {
  payments: PaymentDoc[];
  /** Cost rows by day (CostsPayload.days); null when the costs could not be read. */
  costDays: CostDay[] | null;
  /** Each source's state (CostsPayload.sources). A source that is not ok is reported missing. */
  costSources?: Partial<Record<CostSource, SourceStatus>>;
  /** Uids of internal accounts (lib/server/internalUsers). */
  internalUids?: Set<string>;
  now: number;
}

const createdMs = (v: unknown): number | null => {
  if (typeof v === "number") return v;
  if (typeof v === "string") {
    const t = Date.parse(v);
    return Number.isNaN(t) ? null : t;
  }
  if (v && typeof v === "object" && "toMillis" in v && typeof (v as { toMillis: unknown }).toMillis === "function") {
    return (v as { toMillis(): number }).toMillis();
  }
  return null;
};

function whyMissing(status: SourceStatus | undefined): string | null {
  if (!status || status.state === "ok") return null;
  return status.state === "off" ? "not set up" : "could not be read";
}

function week(range: WeekRange, input: WeeklyMoneyInput): WeekMoney {
  let missingPayments = 0;
  let purchases = 0;
  let revenueCents = 0;
  for (const p of input.payments) {
    if (p.status !== "succeeded" && p.status !== "partially_refunded" && p.status !== "refunded") continue;
    const uid = typeof p.userId === "string" ? p.userId : null;
    if ((uid && input.internalUids?.has(uid)) || isInternalEmail(typeof p.email === "string" ? p.email : null)) continue;
    const at = createdMs(p.createdAt);
    if (at === null) continue;
    const day = easternDay(at);
    if (day < range.from || day > range.to) continue;
    if (p.status !== "refunded") purchases++;
    const net = paymentNetUsdCents(p);
    if (net === null) missingPayments++;
    else revenueCents += net;
  }

  if (!input.costDays) {
    return { ...range, missingPayments, purchases, revenueCents, costCents: null, profitCents: null, missingSources: COST_SOURCES.map((source) => ({ source, why: "could not be read" })) };
  }
  const missingSources: MissingCost[] = [];
  for (const source of COST_SOURCES) {
    const why = whyMissing(input.costSources?.[source]);
    if (why) missingSources.push({ source, why });
    // Claude and OpenAI spend has a daily record only since API_DAILY_SINCE.
    else if ((source === "claude" || source === "openai") && range.from < API_DAILY_SINCE) {
      missingSources.push({ source, why: `no daily record before ${shortDate(API_DAILY_SINCE)}` });
    }
  }
  const missing = new Set(missingSources.map((m) => m.source));
  let costCents = 0;
  for (const row of input.costDays) {
    if (row.day < range.from || row.day > range.to) continue;
    for (const source of COST_SOURCES) if (!missing.has(source)) costCents += row[source] ?? 0;
  }
  return { ...range, missingPayments, purchases, revenueCents, costCents, profitCents: missingPayments ? null : revenueCents - costCents, missingSources };
}

/** Sales, variable costs and profit for last week and the week before. */
export function weeklyMoney(input: WeeklyMoneyInput): WeeklyMoney {
  const { cur, prev } = moneyWeeks(input.now);
  return { cur: week(cur, input), prev: week(prev, input) };
}

// ── The digest's lines ───────────────────────────────────────────────────────

/** The newest gscReports doc's totals (scripts/gsc-report.ts): 28 days against the 28 before. */
export interface GscTotals {
  clicks: number;
  prevClicks: number;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Dec 9" from 2026-12-09. */
export function shortDate(day: string): string {
  return `${MONTHS[Number(day.slice(5, 7)) - 1]} ${Number(day.slice(8, 10))}`;
}

const sales = (n: number) => `${n} ${n === 1 ? "sale" : "sales"}`;
const count = (n: number) => n.toLocaleString("en-US");

export interface MoneySection {
  title: string;
  lines: string[];
}

/**
 * The digest's "Last week" section. `money` is null when the payments could
 * not be read; `gsc` is null when there is no Search Console report yet, and
 * then its line is left out.
 */
export function lastWeekSection(money: WeeklyMoney | null, gsc: GscTotals | null, now: number): MoneySection {
  const { cur: range } = moneyWeeks(now);
  const title = `Last week (${shortDate(range.from)} to ${shortDate(range.to)})`;
  const lines: string[] = [];
  if (!money) {
    lines.push("Sales, costs and profit could not be read this week.");
  } else {
    const { cur, prev } = money;
    lines.push(`Sales: ${sales(cur.purchases)}, ${fmtUsd(cur.revenueCents)} (week before: ${prev.purchases}, ${fmtUsd(prev.revenueCents)})`);
    if (cur.missingPayments || prev.missingPayments) lines.push("Incomplete sales. Payments missing USD settlement details are excluded.");
    if (cur.costCents === null) {
      lines.push("Costs: could not be read, so profit is not worked out.");
    } else {
      const label = (m: MissingCost) => `${COST_SOURCE_LABELS[m.source]} (${m.why})`;
      const prevCost = prev.costCents === null ? "could not be read" : fmtUsd(prev.costCents);
      let costs = `Costs: ${fmtUsd(cur.costCents)} (week before: ${prevCost})`;
      if (cur.missingSources.length) costs += `. Not counted: ${cur.missingSources.map(label).join(", ")}`;
      const curMissing = new Set(cur.missingSources.map((m) => m.source));
      const prevOnly = prev.missingSources.filter((m) => !curMissing.has(m.source));
      if (prevOnly.length && prev.costCents !== null) costs += `. The week before also leaves out ${prevOnly.map(label).join(", ")}`;
      lines.push(costs);
      const anyMissing = cur.missingSources.length > 0 || prev.missingSources.length > 0;
      const prevProfit = prev.profitCents === null ? "not worked out" : fmtUsd(prev.profitCents);
      lines.push(
        `Profit before fixed bills${anyMissing ? " and the costs not counted" : ""}: ${cur.profitCents === null ? "not worked out" : fmtUsd(cur.profitCents)} (week before: ${prevProfit})`,
      );
    }
  }
  if (gsc) lines.push(`Google: ${count(gsc.clicks)} clicks in the last 28 days (previous 28: ${count(gsc.prevClicks)})`);
  return { title, lines };
}
