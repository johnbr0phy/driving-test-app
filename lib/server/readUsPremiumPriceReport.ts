import { getAdminDb } from "@/lib/firebase-admin";
import { getInternalUids } from "@/lib/server/internalUsers";
import { PRICE_CHECKOUTS, PRICE_EXPOSURES, type PriceTest } from "@/lib/server/usPremiumPrice";
import { priceReport } from "@/lib/server/usPremiumPriceReport";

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
  return priceReport(test, rows(exposures), rows(checkouts), rows(payments), internal);
}
