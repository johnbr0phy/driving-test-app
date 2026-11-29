"use client";

import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { checkoutDeviceFor } from "@/lib/checkoutSteps";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { auth } from "@/lib/firebase";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { isNativeApp } from "@/lib/native-app";
import { isPaywallPreviewId, PAYWALL_PREVIEW_TEST_ID, paywallPreviewArm, type PaywallPreviewArm } from "@/lib/paywallPreviewTestIds";

export type { PaywallPreviewArm } from "@/lib/paywallPreviewTestIds";

const KEY = `tigertest-${PAYWALL_PREVIEW_TEST_ID}`;
const acknowledged = new Set<string>();
const pending = new Map<string, Promise<void>>();

function canMeasure(originExamId?: string): boolean {
  return typeof window !== "undefined" && !childPreviewContext(window.location.pathname, window.location.search, originExamId) &&
    !isNativeApp() && !guestPaidEmail() &&
    checkoutDeviceFor(navigator.userAgent, navigator.maxTouchPoints) === "mobile" &&
    checkoutMeasurementAllowed(window.location.pathname, auth.currentUser?.email);
}

// Never generate an assignment from checkout, an unopened modal, or a free exit.
export function paywallPreviewIdForCheckout(originExamId?: string, returnPath?: string | null): string | undefined {
  try {
    if (!canMeasure(originExamId) || (returnPath && childPreviewContext(returnPath))) return undefined;
    const id = localStorage.getItem(KEY);
    return isPaywallPreviewId(id) ? id : undefined;
  } catch {
    return undefined;
  }
}

function report(id: string, kind: "exposed" | "continued" | "wallet_started", originExamId?: string, sessionId?: string): Promise<void> {
  const key = id + kind + (sessionId ?? "");
  if (acknowledged.has(key)) return Promise.resolve();
  const existing = pending.get(key);
  if (existing) return existing;
  const task = (async () => {
    await auth.authStateReady();
    if (!canMeasure(originExamId)) return;
    const token = await auth.currentUser?.getIdToken();
    const response = await fetch("/api/analytics/paywall-preview", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify({ id, kind, ...(sessionId && { sessionId }) }),
    });
    if (response.ok) acknowledged.add(key);
  })().catch(() => { /* A subsequent lock encounter retries the same browser key. */ })
    .finally(() => pending.delete(key));
  pending.set(key, task);
  return task;
}

/** Call when an eligible lock appears, before either arm can interact with it. */
export function exposePaywallPreview(language: string, originExamId?: string): PaywallPreviewArm | null {
  try {
    if (language !== "en" || !canMeasure(originExamId)) return null;
    let id = localStorage.getItem(KEY);
    if (!isPaywallPreviewId(id)) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY, id);
    }
    void report(id, "exposed", originExamId);
    return paywallPreviewArm(id);
  } catch {
    return null;
  }
}

export function recordPaywallPreviewFreeExit(): void {
  const id = paywallPreviewIdForCheckout();
  if (id) void report(id, "exposed").then(() => report(id, "continued"));
}

export function recordWalletCheckoutStart(sessionId: string, originExamId?: string, returnPath?: string | null): void {
  const id = paywallPreviewIdForCheckout(originExamId, returnPath);
  if (id) void report(id, "wallet_started", originExamId, sessionId);
}
