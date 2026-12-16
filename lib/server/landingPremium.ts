import { createHash } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";
import { isInternalEmail } from "@/lib/internal";
import { isLayoutGroup, LAYOUT_WINDOW_MS, type LayoutGroup } from "@/lib/landingLayoutTest";
import { getInternalUids } from "@/lib/server/internalUsers";

export const LANDING_PREMIUM_TEST = "answerFirst1Activity";
export const LANDING_CHECKOUTS = "landingPremiumCheckouts";

// Keep the browser hash, original group and first showing time on our side.
// Its own hash prefix keeps this comparison independent of the price split.
export function landingCheckoutLink(exposure: unknown) {
  if (!exposure || typeof exposure !== "object") return null;
  const { at, group, browserId } = exposure as Record<string, unknown>;
  const now = Date.now();
  if (!isLayoutGroup(group) || typeof at !== "number" || !Number.isSafeInteger(at) || at > now ||
      now - at >= LAYOUT_WINDOW_MS || typeof browserId !== "string" || !/^[a-zA-Z0-9-]{8,64}$/.test(browserId)) return null;
  const id = createHash("sha256").update(LANDING_PREMIUM_TEST + ":" + browserId).digest("hex");
  return { id, group, at };
}

// Join at report time. A payment can arrive before its checkout link, or be
// refunded later. Only read links for paid sessions, never every wallet mount.
export async function readLandingPremium(db: Firestore): Promise<Partial<Record<LayoutGroup, number>>> {
  const payments = await db.collection("payments").where("landingTest", "==", LANDING_PREMIUM_TEST)
    .select("landingCheckoutId", "landingPaidAt", "gift", "email", "userId", "status", "amount", "refundedCents").get();
  if (payments.empty) return {};
  const internal = await getInternalUids();
  const now = Date.now();
  const paid = new Map<string, number>();
  for (const doc of payments.docs) {
    const p = doc.data();
    if (p.gift || isInternalEmail(p.email) || internal.has(p.userId) ||
        (p.status !== "succeeded" && p.status !== "partially_refunded") ||
        !Number.isSafeInteger(p.amount) || p.amount <= 0 || (p.refundedCents ?? 0) >= p.amount) continue;
    const at = Date.parse(p.landingPaidAt);
    if (typeof p.landingCheckoutId === "string" && /^cs_[a-zA-Z0-9_]{1,240}$/.test(p.landingCheckoutId) &&
        at <= now) {
      paid.set(p.landingCheckoutId, Math.min(at, paid.get(p.landingCheckoutId) ?? at));
    }
  }
  if (!paid.size) return {};
  const links = await db.getAll(...Array.from(paid.keys(), id => db.collection(LANDING_CHECKOUTS).doc(id)));
  const counted = new Set<string>();
  const totals: Partial<Record<LayoutGroup, number>> = {};
  for (const doc of links) {
    const link = doc.data();
    const time = paid.get(doc.id);
    if (!link || !isLayoutGroup(link.group) || !Number.isSafeInteger(link.at) ||
        typeof link.id !== "string" || counted.has(link.id) || time === undefined) continue;
    // Stripe rounds the payment timestamp down to whole seconds.
    if (time < Math.floor(link.at / 1000) * 1000 || time >= link.at + LAYOUT_WINDOW_MS) continue;
    counted.add(link.id);
    totals[link.group] = (totals[link.group] ?? 0) + 1;
  }
  return totals;
}
