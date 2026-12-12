// "Needs you" on the /admin Home page: a short list of things John should
// look at, built from what the watch crons, Stripe and the site already
// record (lib/server/needsYouAdmin.ts reads them). Pure, so tests load it
// without Firebase (tests/needs-you.test.cjs). Open pull requests are left
// out on purpose: John reviews those on his separate review dashboard.

import { adminHref } from "@/lib/adminTabs";

export type NeedsYouTone = "bad" | "warn" | "good";

export interface NeedsYouItem {
  id: string;
  tone: NeedsYouTone;
  /** One line: what happened. */
  text: string;
  /** Optional second line, smaller. */
  detail?: string;
  /** Where to look: an /admin page, or an outside dashboard when external is set. */
  href?: string;
  external?: boolean;
}

interface Problem {
  id: string;
  title: string;
  detail?: string;
}

export interface NeedsYouInput {
  now: number;
  /** analytics/paymentWatch (app/api/cron/payment-watch, hourly). */
  paymentWatch: { checkedAt?: string | null; problems?: Problem[] } | null;
  /** analytics/watchdog (app/api/cron/watchdog, daily). */
  watchdog: { checkedAt?: string | null; problems?: Problem[] } | null;
  /** Refunds recorded in the last 7 days, US cents. */
  refunds: { at: string; usdCents: number; partial: boolean }[];
  /** Stripe disputes opened in the last 7 days; null when Stripe could not be read. */
  disputes: { at: string; amount: number; currency: string; status: string; reason: string }[] | null;
  disputesError?: string | null;
  /** The newest Tiger Time day the cron ran for; passedOver is null when the run left no count. */
  tigerTime: { day: string; status: string | null; passedOver: number | null } | null;
  /** Classes made in the last 7 days (internal teachers left out). */
  newClasses: { at: string; exam: string; school: string | null }[];
  /** Schools whose LMS or site first linked to Tigertest in the last 7 days. */
  newSchools: { at: string; host: string; kind: string }[];
  /** Reads that failed, by name, so a gap is said out loud rather than shown as calm. */
  readErrors?: string[];
}

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** The watchdog runs once a day; two quiet days means it has stopped itself. */
export const WATCHDOG_STALE_HOURS = 48;
const STRIPE_DISPUTES_URL = "https://dashboard.stripe.com/disputes";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const usd = (cents: number) => `$${(cents / 100).toFixed(2)}`;
const money = (amount: number, currency: string) =>
  currency.toLowerCase() === "usd" ? usd(amount) : `${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`;
const ago = (ms: number) => (ms < 2 * DAY ? plural(Math.max(1, Math.round(ms / HOUR)), "hour", "hours") : plural(Math.round(ms / DAY), "day", "days"));
const listOf = (xs: string[], max = 3) => (xs.length <= max ? xs.join(", ") : `${xs.slice(0, max).join(", ")} and ${xs.length - max} more`);
const ORDER: Record<NeedsYouTone, number> = { bad: 0, warn: 1, good: 2 };

