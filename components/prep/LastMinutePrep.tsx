"use client";

import dynamic from "next/dynamic";
import { ArrowLeft, Timer } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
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
}

export interface PrepControls {
  action: ReactNode;
  recordAnswer: (id: string, correct: boolean) => void;
}

/** Free learners practice directly in the report. Full practice uses their
 * first answers in the current list, without writing to saved progress. */
export function LastMinutePrep({ source, lang, unlocked, mistakes, ready, children }: PrepProps & {
  mistakes: readonly CommonMistake[];
  ready: boolean;
  children: (prep?: PrepControls) => ReactNode;
}) {
  const answers = useRef(new Map<string, boolean>());
  const [roundAnswers, setRoundAnswers] = useState<ReadonlyMap<string, boolean> | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const returning = useRef(false);
  useEffect(() => {
    if (roundAnswers) back.current?.focus();
    else if (returning.current) {
      trigger.current?.focus();
      returning.current = false;
    }
  }, [roundAnswers]);

  if (!ready || !unlocked || (source.kind === "v2" && !source.exam.premium) ||
      (source.kind !== "dmv" && isChildPath(source.exam.slug))) return children();

  const title = prepCopy[lang].title;
  const action = (
    <button ref={trigger} type="button" lang={lang}
      onClick={() => setRoundAnswers(new Map(answers.current))}
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline">
      <Timer aria-hidden="true" className="h-4 w-4 shrink-0" />
      {title}
    </button>
  );
  function recordAnswer(id: string, correct: boolean) {
    if (!answers.current.has(id)) answers.current.set(id, correct);
  }

  return (
    <>
      {/* Keep expanded rows and their answers intact while practicing. */}
      <div hidden={!!roundAnswers}>{children({ action, recordAnswer })}</div>
      {roundAnswers && (
        <section lang={lang} aria-label={title}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3">
            <button type="button" ref={back} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand-dark hover:underline"
              onClick={() => { returning.current = true; setRoundAnswers(null); }}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              {createT(lang)("stats.commonMistakes")}
            </button>
            <h2 className="text-sm font-bold">{title}</h2>
          </div>
          <PrepChoices source={source} lang={lang} mistakes={mistakes} attempts={roundAnswers} />
        </section>
      )}
    </>
  );
}
