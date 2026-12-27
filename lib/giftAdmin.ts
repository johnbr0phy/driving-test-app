import { giftOccasion } from "@/lib/giftOccasions";
import { paymentNetUsdCents } from "@/lib/pricing";
import { GIFT_SOURCES, GIFT_SOURCE_LABELS, isGiftSource, type GiftSource } from "@/lib/giftSource";

// The Gifts card on /admin (Conversion tab): gift sales, where each gift is
// in its life (scheduled, delivered, claimed, refunded) and which occasions
// sell, and where buyers came from (lib/giftSource.ts). Pure, so tests/gift-admin.test.cjs can pin it; the server reads
// gifts/{giftId} and the gift payments rows in app/api/admin/gifts.

/** The fields of gifts/{giftId} this summary reads (lib/server/gifts.ts GiftRecord). */
export interface GiftAdminRecord {
  id: string;
  status?: string;
  occasion?: string | null;
  sendNow?: boolean;
  sendAt?: string;
  buyerUid?: string | null;
  createdAt?: string;
  paidAt?: string;
  deliveredAt?: string | null;
  claimedBy?: string;
  claimedAt?: string;
  refundedAt?: string | null;
  /** lib/giftSource.ts; missing on gifts bought before sources were kept. */
  source?: string;
}

/** analytics/giftVisits (app/api/analytics/gift-visit). */
export interface GiftVisitsDoc {
  bySource?: Record<string, number>;
  daily?: Record<string, Record<string, number>>;
}

export interface GiftSourceRow {
  source: GiftSource | "unknown";
  label: string;
  visits: number;
  visits30d: number;
  /** Checkouts opened, paid or not. */
  checkouts: number;
  sold: number;
  revenueCents: number;
}

/** The fields of a gift payments row (`gift: true`) this summary reads. */
export interface GiftAdminPayment {
  giftId?: string;
  amount?: number;
  currency?: string;
  amountUsdCents?: number;
  refundedCents?: number;
  country?: string | null;
}

/** Where a paid gift is now. */
export type GiftStage = "scheduled" | "unclaimed" | "claimed" | "refunded";

export const GIFT_STAGE_LABELS: Record<GiftStage, string> = {
  scheduled: "Scheduled",
  unclaimed: "Delivered, not claimed",
  claimed: "Claimed",
  refunded: "Refunded",
};

export interface GiftAdminRow {
  id: string;
  paidAt: string;
  occasion: string;
  stage: GiftStage;
  /** When the recipient email goes (or went): the chosen day, else "right after paying". */
  sendAt: string | null;
  sendNow: boolean;
  deliveredAt: string | null;
  claimedAt: string | null;
  /** Paid in the buyer's currency, minor units. */
  amount: number;
  currency: string;
  netUsdCents: number | null;
  country: string | null;
  /** lib/giftSource.ts label, or "" when not recorded. */
  source: string;
}

export interface GiftAdminPayload {
  sold: number;
  sold30d: number;
  revenueCents: number;
  missingPayments: number;
  revenue30dCents: number;
  stages: Record<GiftStage, number>;
  /** Checkouts opened but never paid. */
  abandoned: number;
  byOccasion: { occasion: string; sold: number; claimed: number; revenueCents: number }[];
  recent: GiftAdminRow[];
  /** Visits to /gift, checkouts and sales by where the visitor came from. */
  bySource: GiftSourceRow[];
  /** First day visits were counted (YYYY-MM-DD), or null before any. */
  visitsSince: string | null;
  /** Gifts bought or claimed by an internal account, left out of everything above. */
  internal: number;
}

export function giftStage(g: GiftAdminRecord): GiftStage | null {
  if (g.status === "refunded") return "refunded";
  if (g.status === "claimed" || g.claimedAt) return "claimed";
  if (g.status === "paid") return g.deliveredAt ? "unclaimed" : "scheduled";
  return null;
}

export function giftOccasionName(id: string | null | undefined): string {
  return giftOccasion(id)?.name ?? "No occasion";
}

