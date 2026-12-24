import { isBotUserAgent } from "@/lib/botUserAgent";
import { isInternalEmail } from "@/lib/internal";
import { paymentNetUsdCents, stripeUnitAmount, USD_PRICE, US_TEST_PRICE } from "@/lib/pricing";
import { priceAssignment, PRICE_TESTS, type PriceTest } from "@/lib/server/usPremiumPrice";

const WINDOW = 7 * 86_400_000;
type Row = Record<string, unknown>;
type Entry = Row & { key: string };
/** One learnerDays document: guest browser IDs that answered a question, with country and user agent. */
type AnswerDay = { guests?: unknown; guestMeta?: unknown };

function sales() {
  return { settledPurchases: 0, fullyRefunded: 0, grossCents: 0, refundsCents: 0, netCents: 0 };
}

function internalBuyer(p: Row, internal: Set<string>) {
  return isInternalEmail(typeof p.email === "string" ? p.email : null) || internal.has(String(p.userId));
}

function proceeds(p: Row, internal: Set<string>) {
  if (p.gift || p.country !== "US" || p.currency !== "usd" || internalBuyer(p, internal) ||
      !["succeeded", "partially_refunded", "refunded"].includes(String(p.status)) ||
      typeof p.amount !== "number" || !Number.isSafeInteger(p.amount) || p.amount <= 0) return null;
  const refunded = p.status === "refunded" ? p.amount : typeof p.refundedCents === "number" ? p.refundedCents : 0;
  return { gross: p.amount, net: paymentNetUsdCents({ amount: p.amount, currency: p.currency }, refunded) };
}

function add(totals: ReturnType<typeof sales>, { gross, net }: { gross: number; net: number }) {
  totals.settledPurchases++;
  totals.fullyRefunded += Number(net === 0);
  totals.grossCents += gross;
  totals.refundsCents += gross - net;
  totals.netCents += net;
}

/** Historical analytics only have total opens by country. A repeat visitor can open many times. */
export function historicalPriceSummary(
  start: string, end: string, opens: Row, payments: Row[], internal: Set<string>,
) {
  const totals = sales();
  let usPaywallOpens = 0;
  for (const [day, count] of Object.entries(opens)) {
    if (day >= start && day <= end && typeof count === "number") usPaywallOpens += count;
  }
  for (const p of payments) {
    const day = String(p.createdAt).slice(0, 10);
    const paid = proceeds(p, internal);
    if (paid && day >= start && day <= end) add(totals, paid);
  }
  return {
    start, end, usPaywallOpens, ...totals,
    netCentsPer1000Opens: usPaywallOpens ? Math.round(totals.netCents * 1000 / usPaywallOpens) : null,
  };
}

export function priceReport(
  test: PriceTest, exposures: Entry[], checkouts: Entry[], payments: Entry[], internal: Set<string>, now = Date.now(),
  answerDays: AnswerDay[] = [],
) {
  const cohort = (priceCents: number) => ({
    priceCents, assignedGuests: 0, assignedGuestsShown: 0, exposedBrowsers: 0, matureBrowsers: 0, buyers: new Set<string>(), ...sales(),
    pendingPurchases: 0, pendingNetCents: 0, pendingRefundsCents: 0,
  });
  const control = cohort(stripeUnitAmount(USD_PRICE));
  const higher = cohort(stripeUnitAmount(US_TEST_PRICE));
  const links = new Map(checkouts.filter(c => c.test === test).map(c => [c.key, String(c.id)]));
  // An anonymous exposure can become identifiable as internal at checkout.
  const internalBrowsers = new Set<string>();
  for (const p of payments) {
    if (p.priceTest !== test || !internalBuyer(p, internal)) continue;
    const id = links.get(String(p.priceCheckoutId));
    if (id) internalBrowsers.add(id);
  }
  const exposed = new Map<string, { group: typeof control; at: number }>();
  let firstExposure: number | undefined;
  for (const row of exposures) {
    if (row.test !== test || exposed.has(row.key) || internalBrowsers.has(row.key)) continue;
    const group = row.arm === "control" ? control : row.arm === "higher" && test === PRICE_TESTS.split ? higher : null;
    const at = Date.parse(String(row.exposedAt));
    if (!group || !Number.isFinite(at) || at > now) continue;
    firstExposure = Math.min(firstExposure ?? at, at);
    exposed.set(row.key, { group, at });
    group.exposedBrowsers++;
    if (at + WINDOW <= now) group.matureBrowsers++;
  }
  // Split check. The arm is a pure hash of the browser ID, so it can be worked out for US guests
  // who never saw a price. Comparing the arms shows whether one loses more browsers before the offer.
  const guests = new Set<string>();
  for (const day of answerDays) {
    const meta = (day.guestMeta ?? {}) as Record<string, { c?: unknown; ua?: unknown } | undefined>;
    for (const browserId of Array.isArray(day.guests) ? day.guests : []) {
      const { c, ua } = meta[browserId] ?? {};
      if (c !== "US" || (typeof ua === "string" && isBotUserAgent(ua, now))) continue;
      const assignment = priceAssignment(test, browserId);
      if (!assignment || guests.has(assignment.id) || internalBrowsers.has(assignment.id)) continue;
      guests.add(assignment.id);
      const group = assignment.arm === "higher" ? higher : control;
      group.assignedGuests++;
      if (exposed.has(assignment.id)) group.assignedGuestsShown++;
    }
  }
  const seen = new Set<string>();
  let unmatchedPurchases = 0;
  let priceMismatches = 0;
  for (const p of payments) {
    const paid = proceeds(p, internal);
    if (!paid || p.priceTest !== test || seen.has(p.key)) continue;
    seen.add(p.key);
    const id = links.get(String(p.priceCheckoutId));
    if (id && internalBrowsers.has(id)) continue;
    const exposure = id && exposed.get(id);
    if (!id || !exposure) { unmatchedPurchases++; continue; }
    const { group, at } = exposure;
    if (paid.gross !== group.priceCents) { priceMismatches++; continue; }
    // Stripe timestamps are rounded down to seconds. Measure from the first visible offer.
    const time = Date.parse(String(p.pricePaidAt));
    if (!(time >= Math.floor(at / 1000) * 1000 && time < at + WINDOW && time <= now)) continue;
    // Show early activity separately until the browser has had a full seven days.
    if (at + WINDOW > now) {
      group.pendingPurchases++;
      group.pendingNetCents += paid.net;
      group.pendingRefundsCents += paid.gross - paid.net;
      continue;
    }
    add(group, paid);
    // A refunded buyer still chose this price. Refunds only reduce net revenue.
    group.buyers.add(id);
  }
  function summary({ buyers, ...group }: typeof control) {
    const n = group.matureBrowsers;
    return {
      ...group, payingBrowsers: buyers.size, conversion: n ? buyers.size / n : null,
      netCentsPer1000Exposed: n ? Math.round(group.netCents * 1000 / n) : null,
    };
  }
  return {
    test, asOf: new Date(now).toISOString(), unmatchedPurchases, priceMismatches,
    firstExposureAt: firstExposure === undefined ? null : new Date(firstExposure).toISOString(),
    control: summary(control), ...(test === PRICE_TESTS.split && { higher: summary(higher) }),
  };
}

// The admin view always reads the two concurrent arms, even after enrollment stops.
export type UsPremiumPriceReport = Required<ReturnType<typeof priceReport>> & { running: boolean };
