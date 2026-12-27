import type Stripe from "stripe";
import type { DocumentData, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { getStripe } from "@/lib/stripe";

type Settlement = {
  charge: string; amount: number; currency: string; amountUsdCents: number | null;
  refundedCents: number; refundedUsdCents: number | null;
};
const idOf = (value: string | { id: string } | null) => typeof value === "string" ? value : value?.id;
function usd(tx: Stripe.BalanceTransaction | string | null) {
  return tx && typeof tx !== "string" && tx.currency === "usd" ? tx.amount : null;
}

// Only cache monetary fields. Stripe auto-pages both lists. Never write to payments:
// a balance transaction often becomes available after checkout.session.completed.
async function readLedger(stripe: Stripe) {
  const charges = new Map<string, Settlement>();
  const options = { limit: 100, expand: ["data.balance_transaction"] };
  const request = { timeout: 8000, maxNetworkRetries: 0 };
  for await (const c of stripe.charges.list(options, request)) {
    const pi = idOf(c.payment_intent);
    if (!pi || !c.captured || c.status !== "succeeded") continue;
    charges.set(pi, {
      charge: c.id, amount: c.amount_captured, currency: c.currency,
      amountUsdCents: usd(c.balance_transaction), refundedCents: c.amount_refunded, refundedUsdCents: null,
    });
  }
  const refunds = new Map<string, { local: number; usd: number }>();
  try {
    for await (const r of stripe.refunds.list(options, request)) {
      const charge = idOf(r.charge);
      const amount = usd(r.balance_transaction);
      if (!charge || r.status !== "succeeded" || amount === null || amount >= 0) continue;
      const total = refunds.get(charge) ?? { local: 0, usd: 0 };
      refunds.set(charge, { local: total.local + r.amount, usd: total.usd - amount });
    }
  } catch {
    // A partial list cannot establish a refund total. Keep the verified gross.
    console.warn("Stripe refund details unavailable.");
    return charges;
  }
  for (const c of charges.values()) {
    const refund = refunds.get(c.charge);
    if (refund && refund.local === c.refundedCents) c.refundedUsdCents = refund.usd;
  }
  return charges;
}

let cache: { stripe: Stripe; until: number; ledger: ReturnType<typeof readLedger> } | undefined;

export async function reportPayments(docs: QueryDocumentSnapshot[], stripe = process.env.STRIPE_SECRET_KEY ? getStripe() : null) {
  let ledger: Map<string, Settlement> | undefined;
  const sessions = new Map<string, string>();
  // The same checkout can appear under a legacy session key and an intent key.
  for (const doc of docs) {
    const p = doc.data();
    const pi = idOf(p.stripePaymentIntentId) ?? (doc.id?.startsWith("pi_") ? doc.id : null);
    if (pi && p.stripeSessionId) sessions.set(p.stripeSessionId, pi);
  }
  if (stripe && docs.length) {
    try {
      if (cache?.stripe !== stripe || cache.until <= Date.now()) {
        cache = { stripe, until: Date.now() + 60_000, ledger: readLedger(stripe) };
      }
      ledger = await cache.ledger;
      const unresolved = docs.some(d => {
        const session = d.get("stripeSessionId") ?? d.id;
        return session.startsWith("cs_") && !sessions.has(session) && !d.get("stripePaymentIntentId");
      });
      if (unresolved) {
        for await (const s of stripe.checkout.sessions.list({ status: "complete", limit: 100 }, { timeout: 8000, maxNetworkRetries: 0 })) {
          const pi = idOf(s.payment_intent);
          if (pi) sessions.set(s.id, pi);
        }
      }
    } catch {
      // Stored USD gross is also a Stripe balance transaction amount. Gaps stay unknown.
      console.warn("Stripe report unavailable. Using recorded payment data.");
    }
  }
  const seen = new Set<string>();
  return docs.flatMap(doc => {
    const p = { ...doc.data() };
    if (p.status && !["succeeded", "partially_refunded", "refunded"].includes(p.status)) return [];
    const pi = idOf(p.stripePaymentIntentId) ?? sessions.get(p.stripeSessionId ?? doc.id) ?? doc.id;
    if (seen.has(pi)) return [];
    seen.add(pi);
    const c = ledger?.get(pi);
    if (c) {
      // A mismatched local amount or currency cannot be reconciled safely.
      if ((p.amount != null && c.amount !== p.amount) || (p.currency && c.currency !== String(p.currency).toLowerCase())) {
        return [{ ...p, id: pi, settlementMismatch: true } as DocumentData];
      }
      p.amount ??= c.amount;
      p.currency ||= c.currency;
      p.amountUsdCents = c.amountUsdCents ?? p.amountUsdCents ?? null;
      if (c.refundedCents && c.refundedCents >= (p.refundedCents ?? 0)) {
        p.refundedCents = c.refundedCents;
        p.refundedUsdCents = c.refundedUsdCents;
        p.status = c.amount === c.refundedCents ? "refunded" : "partially_refunded";
      }
    }
    return [{ ...p, id: pi } as DocumentData];
  });
}
