"use client";

import dynamic from "next/dynamic";
import { ChevronDown, Timer } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { createT, type Language } from "@/i18n";
import type { PrepSource } from "@/lib/prepPool";
import type { CommonMistake } from "@/lib/lastMinutePrep";
import { prepCopy } from "@/lib/prepCopy";
import { isChildPath } from "@/lib/privacyRegion";

const PrepChoices = dynamic(() => import("./PrepChoices"), {
  loading: () => <div role="status" className="h-32 animate-pulse rounded-xl bg-brand-light" />,
});

export interface PrepProps {
  source: PrepSource;
  lang: Language;
  unlocked: boolean;
  onUnlock?: (item: string, label: string) => void;
}

/** Practice is a view of Common Mistakes. Keep the list mounted so a learner
 * can go back to the rows they expanded without losing their answers. */
export function LastMinutePrep({ source, lang, unlocked, onUnlock, mistakes, ready, children }: PrepProps & {
  mistakes: readonly CommonMistake[];
  ready: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const region = useId();
  const copy = prepCopy[lang];
  if (!ready || (source.kind === "v2" && !source.exam.premium) ||
      (source.kind !== "dmv" && isChildPath(source.exam.slug))) return children;

  const exit = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <>
      <section className="mb-4 rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900" lang={lang}>
        <button ref={trigger} type="button" aria-expanded={open} aria-controls={region}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left hover:bg-brand-light sm:px-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light">
            <Timer aria-hidden="true" className="h-4 w-4 text-brand-dark" />
          </span>
          <span className="flex flex-1 flex-wrap items-center justify-between gap-1">
            <span className="text-sm font-bold">{copy.title}</span>
            <span className="text-xs font-semibold text-brand-dark">{unlocked ? createT(lang)("common.startPracticing") : copy.preview}</span>
          </span>
          <ChevronDown aria-hidden="true" className={"h-4 w-4 shrink-0 " + (open ? "rotate-180" : "")} />
        </button>
        <div id={region} hidden={!open}>
          {open && <PrepChoices source={source} lang={lang} mistakes={mistakes} exit={exit}
            preview={!unlocked} unlock={unlocked || !onUnlock ? undefined : () => onUnlock("last_minute_prep", copy.title)} />}
        </div>
      </section>
      <div hidden={open}>{children}</div>
    </>
  );
}
