"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "@/contexts/LanguageContext";
import { loadPaywallStripe, probePaywallWallet, walletPlaceholderHeight } from "@/lib/paywallStripe";
import { useStore } from "@/store/useStore";
import type { WalletCheckout } from "@/lib/startCheckout";
import { canOfferWallet, mountPaywallWallet, WALLET_BUTTON_HEIGHT } from "@/lib/paywallWallet";

/** Choose the card label before first paint. Only Stripe can supply the final total. */
export interface WalletDisplay {
  total: string | null;
}

interface Props {
  prepare: () => Promise<WalletCheckout>;
  disabled?: boolean;
  onBusyChange?: (busy: boolean) => void;
  onWalletChange: (display: WalletDisplay | null) => void;
}

export function PaywallWallet({ prepare, disabled = false, onBusyChange, onWalletChange }: Props) {
  const { resolvedTheme } = useTheme();
  const { t } = useTranslation();
  // Shown in place of a second charge; the page shows Premium once reloaded.
  const alreadyPremiumText = useRef("");
  alreadyPremiumText.current = t("paywall.alreadyPremium");
  const theme = useRef(resolvedTheme);
  const controller = useRef<ReturnType<typeof mountPaywallWallet> | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const disabledRef = useRef(disabled);
  const [total, setTotal] = useState<string | null>(null);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);
  const [error, setError] = useState("");
  disabledRef.current = disabled;

  useLayoutEffect(() => {
    theme.current = resolvedTheme;
    controller.current?.setTheme(resolvedTheme);
  }, [resolvedTheme]);

  useLayoutEffect(() => {
    setTotal(null);
    setError("");
    setPlaceholderHeight(0);
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    const height = walletPlaceholderHeight();
    if (!key || !container.current || !height || !canOfferWallet()) return;
    setPlaceholderHeight(height);
    onWalletChange({ total: null });
    // Once the space is released, a late response must not insert a button under a tap.
    const timeout = window.setTimeout(() => {
      controller.current?.destroy();
      controller.current = null;
      setPlaceholderHeight(0);
    }, 8000);
    controller.current = mountPaywallWallet(container.current, {
      load: loadPaywallStripe,
      available: probePaywallWallet,
      prepare,
      alreadyPremium: () => {
        const state = useStore.getState();
        return !state.isGuest && state.subscription?.isPremium === true;
      },
      premium: () => setError(alreadyPremiumText.current),
      disabled: () => disabledRef.current,
      show: price => {
        window.clearTimeout(timeout);
        setPlaceholderHeight(0);
        setTotal(price);
        onWalletChange({ total: price });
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
      onWalletChange(null);
    };
  }, [prepare, onBusyChange, onWalletChange]);

  return (
    <div
      className={total || placeholderHeight ? "relative w-full min-w-0" : "pointer-events-none invisible absolute h-0 w-full overflow-hidden"}
      style={{ minHeight: total ? WALLET_BUTTON_HEIGHT : placeholderHeight }}
      aria-hidden={!total}
      inert={!total || disabled}
    >
      {placeholderHeight > 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <LoaderCircle className="h-5 w-5 motion-safe:animate-spin" />
        </div>
      )}
      {/* Keep the mount at its final width from the first measurement. Allow two wallet rows to grow. */}
      <div
        ref={container}
        className={`w-full min-w-0 [&>div]:w-full [&_iframe]:min-h-12 [&_iframe]:min-w-full [&_iframe]:max-w-full ${total
          ? "opacity-100 motion-safe:transition-opacity motion-safe:duration-150 motion-safe:ease-out"
          : "pointer-events-none opacity-0"}`}
      />
      {error && total && <p className="mt-1 text-sm text-red-700 dark:text-red-300" role="alert">{error}</p>}
    </div>
  );
}
