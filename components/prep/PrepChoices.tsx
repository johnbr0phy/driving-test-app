"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { createT, type Language } from "@/i18n";
import { prepHistory, prepPool, type PrepItem, type PrepSource } from "@/lib/prepPool";
import { prepRound, PREP_LENGTH, type PrepHistory, type CommonMistake } from "@/lib/lastMinutePrep";
import { prepCopy } from "@/lib/prepCopy";
import PrepRound from "./PrepRound";
import { STATS_FREE_ROWS, STATS_FREE_ROWS_MOBILE } from "@/components/stats/StatsParts";

export default function PrepChoices({ source, lang, mistakes, preview, unlock, exit }: {
  source: PrepSource;
  lang: Language;
  mistakes: readonly CommonMistake[];
  preview: boolean;
  unlock?: () => void;
  exit: () => void;
}) {
  const [pool, setPool] = useState<{ items: PrepItem[]; history: PrepHistory }>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [round, setRound] = useState<ReturnType<typeof prepRound<PrepItem>>>();
  // Stats renders recreate the config. Snapshot it for this round, keyed
  // on Stats by exam/state, user, entitlement and language.
  const [exam] = useState(source);
  const examId = exam.kind === "dmv" ? "dmv" : exam.exam.id;
  const copy = prepCopy[lang];
  const t = createT(lang);
  const start = (mode: keyof typeof PREP_LENGTH) => {
    if (!pool) return;
    const limit = window.matchMedia("(min-width: 768px)").matches ? STATS_FREE_ROWS : STATS_FREE_ROWS_MOBILE;
    const next = prepRound(pool.items, mode, !preview, pool.history, mistakes, limit);
    if (next.questions.length) setRound(next);
    else setError(true);
  };
  useEffect(() => {
    let live = true;
    Promise.all([prepPool(exam, lang), prepHistory(exam)])
      .then(([items, history]) => {
        if (!live) return;
        if (!items.some(item => !preview || item.free)) setError(true);
        else setPool({ items, history });
      })
      .catch(() => { if (live) setError(true); });
    return () => { live = false; };
  }, [attempt, exam, lang, preview]);

  return (
    <div className="px-3 pb-4 sm:px-4">
      {round ? <PrepRound examId={examId} lang={lang} round={round} unlock={unlock} exit={exit} />
        : error ? (
          <div role="alert" className="text-sm">
            {t("testPage.unableToLoad")}{" "}
            <button type="button" className="font-bold underline" onClick={() => { setError(false); setAttempt(attempt + 1); }}>
              {t("common.syncRetry")}
            </button>
          </div>
        ) : !pool ? <p role="status" className="text-sm">{t("common.loading")}</p> : (
          <>
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
              {mistakes.length > 0 && <>{copy.detail}{" "}</>}{copy.scoreNote}
            </p>
            <div className="space-y-2">
              {(["quick", "tomorrow", "week"] as const).map(mode => (
                <button key={mode} type="button"
                  className="flex w-full items-center gap-2 rounded-xl bg-brand-light p-3 text-left text-sm font-semibold text-brand-dark hover:underline"
                  onClick={() => start(mode)}>
                  <span className="flex-1">{copy[mode]}</span>
                  {!preview && <span className="text-xs">{Math.min(PREP_LENGTH[mode], pool.items.length)} {copy.questions}</span>}
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
            {unlock && <button type="button" className="mt-3 w-full p-2 text-sm font-bold text-brand-dark hover:underline" onClick={unlock}>
              {t("common.unlockWithPremium")} · {copy.title}
            </button>}
          </>
        )}
    </div>
  );
}
