import { isInternalEmail } from "@/lib/internal";
import { paymentNetUsdCents, stripeUnitAmount, USD_PRICE, US_TEST_PRICE } from "@/lib/pricing";
import { PRICE_TESTS, type PriceTest } from "@/lib/server/usPremiumPrice";

const WINDOW = 7 * 86_400_000;
type Row = Record<string, unknown>;
type Entry = Row & { key: string };

function sales() {
  return { settledPurchases: 0, fullyRefunded: 0, grossCents: 0, refundsCents: 0, netCents: 0 };
}

function proceeds(p: Row, internal: Set<string>) {
  if (p.gift || p.country !== "US" || p.currency !== "usd" ||
      isInternalEmail(typeof p.email === "string" ? p.email : null) || internal.has(String(p.userId)) ||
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
) {
  const cohort = (priceCents: number) => ({
    priceCents, exposedBrowsers: 0, matureBrowsers: 0, buyers: new Set<string>(), ...sales(),
  });
  const control = cohort(stripeUnitAmount(USD_PRICE));
  const higher = cohort(stripeUnitAmount(US_TEST_PRICE));
  const exposed = new Map<string, { group: typeof control; at: number }>();
  for (const row of exposures) {
    if (row.test !== test || exposed.has(row.key)) continue;
    const group = row.arm === "control" ? control : row.arm === "higher" && test === PRICE_TESTS.split ? higher : null;
    const at = Date.parse(String(row.exposedAt));
    if (!group || !Number.isFinite(at) || at > now) continue;
    exposed.set(row.key, { group, at });
    group.exposedBrowsers++;
    if (at + WINDOW <= now) group.matureBrowsers++;
  }
  const links = new Map(checkouts.filter(c => c.test === test).map(c => [c.key, String(c.id)]));
  const seen = new Set<string>();
  let unmatchedPurchases = 0;
  let priceMismatches = 0;
  for (const p of payments) {
    const paid = proceeds(p, internal);
    if (!paid || p.priceTest !== test || seen.has(p.key)) continue;
    seen.add(p.key);
    const id = links.get(String(p.priceCheckoutId));
    const exposure = id && exposed.get(id);
    if (!id || !exposure) { unmatchedPurchases++; continue; }
    const { group, at } = exposure;
    if (paid.gross !== group.priceCents) { priceMismatches++; continue; }
    // Stripe timestamps are rounded down to seconds. Measure from the first visible offer.
    const time = Date.parse(String(p.pricePaidAt));
    if (at + WINDOW > now || !(time >= Math.floor(at / 1000) * 1000 && time < at + WINDOW)) continue;
    add(group, paid);
    if (paid.net > 0) group.buyers.add(id);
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
    control: summary(control), ...(test === PRICE_TESTS.split && { higher: summary(higher) }),
  };
}
