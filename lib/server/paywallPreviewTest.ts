import type { Firestore, Transaction } from "firebase-admin/firestore";
import type { NextRequest } from "next/server";
import { checkoutDeviceFor } from "@/lib/checkoutSteps";
import { NATIVE_APP_UA_TOKEN } from "@/lib/native-app";
import { isPaywallPreviewId, PAYWALL_PREVIEW_TEST_ID, PAYWALL_PREVIEW_WINDOW_MS, paywallPreviewArm } from "@/lib/paywallPreviewTestIds";
import { checkoutMeasurementAllowed } from "@/lib/server/checkoutDimensions";
import { visitorCountry } from "@/lib/server/visitorCountry";

export function previewRequestAllowed(request: NextRequest, path: string, email: string | null, classMember: boolean): boolean {
  const ua = request.headers.get("user-agent") ?? "";
  return !ua.includes(NATIVE_APP_UA_TOKEN) && checkoutDeviceFor(ua, 0) === "mobile" &&
    checkoutMeasurementAllowed(request, path, visitorCountry(request), email, classMember);
}

function exposureData(id: string, at: Date) {
  return { test: PAYWALL_PREVIEW_TEST_ID, arm: paywallPreviewArm(id), exposedAt: at.toISOString() };
}

export function withinPreviewWindow(exposedAt: unknown, timeMs: number): boolean {
  if (typeof exposedAt !== "string") return false;
  const start = Date.parse(exposedAt);
  return Number.isFinite(start) && timeMs >= Math.floor(start / 1000) * 1000 && timeMs < start + PAYWALL_PREVIEW_WINDOW_MS;
}

export async function recordPreviewExposure(db: Firestore, id: string, kind: "exposed" | "continued", at = new Date()): Promise<void> {
  const ref = db.collection("paywallPreviewExposures").doc(id);
  await db.runTransaction(async tx => {
    const existing = (await tx.get(ref)).data();
    if (!existing) {
      // A free-exit click can also land after a failed first exposure beacon.
      tx.set(ref, { ...exposureData(id, at), ...(kind === "continued" && { continuedAt: at.toISOString() }) });
      return;
    }
    if (kind === "continued" && !existing.continuedAt && withinPreviewWindow(existing.exposedAt, at.getTime())) {
      tx.set(ref, { continuedAt: at.toISOString() }, { merge: true });
    }
  });
}

function purchaseFields(id: string, exposedAt: string, paidSeconds: number) {
  if (!withinPreviewWindow(exposedAt, paidSeconds * 1000)) return {};
  return {
    paywallPreviewTest: PAYWALL_PREVIEW_TEST_ID,
    paywallPreviewArm: paywallPreviewArm(id),
    paywallPreviewId: id,
    // Stripe events have whole-second timestamps. Preserve ordering within that second.
    paywallPreviewPaidAt: new Date(Math.max(Date.parse(exposedAt), paidSeconds * 1000)).toISOString(),
  };
}

/** Persist the association locally. Stripe receives only the experiment version. */
export async function recordPreviewCheckout(db: Firestore, session: string, id: string, at: Date): Promise<void> {
  const exposureRef = db.collection("paywallPreviewExposures").doc(id);
  const checkoutRef = db.collection("paywallPreviewCheckouts").doc(session);
  await db.runTransaction(async tx => {
    const [exposureDoc, checkoutDoc] = await Promise.all([tx.get(exposureRef), tx.get(checkoutRef)]);
    const exposure = exposureDoc.data();
    const settlement = checkoutDoc.data();
    // The immediate checkout and the first lock beacon can arrive in either order.
    const startedAt = at.toISOString();
    const exposedAt = exposure && exposure.exposedAt < startedAt ? exposure.exposedAt : startedAt;
    if (!withinPreviewWindow(exposedAt, at.getTime())) return;
    if (!exposure?.checkoutAt || exposure.checkoutAt > startedAt) {
      tx.set(exposureRef, { ...exposureData(id, new Date(exposedAt)), checkoutAt: startedAt }, { merge: true });
    }
    tx.set(checkoutRef, { id, exposedAt });
    // A fast payment can also beat the optional, post-response checkout write.
    if (settlement?.paymentId && typeof settlement.paidSeconds === "number") {
      const fields = purchaseFields(id, exposedAt, settlement.paidSeconds);
      if (fields.paywallPreviewId) tx.set(db.collection("payments").doc(settlement.paymentId), fields, { merge: true });
    }
  });
}

/** Wallet sessions exist before the learner acts. Associate a real exposure
 * with its session but leave the checkout timestamp unset until interaction. */
export async function preparePreviewWallet(db: Firestore, session: string, id: string, at = new Date()): Promise<void> {
  const exposureRef = db.collection("paywallPreviewExposures").doc(id);
  await db.runTransaction(async tx => {
    const exposure = (await tx.get(exposureRef)).data();
    const exposedAt = exposure?.exposedAt ?? at.toISOString();
    if (!withinPreviewWindow(exposedAt, at.getTime())) return;
    if (!exposure) tx.set(exposureRef, exposureData(id, at));
    tx.set(db.collection("paywallPreviewCheckouts").doc(session), { id, exposedAt, wallet: true });
  });
}

async function markWalletStart(db: Firestore, tx: Transaction, id: string, at: string) {
  const ref = db.collection("paywallPreviewExposures").doc(id);
  const exposure = (await tx.get(ref)).data();
  if (exposure && withinPreviewWindow(exposure.exposedAt, Date.parse(at)) &&
      (!exposure.checkoutAt || at < exposure.checkoutAt)) {
    tx.set(ref, { checkoutAt: at }, { merge: true });
  }
}

export async function recordWalletStart(db: Firestore, session: string, id: string, at = new Date()): Promise<void> {
  const ref = db.collection("paywallPreviewCheckouts").doc(session);
  await db.runTransaction(async tx => {
    const checkout = (await tx.get(ref)).data();
    if (checkout?.wallet === true && checkout.id === id) {
      await markWalletStart(db, tx, id, at.toISOString());
    }
  });
}

export async function previewPurchaseFields(
  db: Firestore, tx: Transaction, session: string, paymentId: string, paidSeconds: number, markedSession: boolean,
) {
  const ref = db.collection("paywallPreviewCheckouts").doc(session);
  const checkout = (await tx.get(ref)).data();
  if (checkout && isPaywallPreviewId(checkout.id)) {
    const fields = purchaseFields(checkout.id, checkout.exposedAt, paidSeconds);
    // The wallet can settle even if the browser closes before its click beacon arrives.
    if (checkout.wallet && fields.paywallPreviewPaidAt) {
      await markWalletStart(db, tx, checkout.id, fields.paywallPreviewPaidAt);
    }
    return fields;
  }
  if (markedSession) tx.set(ref, { paymentId, paidSeconds });
  return {};
}
