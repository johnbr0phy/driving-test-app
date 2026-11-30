// Backfill `amountUsdCents` on non-dollar payments, from what Stripe settled.
// Dry run by default (prints what it would write); pass --write to save.
//   FIREBASE_SERVICE_ACCOUNT_KEY=... STRIPE_SECRET_KEY=... npx tsx scripts/backfill-payment-usd.ts [--write]
import { getAdminDb } from "../lib/firebase-admin";
import { getStripe } from "../lib/stripe";
import type Stripe from "stripe";

async function main() {
  const write = process.argv.includes("--write");
  const db = getAdminDb();
  const stripe = getStripe();
  const snap = await db.collection("payments").get();
  let missing = 0, fixed = 0, failed = 0;
  for (const doc of snap.docs) {
    const p = doc.data();
    const currency = typeof p.currency === "string" ? p.currency.toLowerCase() : "usd";
    if (currency === "usd" || typeof p.amountUsdCents === "number") continue;
    missing++;
    const pi = typeof p.stripePaymentIntentId === "string" ? p.stripePaymentIntentId : null;
    if (!pi) { failed++; console.log(`skip ${doc.id}: no payment intent`); continue; }
    try {
      const intent = await stripe.paymentIntents.retrieve(pi, { expand: ["latest_charge.balance_transaction"] });
      const tx = (intent.latest_charge as Stripe.Charge | null)?.balance_transaction as Stripe.BalanceTransaction | null;
      if (!tx || tx.currency !== "usd") { failed++; console.log(`skip ${doc.id}: no USD settlement`); continue; }
      console.log(`${write ? "set" : "would set"} ${doc.id}: ${p.amount} ${currency} -> ${tx.amount} usd cents`);
      if (write) await doc.ref.set({ amountUsdCents: tx.amount }, { merge: true });
      fixed++;
    } catch (err) {
      failed++;
      console.log(`skip ${doc.id}: ${(err as Error).message}`);
    }
  }
  console.log(`non-USD without amount: ${missing}, ${write ? "updated" : "fixable"}: ${fixed}, skipped: ${failed}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
