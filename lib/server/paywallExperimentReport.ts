import {
  APPLE_PAY_PAYWALL_TEST_ID, PAYWALL_PREVIEW_WINDOW_MS,
  type ApplePayPaywallArm, type CohortPaywallTest, type PaywallPreviewArm,
} from "@/lib/paywallPreviewTestIds";

type PaywallArm = ApplePayPaywallArm | PaywallPreviewArm;

interface Exposure {
  id: string;
  test?: unknown;
  arm?: unknown;
  exposedAt?: unknown;
  checkoutAt?: unknown;
  continuedAt?: unknown;
}

interface Payment {
  paywallPreviewTest?: unknown;
  paywallPreviewId?: unknown;
  paywallPreviewArm?: unknown;
  paywallPreviewPaidAt?: unknown;
  status?: unknown;
}

function armCounts(arm: PaywallArm) {
  return { arm, exposed: 0, checkouts: 0, continued: 0, mature: 0, buyers: 0, refunded: 0 };
}

export type PaywallExperimentReport = ReturnType<typeof paywallExperimentReport>;

const time = (value: unknown): number => typeof value === "string" ? Date.parse(value) : NaN;

// Exposure IDs exist once per browser. Match Stripe payment records here and return only counts.
export function paywallExperimentReport(test: CohortPaywallTest, exposures: Exposure[], payments: Payment[], now: number) {
  const challenger = test === APPLE_PAY_PAYWALL_TEST_ID ? "john" : "preview";
  const classic = armCounts("classic");
  const treatment = armCounts(challenger);
  const counts = (arm: PaywallArm) => arm === "classic" ? classic : treatment;
  const mature = new Map<string, { arm: PaywallArm; exposedAt: number }>();
  let firstExposure: number | undefined;
  for (const exposure of exposures) {
    if (exposure.test !== test || (exposure.arm !== "classic" && exposure.arm !== challenger)) continue;
    const exposedAt = time(exposure.exposedAt);
    if (!Number.isFinite(exposedAt) || exposedAt > now) continue;
    const row = exposure.arm === "classic" ? classic : treatment;
    row.exposed++;
    firstExposure = Math.min(firstExposure ?? exposedAt, exposedAt);
    const cutoff = exposedAt + PAYWALL_PREVIEW_WINDOW_MS;
    const checkoutAt = time(exposure.checkoutAt);
    const continuedAt = time(exposure.continuedAt);
    if (checkoutAt >= exposedAt && checkoutAt < cutoff && checkoutAt <= now) row.checkouts++;
    if (continuedAt >= exposedAt && continuedAt < cutoff && continuedAt <= now) row.continued++;
    if (cutoff <= now) {
      row.mature++;
      mature.set(exposure.id, { arm: row.arm, exposedAt });
    }
  }

  const retained = new Set<string>();
  const refunded = new Set<string>();
  for (const payment of payments) {
    const id = payment.paywallPreviewId;
    if (payment.paywallPreviewTest !== test || typeof id !== "string") continue;
    const exposure = mature.get(id);
    if (!exposure || exposure.arm !== payment.paywallPreviewArm) continue;
    const paidAt = time(payment.paywallPreviewPaidAt);
    if (!(paidAt >= exposure.exposedAt && paidAt < exposure.exposedAt + PAYWALL_PREVIEW_WINDOW_MS)) continue;
    if (payment.status === "succeeded" || payment.status === "partially_refunded") {
      retained.add(id);
    } else if (payment.status === "refunded") {
      refunded.add(id);
    }
  }
  for (const id of retained) counts(mature.get(id)!.arm).buyers++;
  for (const id of refunded) counts(mature.get(id)!.arm).refunded++;
  return {
    test,
    since: firstExposure === undefined ? null : new Date(firstExposure).toISOString(),
    variants: [classic, treatment],
  };
}
