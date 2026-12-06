import { giftOccasion } from "@/lib/giftOccasions";
import { paymentNetUsdCents } from "@/lib/pricing";

// The Gifts card on /admin (Conversion tab): gift sales, where each gift is
// in its life (scheduled, delivered, claimed, refunded) and which occasions
// sell. Pure, so tests/gift-admin.test.cjs can pin it; the server reads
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
  netUsdCents: number;
  country: string | null;
}

export interface GiftAdminPayload {
  sold: number;
  sold30d: number;
  revenueCents: number;
  revenue30dCents: number;
  stages: Record<GiftStage, number>;
  /** Checkouts opened but never paid. */
  abandoned: number;
  byOccasion: { occasion: string; sold: number; claimed: number; revenueCents: number }[];
  recent: GiftAdminRow[];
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
): GiftAdminPayload {
  const paymentByGift = new Map(payments.filter((p) => p.giftId).map((p) => [p.giftId as string, p]));
  const since30 = now - 30 * 86_400_000;
  const stages: Record<GiftStage, number> = { scheduled: 0, unclaimed: 0, claimed: 0, refunded: 0 };
  const occasions = new Map<string, { occasion: string; sold: number; claimed: number; revenueCents: number }>();
  const recent: GiftAdminRow[] = [];
  let sold = 0, sold30d = 0, revenueCents = 0, revenue30dCents = 0, abandoned = 0, internal = 0;

  for (const g of gifts) {
    if ((g.buyerUid && internalUids.has(g.buyerUid)) || (g.claimedBy && internalUids.has(g.claimedBy))) {
      internal++;
      continue;
    }
    const stage = giftStage(g);
    if (!stage) {
      if (g.status === "pending") abandoned++;
      continue;
    }
    const p = paymentByGift.get(g.id);
    const net = p ? paymentNetUsdCents(p, typeof p.refundedCents === "number" ? p.refundedCents : 0) : 0;
    const paidAt = g.paidAt ?? g.createdAt ?? "";
    const recentSale = Date.parse(paidAt) >= since30;
    sold++;
    revenueCents += net;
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
      netUsdCents: net,
      country: p?.country ?? null,
    });
  }

  recent.sort((a, b) => b.paidAt.localeCompare(a.paidAt));
  const byOccasion = [...occasions.values()].sort((a, b) => b.sold - a.sold || b.revenueCents - a.revenueCents);
  return { sold, sold30d, revenueCents, revenue30dCents, stages, abandoned, byOccasion, recent, internal };
}
