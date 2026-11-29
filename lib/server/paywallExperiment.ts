import type { Firestore, Transaction } from "firebase-admin/firestore";
import type { NextRequest } from "next/server";
import { NATIVE_APP_UA_TOKEN } from "@/lib/native-app";
import {
  APPLE_PAY_PAYWALL_TEST_ID, PAYWALL_PREVIEW_TEST_ID, PAYWALL_PREVIEW_WINDOW_MS,
  applePayPaywallArm, isCohortPaywallTest, isPaywallPreviewId, paywallPreviewArm, type CohortPaywallTest,
} from "@/lib/paywallPreviewTestIds";
import { checkoutMeasurementAllowed } from "@/lib/server/checkoutDimensions";
import { visitorCountry } from "@/lib/server/visitorCountry";

export function paywallMeasurementAllowed(request: NextRequest, path: string, email: string | null, classMember: boolean): boolean {
  const ua = request.headers.get("user-agent") ?? "";
  return !ua.includes(NATIVE_APP_UA_TOKEN) &&
    checkoutMeasurementAllowed(request, path, visitorCountry(request), email, classMember);
}

const CURRENT_EXPOSURES = "paywallApplePayExposures";

function exposureData(id: string, at: Date) {
  return { test: APPLE_PAY_PAYWALL_TEST_ID, arm: applePayPaywallArm(id), exposedAt: at.toISOString() };
}

function withinConversionWindow(exposedAt: unknown, timeMs: number): boolean {
  if (typeof exposedAt !== "string") return false;
  const start = Date.parse(exposedAt);
  return Number.isFinite(start) && timeMs >= Math.floor(start / 1000) * 1000 && timeMs < start + PAYWALL_PREVIEW_WINDOW_MS;
}

export async function recordPaywallExposure(db: Firestore, id: string, kind: "exposed" | "continued", at = new Date()): Promise<void> {
  const ref = db.collection(CURRENT_EXPOSURES).doc(id);
  await db.runTransaction(async tx => {
    const existing = (await tx.get(ref)).data();
    if (!existing) {
      // A free-exit click can also land after a failed first exposure beacon.
      tx.set(ref, { ...exposureData(id, at), ...(kind === "continued" && { continuedAt: at.toISOString() }) });
      return;
    }
    if (kind === "continued" && !existing.continuedAt && withinConversionWindow(existing.exposedAt, at.getTime())) {
      tx.set(ref, { continuedAt: at.toISOString() }, { merge: true });
    }
  });
}

function purchaseFields(test: CohortPaywallTest, id: string, exposedAt: string, paidSeconds: number) {
  if (!withinConversionWindow(exposedAt, paidSeconds * 1000)) return {};
  return {
    paywallPreviewTest: test,
    paywallPreviewArm: test === APPLE_PAY_PAYWALL_TEST_ID ? applePayPaywallArm(id) : paywallPreviewArm(id),
    paywallPreviewId: id,
    // Stripe events have whole-second timestamps. Preserve ordering within that second.
    paywallPreviewPaidAt: new Date(Math.max(Date.parse(exposedAt), paidSeconds * 1000)).toISOString(),
  };
}

