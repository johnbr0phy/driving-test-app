"use client";

import { useEffect, useRef, useState } from "react";
import { loadStripe } from "@stripe/stripe-js/pure";
import type { ApplePayCheckout } from "@/lib/startCheckout";
import { canOfferApplePay, mountPaywallApplePay } from "@/lib/paywallApplePay";

interface Props {
  prepare: () => Promise<ApplePayCheckout>;
  disabled?: boolean;
  onBusyChange?: (busy: boolean) => void;
  onTotalChange?: (price: string | null) => void;
}

export function PaywallApplePay({ prepare, disabled = false, onBusyChange, onTotalChange }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const disabledRef = useRef(disabled);
  const [total, setTotal] = useState<string | null>(null);
  const [error, setError] = useState("");
  disabledRef.current = disabled;

  useEffect(() => {
    setTotal(null);
    setError("");
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key || !container.current || !canOfferApplePay()) return;
    const unmount = mountPaywallApplePay(container.current, {
      load: () => loadStripe(key),
      prepare,
      disabled: () => disabledRef.current,
      show: price => {
        setTotal(price);
        onTotalChange?.(price);
      },
      error: setError,
      busy: busy => {
        if (busy) setError("");
        onBusyChange?.(busy);
      },
      complete: url => window.location.assign(url),
    });
    return () => {
      unmount();
      onTotalChange?.(null);
    };
  }, [prepare, onBusyChange, onTotalChange]);

  return (
    <div className={total ? "w-full" : "pointer-events-none invisible absolute h-0 w-full overflow-hidden"} aria-hidden={!total} inert={!total || disabled}>
      <div ref={container} />
      {error && total && <p className="mt-1 text-sm text-red-700 dark:text-red-300" role="alert">{error}</p>}
    </div>
  );
}