export function summarizeGifts(
  gifts: GiftAdminRecord[],
  payments: GiftAdminPayment[],
  internalUids: Set<string>,
  now = Date.now(),
  visits: GiftVisitsDoc = {},
): GiftAdminPayload {
  const paymentByGift = new Map(payments.filter((p) => p.giftId).map((p) => [p.giftId as string, p]));
  const since30 = now - 30 * 86_400_000;
  const stages: Record<GiftStage, number> = { scheduled: 0, unclaimed: 0, claimed: 0, refunded: 0 };
  const occasions = new Map<string, { occasion: string; sold: number; claimed: number; revenueCents: number }>();
  const recent: GiftAdminRow[] = [];
  const sources = new Map<GiftSourceRow["source"], GiftSourceRow>();
  const sourceRow = (k: GiftSourceRow["source"]) => {
    let r = sources.get(k);
    if (!r) {
      r = { source: k, label: k === "unknown" ? "Not recorded (before Dec 7 2026)" : GIFT_SOURCE_LABELS[k], visits: 0, visits30d: 0, checkouts: 0, sold: 0, revenueCents: 0 };
      sources.set(k, r);
    }
    return r;
  };
  for (const k of GIFT_SOURCES) sourceRow(k);
  const day30 = new Date(now - 29 * 86_400_000).toISOString().slice(0, 10);
  for (const [k, n] of Object.entries(visits.bySource ?? {})) if (isGiftSource(k) && typeof n === "number") sourceRow(k).visits += n;
  for (const [day, counts] of Object.entries(visits.daily ?? {})) {
    if (day < day30) continue;
    for (const [k, n] of Object.entries(counts)) if (isGiftSource(k) && typeof n === "number") sourceRow(k).visits30d += n;
  }
  const visitDays = Object.keys(visits.daily ?? {}).sort();
  let missingPayments = 0;
  let sold = 0, sold30d = 0, revenueCents = 0, revenue30dCents = 0, abandoned = 0, internal = 0;

  for (const g of gifts) {
    if ((g.buyerUid && internalUids.has(g.buyerUid)) || (g.claimedBy && internalUids.has(g.claimedBy))) {
      internal++;
      continue;
    }
    const stage = giftStage(g);
    const src = sourceRow(isGiftSource(g.source) ? g.source : "unknown");
    if (stage || g.status === "pending") src.checkouts++;
    if (!stage) {
      if (g.status === "pending") abandoned++;
      continue;
    }
    const p = paymentByGift.get(g.id);
    const settled = p ? paymentNetUsdCents(p) : null;
    if (settled === null) missingPayments++;
    const net = settled ?? 0;
    const paidAt = g.paidAt ?? g.createdAt ?? "";
    const recentSale = Date.parse(paidAt) >= since30;
    sold++;
    revenueCents += net;
    src.sold++;
    src.revenueCents += net;
    if (recentSale) { sold30d++; revenue30dCents += net; }
    stages[stage]++;
    const occasion = giftOccasionName(g.occasion);
    const o = occasions.get(occasion) ?? { occasion, sold: 0, claimed: 0, revenueCents: 0 };
    o.sold++;
    if (stage === "claimed") o.claimed++;
    o.revenueCents += net;
    occasions.set(occasion, o);
    recent.push({
      id: g.id,
      paidAt,
      occasion,
      stage,
      sendAt: g.sendAt ?? null,
      sendNow: !!g.sendNow,
      deliveredAt: g.deliveredAt ?? null,
      claimedAt: g.claimedAt ?? null,
      amount: typeof p?.amount === "number" ? p.amount : 0,
      currency: (p?.currency ?? "usd").toLowerCase(),
      netUsdCents: settled,
      country: p?.country ?? null,
      source: isGiftSource(g.source) ? GIFT_SOURCE_LABELS[g.source] : "",
    });
  }

  recent.sort((a, b) => b.paidAt.localeCompare(a.paidAt));
  const byOccasion = [...occasions.values()].sort((a, b) => b.sold - a.sold || b.revenueCents - a.revenueCents);
  const bySource = [...sources.values()].filter((r) => r.source !== "unknown" || r.checkouts > 0);
  return {
    missingPayments, sold, sold30d, revenueCents, revenue30dCents, stages, abandoned, byOccasion, recent,
    bySource, visitsSince: visitDays[0] ?? null, internal,
  };
}
