// Daily running costs for the /admin Costs tab (lib/server/costsAdmin.ts).
// Pure functions only, so tests load this without Firebase, Stripe or Vercel.
// Every amount is US cents, like the revenue figures elsewhere in /admin.

export const COST_SOURCES = ["vercel", "firebase", "claude", "openai", "stripe"] as const;
export type CostSource = (typeof COST_SOURCES)[number];

export const COST_SOURCE_LABELS: Record<CostSource, string> = {
  vercel: "Vercel",
  firebase: "Firebase",
  claude: "Claude API",
  openai: "OpenAI API",
  stripe: "Stripe fees",
};

/** How many days the tab shows, today included. */
export const COST_DAYS = 31;

/** Claude and OpenAI spend has been recorded by day since this date (apiSpend days). */
export const API_DAILY_SINCE = "2026-12-09";

export type CostDay = { day: string; total: number } & Record<CostSource, number>;

export type SourceStatus = {
  /** ok: figures shown. off: not set up (a key is missing). error: the read failed. */
  state: "ok" | "off" | "error";
  note?: string;
};

export type CostsPayload = {
  days: CostDay[];
  sources: Record<CostSource, SourceStatus>;
  /** Vercel spend over the window by service, largest first. */
  vercelServices: { name: string; cents: number }[];
  /** This UTC month so far, by source. */
  monthToDate: Record<CostSource, number>;
  apiDailySince: string;
  builtAt: string;
};

export const toCents = (usd: number) => Math.round(usd * 100);

/** The last `n` UTC days up to `now`, oldest first. */
export function lastDays(n = COST_DAYS, now = new Date()): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(new Date(now.getTime() - i * 86_400_000).toISOString().slice(0, 10));
  return out;
}

/**
 * Vercel services billed at a flat monthly price that John enters as a fixed
 * bill on the Money page (John, Dec 12 2026: the $20 Pro plan and the $20
 * Flat Rate CDN 10M tier). The charges feed spreads them over every day, so
 * counting them here as well would count them twice. The CDN name is exact on
 * purpose: if Vercel moves the team to another tier, its new fee shows in the
 * Vercel column until the fixed bill is updated.
 */
export const VERCEL_FIXED_SERVICES: ReadonlySet<string> = new Set(["Pro", "Flat Rate CDN 10M"]);

export type VercelCharge = {
  BilledCost?: string | number;
  BillingCurrency?: string;
  ChargePeriodStart?: string;
  ServiceName?: string;
};

/**
 * Sums Vercel FOCUS charge rows (GET /v1/billing/charges, one JSON object a
 * line) by day and by service, in US cents. A Vercel billing day starts at
 * 08:00 UTC and is filed under the date it starts on. Rows in another
 * currency are skipped and counted. Plan fees in VERCEL_FIXED_SERVICES are
 * left out, because they are entered as fixed bills on the Money page.
 */
export function sumVercelCharges(jsonl: string): { byDay: Record<string, number>; byService: Record<string, number>; skipped: number } {
  const dayUsd: Record<string, number> = {};
  const serviceUsd: Record<string, number> = {};
  let skipped = 0;
  for (const line of jsonl.split("\n")) {
    if (!line.trim()) continue;
    let row: VercelCharge;
    try {
      row = JSON.parse(line) as VercelCharge;
    } catch {
      skipped++;
      continue;
    }
    const usd = Number(row.BilledCost);
    const day = String(row.ChargePeriodStart ?? "").slice(0, 10);
    if (!Number.isFinite(usd) || !/^\d{4}-\d{2}-\d{2}$/.test(day) || (row.BillingCurrency && row.BillingCurrency !== "USD")) {
      skipped++;
      continue;
    }
    const name = row.ServiceName || "Other";
    if (VERCEL_FIXED_SERVICES.has(name)) continue;
    dayUsd[day] = (dayUsd[day] ?? 0) + usd;
    serviceUsd[name] = (serviceUsd[name] ?? 0) + usd;
  }
  const cents = (m: Record<string, number>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, toCents(v)]));
  return { byDay: cents(dayUsd), byService: cents(serviceUsd), skipped };
}

export type BillingExportRow = { day?: unknown; currency?: unknown; usd?: unknown };

/**
 * Sums Google Cloud billing export rows (day, currency, cost after credits in
 * that currency) into cents by day. Rows in another currency are skipped and
 * counted, like Vercel's.
 */
export function sumBillingExport(rows: BillingExportRow[]): { byDay: Record<string, number>; skipped: number } {
  const usdByDay: Record<string, number> = {};
  let skipped = 0;
  for (const row of rows) {
    const day = String(row.day ?? "");
    const usd = Number(row.usd);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(usd) || String(row.currency ?? "USD") !== "USD") {
      skipped++;
      continue;
    }
    usdByDay[day] = (usdByDay[day] ?? 0) + usd;
  }
  return { byDay: Object.fromEntries(Object.entries(usdByDay).map(([d, v]) => [d, toCents(v)])), skipped };
}

/** Adds a ledger's `days` map (US dollars by UTC day) into cents by day. */
export function addDailyUsd(into: Record<string, number>, days: Record<string, number> | undefined): Record<string, number> {
  for (const [day, usd] of Object.entries(days ?? {})) {
    if (Number.isFinite(usd)) into[day] = (into[day] ?? 0) + toCents(usd);
  }
  return into;
}

/** One row per day of the window, every source filled in (0 when absent). */
export function costDays(days: string[], bySource: Record<CostSource, Record<string, number>>): CostDay[] {
  return days.map((day) => {
    const row = { day, total: 0 } as CostDay;
    for (const s of COST_SOURCES) {
      row[s] = bySource[s][day] ?? 0;
      row.total += row[s];
    }
    return row;
  });
}

export function sumRows(rows: CostDay[], key: CostSource | "total"): number {
  return rows.reduce((n, r) => n + r[key], 0);
}

export const fmtUsd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