/** Persist the association locally. Stripe receives only the experiment version. */
export async function recordPaywallCheckout(db: Firestore, session: string, id: string, at: Date): Promise<void> {
  const exposureRef = db.collection(CURRENT_EXPOSURES).doc(id);
  const checkoutRef = db.collection("paywallPreviewCheckouts").doc(session);
  await db.runTransaction(async tx => {
    const [exposureDoc, checkoutDoc] = await Promise.all([tx.get(exposureRef), tx.get(checkoutRef)]);
    const exposure = exposureDoc.data();
    const settlement = checkoutDoc.data();
    // The immediate checkout and the first lock beacon can arrive in either order.
    const startedAt = at.toISOString();
    const exposedAt = exposure && exposure.exposedAt < startedAt ? exposure.exposedAt : startedAt;
    if (!withinConversionWindow(exposedAt, at.getTime())) return;
    if (!exposure?.checkoutAt || exposure.checkoutAt > startedAt) {
      tx.set(exposureRef, { ...exposureData(id, new Date(exposedAt)), checkoutAt: startedAt }, { merge: true });
    }
    tx.set(checkoutRef, { id, exposedAt, test: APPLE_PAY_PAYWALL_TEST_ID });
    // A fast payment can also beat the optional, post-response checkout write.
    if (settlement?.test === APPLE_PAY_PAYWALL_TEST_ID && settlement.paymentId && typeof settlement.paidSeconds === "number") {
      const fields = purchaseFields(APPLE_PAY_PAYWALL_TEST_ID, id, exposedAt, settlement.paidSeconds);
      if (fields.paywallPreviewId) tx.set(db.collection("payments").doc(settlement.paymentId), fields, { merge: true });
    }
  });
}

/** Wallet sessions exist before the learner acts. Associate a real exposure
 * with its session but leave the checkout timestamp unset until interaction. */
export async function preparePaywallWallet(db: Firestore, session: string, id: string, at = new Date()): Promise<void> {
  const exposureRef = db.collection(CURRENT_EXPOSURES).doc(id);
  await db.runTransaction(async tx => {
    const exposure = (await tx.get(exposureRef)).data();
    const exposedAt = exposure?.exposedAt ?? at.toISOString();
    if (!withinConversionWindow(exposedAt, at.getTime())) return;
    if (!exposure) tx.set(exposureRef, exposureData(id, at));
    tx.set(db.collection("paywallPreviewCheckouts").doc(session), { id, exposedAt, wallet: true, test: APPLE_PAY_PAYWALL_TEST_ID });
  });
}

async function markWalletStart(db: Firestore, tx: Transaction, test: CohortPaywallTest, id: string, at: string) {
  const collection = test === APPLE_PAY_PAYWALL_TEST_ID ? CURRENT_EXPOSURES : "paywallPreviewExposures";
  const ref = db.collection(collection).doc(id);
  const exposure = (await tx.get(ref)).data();
  if (exposure && withinConversionWindow(exposure.exposedAt, Date.parse(at)) &&
      (!exposure.checkoutAt || at < exposure.checkoutAt)) {
    tx.set(ref, { checkoutAt: at }, { merge: true });
  }
}

export async function recordWalletStart(db: Firestore, session: string, id: string, test: CohortPaywallTest, at = new Date()): Promise<void> {
  const ref = db.collection("paywallPreviewCheckouts").doc(session);
  await db.runTransaction(async tx => {
    const checkout = (await tx.get(ref)).data();
    if (checkout?.wallet === true && checkout.id === id && (checkout.test ?? PAYWALL_PREVIEW_TEST_ID) === test) {
      await markWalletStart(db, tx, test, id, at.toISOString());
    }
  });
}

export async function paywallPurchaseFields(
  db: Firestore, tx: Transaction, session: string, paymentId: string, paidSeconds: number, markedTest: CohortPaywallTest | undefined,
) {
  const ref = db.collection("paywallPreviewCheckouts").doc(session);
  const checkout = (await tx.get(ref)).data();
  if (checkout && isPaywallPreviewId(checkout.id)) {
    // Pre-migration links have no version and always belong to the ended Preview cohort.
    const test = checkout.test ?? PAYWALL_PREVIEW_TEST_ID;
    if (!isCohortPaywallTest(test) || (markedTest && test !== markedTest)) return {};
    const fields = purchaseFields(test, checkout.id, checkout.exposedAt, paidSeconds);
    // The wallet can settle even if the browser closes before its click beacon arrives.
    if (checkout.wallet && fields.paywallPreviewPaidAt) {
      await markWalletStart(db, tx, test, checkout.id, fields.paywallPreviewPaidAt);
    }
    return fields;
  }
  if (markedTest) tx.set(ref, { paymentId, paidSeconds, test: markedTest });
  return {};
}
