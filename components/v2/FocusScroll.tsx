"use client";

import { ReactNode, Ref } from "react";
import { Footer } from "@/components/Footer";

/**
 * The scrolling body of a full-screen v2 training layer (drills, Basics).
 * The layer covers the layout's footer, so the same site footer is drawn at
 * the end of the scroll, under the progress bar, as on DMV and v1 training.
 * Short screens keep the footer at the bottom of the layer.
 */
export function FocusScroll({ children, ref }: { children: ReactNode; ref?: Ref<HTMLDivElement> }) {
  return (
    <div className="v2-scroll" ref={ref}>
      <div className="flex min-h-full flex-col">
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
    </div>
  );
}
