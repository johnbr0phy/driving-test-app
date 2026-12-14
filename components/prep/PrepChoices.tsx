"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { createT, type Language } from "@/i18n";
import { prepHistory, prepPool, type PrepItem, type PrepSource } from "@/lib/prepPool";
import { prepRound, PREP_LENGTH, type PrepHistory, type PrepRates } from "@/lib/lastMinutePrep";
import { prepCopy } from "@/lib/prepCopy";
import PrepRound from "./PrepRound";

async function communityRates(examId: string): Promise<PrepRates> {
  // A missing report or a slow stats endpoint must never block a round.
  try {
    const query = examId === "dmv" ? "" : "?exam=" + encodeURIComponent(examId);
    const response = await fetch("/api/community-stats" + query, { signal: AbortSignal.timeout(2000) });
    const data: { questions: { questionId: string; errorRate: number }[] } = await response.json();
    return new Map(data.questions.map(q => [q.questionId, q.errorRate]));
  } catch {
    return new Map();
  }
}

export default function PrepChoices({ source, lang, communityOn, preview, unlock, exit }: {
  source: PrepSource;
  lang: Language;
  communityOn: boolean;
  preview: boolean;
  unlock?: () => void;
  exit: () => void;
}) {
  const [pool, setPool] = useState<{ items: PrepItem[]; history: PrepHistory; rates: PrepRates }>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [round, setRound] = useState<{ questions: PrepItem[]; total: number }>();
  // Dashboard renders recreate the config. Snapshot it for this round, keyed
  // on the dashboard by exam/state, user, entitlement and language.
  const [exam] = useState(source);
  const examId = exam.kind === "dmv" ? "dmv" : exam.exam.id;
  const copy = prepCopy[lang];
  const t = createT(lang);
  useEffect(() => {
    let live = true;
    Promise.all([prepPool(exam, lang), prepHistory(exam), communityOn ? communityRates(examId) : new Map<string, number>()])
      .then(([items, history, rates]) => {
        if (!live) return;
        if (!items.some(item => !preview || item.free)) setError(true);
        else setPool({ items, history, rates });
      })
      .catch(() => { if (live) setError(true); });
    return () => { live = false; };
  }, [attempt, exam, examId, lang, communityOn, preview]);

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
            <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{copy.detail}</p>
            <div className="space-y-2">
              {(["quick", "tomorrow", "week"] as const).map(mode => (
                <button key={mode} type="button"
                  className="flex w-full items-center gap-2 rounded-xl bg-brand-light p-3 text-left text-sm font-semibold text-brand-dark hover:underline"
                  onClick={() => setRound(prepRound(pool.items, mode, !preview, pool.history, pool.rates))}>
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
