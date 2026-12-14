// Private read-only report. Never write customer-level data or report output to the repository.
import { getAdminDb } from "@/lib/firebase-admin";
import { getInternalUids } from "@/lib/server/internalUsers";
import { PRICE_TESTS, PRICE_EXPOSURES, PRICE_CHECKOUTS } from "@/lib/server/usPremiumPrice";
import { historicalPriceSummary, priceReport } from "@/lib/server/usPremiumPriceReport";

const fields = ["country", "currency", "amount", "refundedCents", "status", "email", "userId", "gift", "createdAt"];
function day(s?: string) {
  return !!s && /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
}

async function run() {
  const [mode, start, end] = process.argv.slice(2);
  if (mode !== "history" && mode !== "baseline" && mode !== "split") {
    throw new Error("Choose history YYYY-MM-DD YYYY-MM-DD, baseline or split.");
  }
  if (mode === "history" && (!day(start) || !day(end) || end < start || start < "2026-11-12")) {
    throw new Error("Choose an inclusive UTC range on or after 2026-11-12 when country counts began.");
  }
  const db = getAdminDb();
  if (mode === "history") {
    const next = new Date(Date.parse(end) + 86_400_000).toISOString();
    const [paywalls, payments, internal] = await Promise.all([
      db.doc("analytics/paywalls").get(),
      db.collection("payments").where("createdAt", ">=", new Date(start).toISOString())
        .where("createdAt", "<", next).select(...fields).get(),
      getInternalUids(),
    ]);
    return historicalPriceSummary(start, end, paywalls.data()?.byCountry?.US ?? {}, payments.docs.map(d => d.data()), internal);
  }
  const test = PRICE_TESTS[mode];
  const [exposures, checkouts, payments, internal] = await Promise.all([
    db.collection(PRICE_EXPOSURES).where("test", "==", test).get(),
    db.collection(PRICE_CHECKOUTS).where("test", "==", test).get(),
    db.collection("payments").where("priceTest", "==", test)
      .select(...fields, "priceTest", "pricePaidAt", "priceCheckoutId").get(),
    getInternalUids(),
  ]);
  const rows = (snapshot: typeof exposures) => snapshot.docs.map(doc => ({ ...doc.data(), key: doc.id }));
  return priceReport(test, rows(exposures), rows(checkouts), rows(payments), internal);
}

run().then(report => console.log(JSON.stringify(report, null, 2))).catch(error => {
  console.error("Could not read the Premium price report.", error.message);
  process.exitCode = 1;
});
