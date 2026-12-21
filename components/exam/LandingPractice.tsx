"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { createT } from "@/i18n";
import { trainingPartOf } from "@/lib/exams";
import type { LandingPracticePlan } from "@/lib/landingPracticePlan";
import type { LandingTryQuestion } from "@/lib/landingTryQuestion";
import { useStore } from "@/store/useStore";
import { useV2Store } from "@/store/useV2Store";
import { practiceCopy } from "./FirstQuestionPass";

// Render only after grading. The store already has this tap, including a
// miss in the retry queue. The denominator is the open part, not its parent.
export function LandingPractice({ q, plan, onOpen }: {
  q: LandingTryQuestion;
  plan: LandingPracticePlan;
  onOpen: () => void;
}) {
  const { language, current, dashboard, more } = plan;
  const t = createT(language);
  const trained = useStore(s => s.trainingSets[q.setId]?.masteredIds);
  const drilled = useV2Store(s => q.v2 && s.drills[q.v2.drillKey]?.masteredIds);
  const mastered = q.v2 ? drilled : current.part
    ? trained?.filter(id => trainingPartOf(q.setId, id) === current.part) : trained;
  const correct = Math.min(mastered?.length ?? 0, current.size);
  const complete = correct === current.size;
  return (
    <section aria-labelledby="landing-practice-title" className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-600">
      <h2 id="landing-practice-title" className="text-lg font-bold text-gray-900 dark:text-white">{practiceCopy[language].free}</h2>
      <div className="mt-2 rounded-xl border border-gray-200 p-3 dark:border-gray-600">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
          <span className="text-sm font-semibold text-gray-900 dark:text-white">{current.name}</span>
          <span className="text-xs tabular-nums text-gray-600 dark:text-gray-300">{correct}/{current.size} {t("trainingPage.questionsCorrect")}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700" aria-hidden>
          <div className="h-full rounded-full bg-green-600 dark:bg-green-400" style={{ width: `${100 * correct / current.size}%` }} />
        </div>
        <Link href={complete ? dashboard : current.href} onClick={onOpen}
          className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-center font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
          {t(complete ? "common.goToDashboard" : "trainingCard.nextQuestion")}
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      </div>
      <div className="mt-1 divide-y divide-gray-100 dark:divide-gray-700">
        {more.map(step => (
          <Link key={step.href} href={step.href} onClick={onOpen} prefetch={false}
            className="flex min-h-12 items-center justify-between gap-2 px-1 py-2 text-sm font-medium text-gray-800 hover:underline dark:text-gray-100">
            {step.name}<ChevronRight className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden />
          </Link>
        ))}
      </div>
      {!complete && <Link href={dashboard} prefetch={false} onClick={onOpen}
        className="flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-brand-dark hover:underline">
        {t("common.goToDashboard")}<ArrowRight className="h-4 w-4" aria-hidden />
      </Link>}
    </section>
  );
}
