import { reportPayments } from "@/lib/server/paymentReports";
import type { Firestore } from "firebase-admin/firestore";
import { buildCostsAdmin } from "@/lib/server/costsAdmin";
import { getInternalUids } from "@/lib/server/internalUsers";
import { paymentsSinceIso, weeklyMoney, type PaymentDoc, type WeeklyMoney } from "@/lib/server/weeklyMoney";

// The reads behind weeklyMoney() (lib/server/weeklyMoney.ts has the rules):
// the payments of the last two weeks, by a createdAt range query, and the
// /admin Costs tab's cost rows. Never throws: payments that cannot be read
// give null, costs that cannot be read give a week with costCents null.

/** Costs taking longer than this are reported as not read, so the digest still sends. */
const COSTS_TIMEOUT_MS = 60_000;

export async function readWeeklyMoney(db: Firestore, now = Date.now()): Promise<WeeklyMoney | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const costs = Promise.race([
    buildCostsAdmin(db, new Date(now)),
    new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("Costs took too long.")), COSTS_TIMEOUT_MS);
    }),
  ])
    .catch((e) => {
      console.error("[owner-digest] costs not read:", e);
      return null;
    })
    .finally(() => clearTimeout(timer));
  try {
    const [snap, internalUids] = await Promise.all([
      db.collection("payments")
        .where("createdAt", ">=", paymentsSinceIso(now))
        .select("userId", "email", "status", "createdAt", "amount", "currency", "amountUsdCents", "stripePaymentIntentId", "stripeSessionId", "refundedCents")
        .get(),
      getInternalUids(),
    ]);
    const c = await costs;
    return weeklyMoney({
      payments: await reportPayments(snap.docs) as PaymentDoc[],
      costDays: c?.days ?? null,
      costSources: c?.sources,
      internalUids,
      now,
    });
  } catch (e) {
    console.error("[owner-digest] payments not read:", e);
    return null;
  }
}
