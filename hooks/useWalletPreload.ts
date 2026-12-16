"use client";

import { useMemo } from "react";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import { guestPaidEmail } from "@/lib/guestPaidHint";
import { childPreviewContext } from "@/lib/paywallPreviewContext";
import { warmPaywallWallet } from "@/lib/paywallStripe";
import { canOfferWallet } from "@/lib/paywallWallet";
import { analyticsAllowed } from "@/lib/privacyRegion";
import { useStore } from "@/store/useStore";

// One React 19 callback ref for all the unlock buttons on a screen. The first
// visible one may load Stripe and check wallet support, never create a session.
function createWalletObserver(examId?: string) {
  let observer: IntersectionObserver | undefined;
  let warmed = false;
  const buttons = new Set<Element>();

  // A first visit can paint the lock before the country or consent is known.
  // Ask for a fresh intersection in case it has scrolled out of view since.
  function recheck() {
    if (warmed || document.visibilityState !== "visible") return;
    observer?.disconnect();
    buttons.forEach(button => observer?.observe(button));
  }

  function stop() {
    observer?.disconnect();
    window.removeEventListener("tigertest-analytics-permission", recheck);
    document.removeEventListener("visibilitychange", recheck);
  }

  function visible(entries: IntersectionObserverEntry[]) {
    if (warmed || document.visibilityState !== "visible") return;
    if (!entries.some(({ target, isIntersecting, intersectionRatio }) =>
      isIntersecting && intersectionRatio > 0 && buttons.has(target) && target.isConnected &&
      !target.closest("[inert], [disabled], [hidden], [aria-hidden=true]"))) return;

    // Apply the stricter consent and class checks to this optional head start
    // only. Opening the paywall still works without it.
    const { pathname, search } = window.location;
    try {
      if (/^\/(admin|upgrade)(\/|$)/.test(pathname) || new URLSearchParams(search).has("session_id")) return;
      if (childPreviewContext(pathname, search, examId) || !analyticsAllowed(pathname, true) ||
          guestPaidEmail() || !canOfferWallet()) return;
    } catch {
      return;
    }
    warmed = true;
    stop();
    warmPaywallWallet();
  }

  return (button: HTMLButtonElement | null) => {
    if (!button || warmed || typeof IntersectionObserver === "undefined") return;
    observer ??= new IntersectionObserver(visible, { threshold: 0.1 });
    if (!buttons.size) {
      window.addEventListener("tigertest-analytics-permission", recheck);
      document.addEventListener("visibilitychange", recheck);
    }
    buttons.add(button);
    observer.observe(button);
    return () => {
      buttons.delete(button);
      observer?.unobserve(button);
      if (!buttons.size) stop();
    };
  };
}

export function useWalletPreload(examId?: string) {
  const { user, ready } = useAccountNavigation();
  const unpaid = useStore(s => !s.subscription?.isPremium && (user
    ? s.userId === user.uid && !s.isGuest
    : !s.userId && !s.loadedUid));
  const observe = useMemo(() => createWalletObserver(examId), [examId]);
  return ready && unpaid ? observe : undefined;
}