export function buildNeedsYou(input: NeedsYouInput): NeedsYouItem[] {
  const items: NeedsYouItem[] = [];
  const moneyHref = adminHref("money", "conversion");

  for (const p of input.paymentWatch?.problems ?? []) {
    items.push({ id: `payment-${p.id}`, tone: "bad", text: p.title, detail: p.detail, href: moneyHref });
  }

  for (const p of input.watchdog?.problems ?? []) {
    items.push({ id: `job-${p.id}`, tone: "bad", text: `Stopped: ${p.title}`, detail: p.detail });
  }
  const checked = input.watchdog?.checkedAt ? Date.parse(input.watchdog.checkedAt) : NaN;
  if (input.watchdog && (Number.isNaN(checked) || input.now - checked > WATCHDOG_STALE_HOURS * HOUR)) {
    items.push({
      id: "watchdog-stale",
      tone: "warn",
      text: Number.isNaN(checked)
        ? "The watchdog has not checked the scheduled jobs yet"
        : `The watchdog last checked the scheduled jobs ${ago(input.now - checked)} ago`,
      detail: "Check /api/cron/watchdog in the Vercel logs.",
    });
  }

  for (const d of input.disputes ?? []) {
    items.push({
      id: `dispute-${d.at}`,
      tone: "bad",
      text: `A payment was disputed (${money(d.amount, d.currency)}, ${d.reason.replace(/_/g, " ")})`,
      detail: `Opened ${new Date(d.at).toUTCString().slice(0, 16)}, status ${d.status.replace(/_/g, " ")}. Answer it in Stripe.`,
      href: STRIPE_DISPUTES_URL,
      external: true,
    });
  }
  if (input.disputes === null) {
    items.push({ id: "disputes-unread", tone: "warn", text: "Could not check Stripe for disputes", detail: input.disputesError ?? undefined });
  }

  if (input.refunds.length > 0) {
    const total = input.refunds.reduce((n, r) => n + r.usdCents, 0);
    const partial = input.refunds.filter((r) => r.partial).length;
    items.push({
      id: "refunds",
      tone: "warn",
      text: `${plural(input.refunds.length, "refund", "refunds")} in the last 7 days (${usd(total)})`,
      detail: partial ? `${plural(partial, "was partial", "were partial")}.` : undefined,
      href: moneyHref,
    });
  }

  const tt = input.tigerTime;
  if (tt && (tt.passedOver ?? 0) > 0) {
    items.push({
      id: "tiger-time",
      tone: "warn",
      text: `Tiger Time ${tt.day}: ${plural(tt.passedOver!, "account", "accounts")} passed over by the cheat check`,
      detail: "The emailed list names them. Nothing else needs doing unless it keeps happening.",
    });
  }

  if (input.newClasses.length > 0) {
    const names = input.newClasses.map((c) => (c.school ? `${c.exam} at ${c.school}` : c.exam));
    items.push({
      id: "new-classes",
      tone: "good",
      text: `${plural(input.newClasses.length, "new class", "new classes")} in the last 7 days`,
      detail: listOf(names),
      href: adminHref("growth", "teachers"),
    });
  }
  if (input.newSchools.length > 0) {
    items.push({
      id: "new-schools",
      tone: "good",
      text: `${plural(input.newSchools.length, "new school links", "new schools link")} to Tigertest`,
      detail: listOf(input.newSchools.map((s) => s.host)),
      href: adminHref("growth", "teachers"),
    });
  }

  for (const name of input.readErrors ?? []) {
    items.push({ id: `unread-${name}`, tone: "warn", text: `Could not read ${name}`, detail: "This list may be missing something; Refresh to try again." });
  }

  return sortNeedsYou(items);
}

export function sortNeedsYou(items: NeedsYouItem[]): NeedsYouItem[] {
  return items.map((x, i) => [x, i] as const).sort((a, b) => ORDER[a[0].tone] - ORDER[b[0].tone] || a[1] - b[1]).map(([x]) => x);
}

/** The daily brief runs on weekdays at 10:00 UTC (vercel.json); an hour later it should be there. */
export const BRIEF_RUN_UTC_HOUR = 10;
const BRIEF_GRACE_MS = HOUR;

/** The newest date a daily brief should exist for by `now`, or null if none is due in the last week. */
export function expectedBriefDate(now: number): string | null {
  for (let i = 0; i < 7; i++) {
    const day = new Date(now - i * DAY).toISOString().slice(0, 10);
    const run = Date.parse(`${day}T${String(BRIEF_RUN_UTC_HOUR).padStart(2, "0")}:00:00Z`);
    const dow = new Date(run).getUTCDay();
    if (dow === 0 || dow === 6) continue;
    if (run + BRIEF_GRACE_MS <= now) return day;
  }
  return null;
}

/** The brief's own items: paused, or missing on a weekday it should have run. */
export function briefNeedsYou(brief: { date: string } | null, paused: boolean, now: number): NeedsYouItem[] {
  const items: NeedsYouItem[] = [];
  if (paused) {
    items.push({ id: "brief-paused", tone: "warn", text: "The daily brief is paused", detail: "No AI budget is available for it this month." });
  }
  const due = expectedBriefDate(now);
  if (!paused && due && (!brief || brief.date < due)) {
    items.push({
      id: "brief-missing",
      tone: "warn",
      text: brief ? `No daily brief since ${brief.date}` : "No daily brief has been written yet",
      detail: "Check /api/cron/daily-brief in the Vercel logs, or write one below.",
    });
  }
  return items;
}
