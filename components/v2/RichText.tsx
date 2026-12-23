"use client";

import { useMemo } from "react";
import { richTextBlocks, type RenderSlot } from "@/components/v2/richTextNodes";

export type { Slot } from "@/components/v2/richTextNodes";

// Client wrapper; the parser and KaTeX rendering live in richTextNodes.tsx.
export function RichText({ text, className = "", renderSlot, lang }: { text: string; className?: string; renderSlot?: RenderSlot; lang?: string }) {
  const nodes = useMemo(() => richTextBlocks(text, renderSlot), [text, renderSlot]);
  return <div lang={lang} className={`v2-rich leading-relaxed ${className}`}>{nodes}</div>;
}
