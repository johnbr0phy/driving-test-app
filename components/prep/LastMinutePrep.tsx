"use client";

import dynamic from "next/dynamic";
import { ChevronDown, Timer } from "lucide-react";
import { useId, useRef, useState } from "react";
import { createT, type Language } from "@/i18n";
import type { PrepSource } from "@/lib/prepPool";
import { prepCopy } from "@/lib/prepCopy";
import { isChildPath } from "@/lib/privacyRegion";

function Loading() {
  return <div role="status" className="h-32 animate-pulse rounded-xl bg-brand-light" />;
}

const PrepChoices = dynamic(() => import("./PrepChoices"), { loading: Loading });

export function LastMinutePrep({ source, lang, unlocked, communityOn, onUnlock }: {
  source: PrepSource;
  lang: Language;
  unlocked: boolean;
  communityOn: boolean;
  onUnlock?: (item: string, label: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const region = useId();
  const copy = prepCopy[lang];
  if (source.kind === "v2" && !source.exam.premium) return null;
  if (source.kind !== "dmv" && isChildPath(source.exam.slug)) return null;
  const exit = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <section className="mb-5 rounded-xl border border-brand bg-white dark:bg-gray-900" lang={lang}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={region}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left hover:bg-brand-light">
        <Timer aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-dark" />
        <span className="flex flex-1 flex-wrap items-center justify-between gap-1">
          <span className="text-sm font-bold">{copy.title}</span>
          <span className="text-xs font-semibold text-brand-dark">{unlocked ? createT(lang)("common.startPracticing") : copy.preview}</span>
        </span>
        <ChevronDown aria-hidden="true" className={"h-4 w-4 shrink-0 " + (open ? "rotate-180" : "")} />
      </button>
      <div id={region} hidden={!open}>
        {open && <PrepChoices source={source} lang={lang} communityOn={communityOn} exit={exit}
          preview={!unlocked} unlock={unlocked || !onUnlock ? undefined : () => onUnlock("last_minute_prep", copy.title)} />}
      </div>
    </section>
  );
}
