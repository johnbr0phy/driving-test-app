"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ExamV2Config } from "@/lib/v2/types";
import { getBank } from "@/lib/v2/bank";
import { getSectionV2, v2Routes } from "@/lib/v2/registry";
import { basicsFor, basicsKey } from "@/lib/v2/basics";
import { drillQuestions, drillStateFor } from "@/lib/v2/training";
import { useV2Store } from "@/store/useV2Store";
import { useHydration } from "@/hooks/useHydration";
import { useV2Premium } from "@/hooks/useV2Premium";
import { hasDrillProgress, isDrillLocked } from "@/lib/v2/premium";
import { DrillLockScreen } from "./DrillLockScreen";
import { FocusMode } from "./FocusMode";
import { FocusScroll } from "./FocusScroll";
import { useV2Ui } from "@/lib/v2/ui";

/**
 * Front door of a drill's Basics: the skill list, with the exam-level
 * button taking over the bottom bar once every skill is learned. Anyone who
 * already knows the basics opens the exam level from the dashboard's own
 * step instead. Basics is free on every drill; only the exam
 * level of a Premium drill is gated, the same way DrillRunner gates it.
 */
export function DrillOverview({ exam, drillKeyParam }: { exam: ExamV2Config; drillKeyParam: string | null }) {
  const router = useRouter();
  const routes = v2Routes(exam);
  const allUi = useV2Ui();
  const ui = allUi.dashboard;
  const hydrated = useHydration();
  const drill = exam.drills.find((d) => d.key === drillKeyParam);
  const skills = drill ? basicsFor(drill) : [];
  const basicsMap = useV2Store((s) => s.basics);
  const drillsMap = useV2Store((s) => s.drills);
  const { isPremium, ready: premiumReady } = useV2Premium(exam.id);

  useEffect(() => {
    if (hydrated && !drill) router.replace(routes.dashboard);
  }, [hydrated, drill, router, routes.dashboard]);

  if (!hydrated || !drill) {
    return <div className="v2-focus items-center justify-center text-gray-600 dark:text-gray-300">{allUi.common.loading}</div>;
  }

  const section = getSectionV2(exam, drill.section);
  const questions = drillQuestions(getBank(exam.id).questions, drill, exam);
  const state = drillStateFor(drillsMap, exam.id, drill, questions);
  const mastered = state.masteredIds.filter((id) => questions.some((q) => q.id === id)).length;
  const learned = skills.filter((s) => basicsMap[basicsKey(exam.id, s.id)]?.done).length;
  const allLearned = learned === skills.length;
  const nextSkill = skills.find((s) => !basicsMap[basicsKey(exam.id, s.id)]?.done);
  const examHref = routes.drillQuestions(drill.key);
  // A Premium drill, Basics included, stays open only for anyone already in it.
  const premiumDrill = !!exam.premium?.lockedDrills.includes(drill.key);
  if (premiumDrill && !premiumReady) {
    return <div className="v2-focus items-center justify-center text-gray-600 dark:text-gray-300">{allUi.common.loading}</div>;
  }
  if (isDrillLocked(exam, drill.key, isPremium) && !hasDrillProgress(drillsMap, basicsMap, exam, drill)) {
    return <DrillLockScreen exam={exam} drill={drill} detail={ui.drillLockDetail(skills.length, questions.length)} />;
  }

  const examButton = (label: string) => (
    <Link href={examHref} className="v2-tap flex items-center justify-center rounded-xl bg-brand text-base font-bold text-white">{label}</Link>
  );

  return (
    <FocusMode className="v2-focus">
      <div className="v2-safe-top shrink-0 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 pb-2">
        <div className="flex items-center gap-2">
          <Link href={routes.dashboard} className="v2-tap -ml-1 flex w-10 items-center justify-center rounded-full text-gray-500 dark:text-gray-400" aria-label={ui.backToDashboardAria}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">{drill.name}</div>
            <div className="truncate text-xs text-gray-500 dark:text-gray-400">{exam.shortName} · {section.name}</div>
          </div>
        </div>
      </div>

      <FocusScroll>
        <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-5">
          <Stage title={ui.basicsStageTitle} count={`${learned}/${skills.length}`} sub={ui.basicsStageSub} />
          <div className="flex flex-col gap-2">
            {skills.map((s) => {
              const done = !!basicsMap[basicsKey(exam.id, s.id)]?.done;
              const isNext = s.id === nextSkill?.id;
              return (
                <Link
                  key={s.id}
                  href={routes.basics(drill.key, s.id)}
                  className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 ${done ? "border-transparent bg-green-50 dark:bg-green-950" : isNext ? "border-brand bg-white dark:bg-gray-900" : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[15px] font-bold text-gray-900 dark:text-gray-50">{s.name}</div>
                    <div className="text-[13px] text-gray-500 dark:text-gray-400">{s.sub}</div>
                  </div>
                  <div className={`shrink-0 text-xs font-bold ${done ? "text-green-700 dark:text-green-300" : "text-gray-500 dark:text-gray-400"}`}>{done ? ui.skillLearned : ui.quickQuestions(s.questions.length)}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </FocusScroll>

      <div className="v2-safe-bottom shrink-0 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-3 pt-3">
        <div className="mx-auto max-w-2xl">
          {nextSkill ? (
            <Link href={routes.basics(drill.key, nextSkill.id)} className="v2-tap flex items-center justify-center rounded-xl bg-brand text-base font-bold text-white">
              {learned ? ui.nextSkillButton(nextSkill.name) : ui.startBasicsButton(nextSkill.name)}
            </Link>
          ) : (
            examButton(mastered ? ui.continueExamLevel : ui.startExamLevel)
          )}
        </div>
      </div>
    </FocusMode>
  );
}

function Stage({ title, count, sub }: { title: string; count?: string; sub: string }) {
  return (
    <div className="min-w-0">
      <h2 className="flex items-center gap-1.5 text-[17px] font-bold text-gray-900 dark:text-gray-50">
        {title}
        {count && <span className="font-medium text-gray-500 dark:text-gray-400">· {count}</span>}
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">{sub}</p>
    </div>
  );
}
