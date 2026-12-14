"use client";

import { useEffect, useState } from "react";
import { formatPrice, type PremiumPrice } from "@/lib/pricing";
import { knownPremiumPrice, loadPremiumPrice, recordVisiblePrice } from "@/lib/localPrice";

/** Wait for the server's local offer before showing an amount or allowing payment. */
export function usePremiumPrice({ gift = false, exposed = false, examId }: {
  gift?: boolean; exposed?: boolean; examId?: string;
} = {}): string {
  const [price, setPrice] = useState<PremiumPrice | null>(null);
  useEffect(() => {
    let live = true;
    const update = () => {
      void loadPremiumPrice(gift).then((p) => {
        if (!live) return;
        const current = gift ? p : knownPremiumPrice(examId);
        // No price cues on locked steps before a measured offer opens.
        setPrice(current && "experiment" in current && current.experiment && !exposed ? null : current);
      });
    };
    update();
    window.addEventListener("tigertest-analytics-permission", update);
    if (!gift) window.addEventListener("focus", update);
    return () => {
      live = false;
      window.removeEventListener("tigertest-analytics-permission", update);
      window.removeEventListener("focus", update);
    };
  }, [gift, examId, exposed]);
  useEffect(() => {
    if (!price || !exposed || gift) return;
    const show = () => {
      if (document.visibilityState === "visible" && price === knownPremiumPrice(examId)) void recordVisiblePrice(examId);
    };
    show();
    document.addEventListener("visibilitychange", show);
    return () => document.removeEventListener("visibilitychange", show);
  }, [price, exposed, gift, examId]);
  return price ? formatPrice(price) : "";
}
