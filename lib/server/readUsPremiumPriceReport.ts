import { getAdminDb } from "@/lib/firebase-admin";
import { getInternalUids } from "@/lib/server/internalUsers";
import { PRICE_CHECKOUTS, PRICE_EXPOSURES, type PriceTest } from "@/lib/server/usPremiumPrice";
import { priceReport } from "@/lib/server/usPremiumPriceReport";
import { LEARNER_DAYS_COLLECTION, shiftDay } from "@/lib/server/weeklyActiveLearners";

/** The admin tab and private CLI use the same queries. Only aggregates leave this function. */
export async function readUsPremiumPriceReport(test: PriceTest) {
  const db = getAdminDb();
  const [exposures, checkouts, payments, internal] = await Promise.all([
    db.collection(PRICE_EXPOSURES).where("test", "==", test)
      .select("test", "arm", "exposedAt").get(),
    db.collection(PRICE_CHECKOUTS).where("test", "==", test)
      .select("test", "id").get(),
    db.collection("payments").where("priceTest", "==", test)
      .select("country", "currency", "amount", "refundedCents", "status", "email", "userId",
        "gift", "priceTest", "pricePaidAt", "priceCheckoutId").get(),
    getInternalUids(),
  ]);
  const rows = (snapshot: typeof exposures) => snapshot.docs.map(doc => ({ ...doc.data(), key: doc.id }));
  // Answer days from the first to the last offer, for the assigned vs shown check.
  const offers = exposures.docs.map(doc => String(doc.data().exposedAt).slice(0, 10))
    .filter(day => /^\d{4}-\d\d-\d\d$/.test(day)).sort();
  const days: string[] = [];
  for (let day = offers[0]; day && day <= offers[offers.length - 1]; day = shiftDay(day, 1)) days.push(day);
  const answerDays = await Promise.all(days.map(day => db.collection(LEARNER_DAYS_COLLECTION).doc(day).get()));
  return priceReport(test, rows(exposures), rows(checkouts), rows(payments), internal, Date.now(),
    answerDays.map(doc => doc.data() ?? {}));
}
