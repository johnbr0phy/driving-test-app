"use client";

import { checkoutMeasurementAllowed } from "@/lib/checkoutEligibility";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { auth } from "@/lib/firebase";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { isNativeApp } from "@/lib/native-app";
import { APPLE_PAY_PAYWALL_TEST_ID, isPaywallPreviewId } from "@/lib/paywallPreviewTestIds";
import { isPaywallHit, type PaywallHit } from "@/lib/paywallTestIds";

/**
 * The John vs Classic Apple Pay test ended on Dec 12 2026 and John kept Classic.
 * Every browser now gets Classic. The browser key that counted paywall
 * visits during the test still drives Classic's second- and third-visit copy,
 * so Classic looks exactly as it did for the control arm. Nothing is reported
 * and checkouts carry no experiment fields.
 */
export type PaywallVisit = { arm: "classic"; hit: PaywallHit };

interface StoredVisit {
  id: string;
  hit: PaywallHit;
  hitAt: number;
}

// Kept from the ended test so returning browsers keep their visit count.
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

// The same audience that saw the control's return-visit copy during the test.
function countsVisits(originExamId?: string): boolean {
  return typeof window !== "undefined" && !window.location.pathname.startsWith("/admin") &&
    !childPreviewContext(window.location.pathname, window.location.search, originExamId) &&
    !isNativeApp() && !guestPaidEmail() &&
    checkoutMeasurementAllowed(window.location.pathname, auth.currentUser?.email);
}

/** A visit starts on an eligible, visible modal. Reopening within ten minutes
 * keeps the same message. The third message is reused thereafter. */
export async function openPaywallExperiment(
  language: string, originExamId?: string, now = Date.now(), signal?: AbortSignal,
): Promise<PaywallVisit | null> {
  function assign(): PaywallVisit | null {
    if (signal?.aborted || !countsVisits(originExamId)) return null;
    let visit = readVisit();
    if (!visit) {
      visit = { id: crypto.randomUUID(), hit: 1, hitAt: now };
      localStorage.setItem(KEY, JSON.stringify(visit));
    } else if (now - visit.hitAt > HIT_GAP_MS && visit.hit < 3) {
      visit = { ...visit, hit: visit.hit === 1 ? 2 : 3, hitAt: now };
      localStorage.setItem(KEY, JSON.stringify(visit));
    }
    return { arm: "classic", hit: visit.hit };
  }
  try {
    if (language !== "en" || !countsVisits(originExamId)) return null;
    // Serialize first encounters across tabs so they share one visit count.
    if (!readVisit() && navigator.locks) return await navigator.locks.request(KEY, { signal }, assign);
    return assign();
  } catch {
    return null;
  }
}
