"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { loadPaywallStripe, probePaywallApplePay } from "@/lib/paywallStripe";
import { useStore } from "@/store/useStore";
import type { ApplePayCheckout } from "@/lib/startCheckout";
import { canOfferApplePay, mountPaywallApplePay } from "@/lib/paywallApplePay";

interface Props {
  prepare: () => Promise<ApplePayCheckout>;
  disabled?: boolean;
  onBusyChange?: (busy: boolean) => void;
  onTotalChange?: (price: string | null) => void;
}

export function PaywallApplePay({ prepare, disabled = false, onBusyChange, onTotalChange }: Props) {
  const { resolvedTheme } = useTheme();
  const { t } = useTranslation();
  // Shown in place of a second charge; the page shows Premium once reloaded.
  const alreadyPremiumText = useRef("");
  alreadyPremiumText.current = t("paywall.alreadyPremium");
  const theme = useRef(resolvedTheme);
  const controller = useRef<ReturnType<typeof mountPaywallApplePay> | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const disabledRef = useRef(disabled);
  const [total, setTotal] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  disabledRef.current = disabled;

  useLayoutEffect(() => {
    theme.current = resolvedTheme;
    controller.current?.setTheme(resolvedTheme);
  }, [resolvedTheme]);

  useLayoutEffect(() => {
    setTotal(null);
    setError("");
    setChecking(false);
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key || !container.current || !canOfferApplePay()) return;
    setChecking(true);
    // Keep the hosted button in place while Stripe checks the wallet. Release
    // the space if a browser extension or a stalled connection silences Stripe.
    const timeout = window.setTimeout(() => setChecking(false), 8000);
    controller.current = mountPaywallApplePay(container.current, {
      load: loadPaywallStripe,
      available: probePaywallApplePay,
      prepare,
      alreadyPremium: () => {
        const state = useStore.getState();
        return !state.isGuest && state.subscription?.isPremium === true;
      },
      premium: () => setError(alreadyPremiumText.current),
      disabled: () => disabledRef.current,
      show: price => {
        window.clearTimeout(timeout);
        setChecking(false);
        setTotal(price);
        onTotalChange?.(price);
      },
      error: setError,
      busy: busy => {
        if (busy) setError("");
        onBusyChange?.(busy);
      },
      complete: url => window.location.assign(url),
    }, theme.current);
    return () => {
      window.clearTimeout(timeout);
      controller.current?.destroy();
      controller.current = null;
      onTotalChange?.(null);
    };
  }, [prepare, onBusyChange, onTotalChange]);

  return (
    <div className={total || checking ? "relative w-full" : "pointer-events-none invisible absolute h-0 w-full overflow-hidden"} aria-hidden={!total} inert={!total || disabled}>
      {checking && <div className="h-12 w-full rounded-full bg-gray-100 motion-safe:animate-pulse dark:bg-gray-800" />}
      <div ref={container} className={total ? undefined : "invisible absolute inset-x-0 top-0"} />
      {error && total && <p className="mt-1 text-sm text-red-700 dark:text-red-300" role="alert">{error}</p>}
    </div>
  );
}
