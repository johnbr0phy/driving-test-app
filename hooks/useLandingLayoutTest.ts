"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { applyLandingLayout } from "@/lib/landingLayoutTest";
import { beginLandingComparison } from "@/lib/funnel";

// Keep the answer callback on this particular impression. A different exam
// or a later visit in the same arm must never get credit for the first card.
export function useLandingLayoutTest(marker: RefObject<HTMLScriptElement | null>, active: boolean, loading: boolean) {
  const pathname = usePathname();
  const current = useRef<{ marker: HTMLScriptElement; path: string; answer?: () => void } | null>(null);
  useLayoutEffect(() => {
    const el = marker.current;
    if (!active || !el) {
      current.current = null;
      return;
    }
    if (current.current?.marker === el && current.current.path === pathname) return;
    const arm = applyLandingLayout(el);
    const resuming = el.previousElementSibling?.hasAttribute("data-resume");
    current.current = {
      marker: el,
      path: pathname,
      answer: arm && !resuming ? beginLandingComparison(arm, loading) : undefined,
    };
  }, [active, loading, marker, pathname]);
  return () => {
    current.current?.answer?.();
    // Presentation also works for previews and people who declined analytics.
    return marker.current?.dataset.landingLayout === "c";
  };
}
