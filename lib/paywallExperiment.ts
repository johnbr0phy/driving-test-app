"use client";

import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { auth } from "@/lib/firebase";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { isNativeApp } from "@/lib/native-app";
import { APPLE_PAY_PAYWALL_TEST_ID, applePayPaywallArm, isPaywallPreviewId, type ApplePayPaywallArm } from "@/lib/paywallPreviewTestIds";
import { isPaywallHit, type PaywallHit } from "@/lib/paywallTestIds";

export type PaywallVisit = { arm: ApplePayPaywallArm; hit: PaywallHit };

interface StoredVisit {
  id: string;
  hit: PaywallHit;
  hitAt: number;
}

// Neither the retired John test nor the contextual Preview used this storage key.
const KEY = `tigertest-${APPLE_PAY_PAYWALL_TEST_ID}`;
const HIT_GAP_MS = 10 * 60_000;

function readVisit(): StoredVisit | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const visit = JSON.parse(raw);
    return isPaywallPreviewId(visit?.id) && isPaywallHit(visit.hit) && Number.isFinite(visit.hitAt) ? visit : null;
  } catch {
    return null;
  }
}

const acknowledged = new Set<string>();
const pending = new Map<string, Promise<void>>();

function canMeasure(originExamId?: string): boolean {
  return typeof window !== "undefined" && !window.location.pathname.startsWith("/admin") &&
    !childPreviewContext(window.location.pathname, window.location.search, originExamId) &&
    !isNativeApp() && !guestPaidEmail() &&
    checkoutMeasurementAllowed(window.location.pathname, auth.currentUser?.email);
}

// Never generate an assignment from checkout, an unopened modal, or a free exit.
export function paywallExperimentIdForCheckout(originExamId?: string, returnPath?: string | null): string | undefined {
  try {
    const pageLanguage = document.documentElement?.lang;
    if ((pageLanguage && pageLanguage.split("-")[0] !== "en") || !canMeasure(originExamId) ||
        (returnPath && childPreviewContext(returnPath))) return undefined;
    return readVisit()?.id;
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
    const user = auth.currentUser;
    const token = await user?.getIdToken();
    if (auth.currentUser !== user || !canMeasure(originExamId)) return;
    const response = await fetch("/api/analytics/paywall-preview", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify({ paywallTest: APPLE_PAY_PAYWALL_TEST_ID, id, kind, ...(sessionId && { sessionId }) }),
    });
    if (response.ok) acknowledged.add(key);
  })().catch(() => { /* A subsequent lock encounter retries the same browser key. */ })
    .finally(() => pending.delete(key));
  pending.set(key, task);
  return task;
}

/** A visit starts on an eligible, visible modal. Reopening within ten minutes
 * keeps both variants on the same message. The third message is reused thereafter. */
export async function openPaywallExperiment(
  language: string, originExamId?: string, now = Date.now(), signal?: AbortSignal,
): Promise<PaywallVisit | null> {
  function assign(): PaywallVisit | null {
    if (signal?.aborted || !canMeasure(originExamId)) return null;
    let visit = readVisit();
    if (!visit) {
      visit = { id: crypto.randomUUID(), hit: 1, hitAt: now };
      localStorage.setItem(KEY, JSON.stringify(visit));
    } else if (now - visit.hitAt > HIT_GAP_MS && visit.hit < 3) {
      visit = { ...visit, hit: visit.hit === 1 ? 2 : 3, hitAt: now };
      localStorage.setItem(KEY, JSON.stringify(visit));
    }
    void report(visit.id, "exposed", originExamId);
    return { arm: applePayPaywallArm(visit.id), hit: visit.hit };
  }
  try {
    if (language !== "en" || !canMeasure(originExamId)) return null;
    // Serialize first encounters across tabs. Returning buyers already share an ID.
    if (!readVisit() && navigator.locks) return await navigator.locks.request(KEY, { signal }, assign);
    return assign();
  } catch {
    return null;
  }
}

export function recordPaywallFreeExit(originExamId?: string): void {
  const id = paywallExperimentIdForCheckout(originExamId);
  if (id) void report(id, "exposed", originExamId).then(() => report(id, "continued", originExamId));
}

export function recordWalletCheckoutStart(sessionId: string, originExamId?: string, returnPath?: string | null): void {
  const id = paywallExperimentIdForCheckout(originExamId, returnPath);
  if (id) void report(id, "wallet_started", originExamId, sessionId);
}
