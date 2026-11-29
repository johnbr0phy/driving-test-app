import { PAYWALL_PREVIEW_WINDOW_MS, type PaywallPreviewArm } from "@/lib/paywallPreviewTestIds";

interface Exposure {
  id: string;
  arm?: unknown;
  exposedAt?: unknown;
  checkoutAt?: unknown;
  continuedAt?: unknown;
}

interface Payment {
  paywallPreviewId?: unknown;
  paywallPreviewArm?: unknown;
  paywallPreviewPaidAt?: unknown;
  status?: unknown;
}

function armCounts(arm: PaywallPreviewArm) {
  return { arm, exposed: 0, checkouts: 0, continued: 0, mature: 0, buyers: 0, refunded: 0 };
}

export type PaywallPreviewReport = ReturnType<typeof paywallPreviewReport>;

const time = (value: unknown): number => typeof value === "string" ? Date.parse(value) : NaN;

// Exposure IDs exist once per browser. Match Stripe payment records here and return only counts.
export function paywallPreviewReport(exposures: Exposure[], payments: Payment[], now: number) {
  const counts = { classic: armCounts("classic"), preview: armCounts("preview") };
  const mature = new Map<string, { arm: PaywallPreviewArm; exposedAt: number }>();
  let firstExposure: number | undefined;
  for (const exposure of exposures) {
    if (exposure.arm !== "classic" && exposure.arm !== "preview") continue;
    const exposedAt = time(exposure.exposedAt);
    if (!Number.isFinite(exposedAt) || exposedAt > now) continue;
    const row = counts[exposure.arm];
    row.exposed++;
    firstExposure = Math.min(firstExposure ?? exposedAt, exposedAt);
    const cutoff = exposedAt + PAYWALL_PREVIEW_WINDOW_MS;
    const checkoutAt = time(exposure.checkoutAt);
    const continuedAt = time(exposure.continuedAt);
    if (checkoutAt >= exposedAt && checkoutAt < cutoff && checkoutAt <= now) row.checkouts++;
    if (continuedAt >= exposedAt && continuedAt < cutoff && continuedAt <= now) row.continued++;
    if (cutoff <= now) {
      row.mature++;
      mature.set(exposure.id, { arm: exposure.arm, exposedAt });
    }
  }

  const retained = new Set<string>();
  const refunded = new Set<string>();
  for (const payment of payments) {
    const id = payment.paywallPreviewId;
    if (typeof id !== "string") continue;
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
  for (const id of retained) counts[mature.get(id)!.arm].buyers++;
  for (const id of refunded) counts[mature.get(id)!.arm].refunded++;
  return {
    since: firstExposure === undefined ? null : new Date(firstExposure).toISOString(),
    variants: [counts.classic, counts.preview],
  };
}
