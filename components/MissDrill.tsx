"use client";

// The miss drill: every question the user is still getting wrong across all
// practice-test attempts, as re-answerable QuizRows. Reached from the
// dashboard's per-test drop-down; `?test=N` scopes to one test. For the DMV
// exam, drilling tests 1 and 2 is free and uncapped and only misses from the
// premium-only tests (3 and 4) sit behind Premium; other exams decide via
// their ExamRoutes. Shared by /drill (DMV) and /htl/drill.

import { UkFirstAidNotice } from "@/components/exam/UkFirstAidNotice";
import type { TestLanguage } from "@/i18n";
import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaywallModal } from "@/components/PaywallModal";
import { QuizRow } from "@/components/QuizRow";
import { QuestionImage } from "@/components/QuestionImage";
import { getSignIdForQuestion } from "@/lib/signImages";
import { computeMissSummary } from "@/lib/missedQuestions";
import { ExamRoutes, testIdFromParam } from "@/lib/examRoutes";
import { checkoutLocation } from "@/lib/checkoutSteps";
import { examFamilyId, getExamById } from "@/lib/exams";
import { getTigerAsset } from "@/lib/tigerAssets";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { useCommunityStats } from "@/hooks/useCommunityStats";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { useWalletPreload } from "@/hooks/useWalletPreload";
import { useTranslation } from "@/contexts/LanguageContext";
import { Question } from "@/types";

function optionText(q: Question, letter: string): string {
  const map: Record<string, string> = { A: q.optionA, B: q.optionB, C: q.optionC, D: q.optionD };
  return map[letter] ?? "";
}

export function MissDrill({ routes, translateQuestions, testLanguage }: {
  testLanguage?: TestLanguage;
  routes: ExamRoutes;
  translateQuestions?: (questions: Question[]) => Question[];
}) {
  const unlockRef = useWalletPreload(routes.id);
  const router = useRouter();
  const searchParams = useSearchParams();
  const hydrated = useHydration();
  const { t, language } = useTranslation();
  const completedTests = useStore((state) => state.completedTests);
  const selectedState = useStore((state) => state.selectedState);
  const hasPremiumAccess = useStore((state) => state.hasPremiumAccess);
  const isGuest = useStore((state) => state.isGuest);
  // The DMV keeps its bare "drill" location; a v1 exam sends its own, and
  // checkout returns to that exam's dashboard.
  const drillExam = routes.id === "dmv" ? undefined : getExamById(routes.id);
  const upgrade = useUpgradeFlow(checkoutLocation(drillExam ? examFamilyId(drillExam) : routes.id, "drill"), routes.dashboard, drillExam?.id);
  const { data: communityData } = useCommunityStats();

  const testFilter = testIdFromParam(routes, searchParams.get("test"));
  const stateTestLabel = testFilter ? routes.stateTestLabel?.(testFilter) : undefined;
  const backHref = routes.dashboard;

  const [fixedCount, setFixedCount] = useState(0);

  const summary = useMemo(
    () =>
      computeMissSummary(
        hydrated ? completedTests : [],
        routes.stateFilter(selectedState),
        routes.testIds
      ),
    [hydrated, completedTests, selectedState, routes]
  );
  const communityMap = useMemo(
    () => new Map((communityData?.questions ?? []).map((q) => [q.questionId, q])),
    [communityData]
  );

  const isPremium = hydrated ? hasPremiumAccess() : true;

  // One test's drill lists that test's own misses (a mock shares questions with
  // the practice tests), the same list its dashboard card counts.
  const scoped = useMemo(
    () => (testFilter ? summary.stillMissedByTest.get(testFilter) ?? [] : summary.stillMissed),
    [summary, testFilter]
  );

  // Free misses (tests 1-2) float to the front so the locked ones stay a
  // contiguous tail — the upsell banner renders once, at the boundary.
  const misses = useMemo(() => {
    if (isPremium) return scoped;
    return [
      ...scoped.filter((e) => routes.isDrillFree(e.testNumber)),
      ...scoped.filter((e) => !routes.isDrillFree(e.testNumber)),
    ];
  }, [scoped, isPremium, routes]);

  const displayed = useMemo(
    () => translateQuestions?.(misses.map(entry => entry.question)),
    [misses, translateQuestions]
  );

  const unlockedCount = isPremium
    ? misses.length
    : misses.filter((e) => routes.isDrillFree(e.testNumber)).length;
  const lockedCount = misses.length - unlockedCount;
  const allFixed = misses.length > 0 && fixedCount >= unlockedCount;

  if (!hydrated) return <div className="flex-1 bg-gray-50 dark:bg-gray-950" />;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="relative">
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-brand-light to-transparent pointer-events-none" />
      <div className="relative container mx-auto px-4 sm:px-6 py-6 pb-10 max-w-lg md:max-w-2xl lg:max-w-4xl">
        <PaywallModal
          examId={routes.id}
          open={upgrade.paywallOpen}
          onOpenChange={upgrade.onOpenChange}
          feature={upgrade.paywallFeature}
          onUpgrade={upgrade.handleUpgrade}
          prepareApplePay={upgrade.prepareApplePay}
          isGuest={isGuest}
          onSignUp={() => router.push(routes.signup)}
        />

        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> {t("common.back")}
        </Link>

        {/* Hero */}
        <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 mb-6">
          <div className="flex items-center gap-4">
            <Image
              src={getTigerAsset(routes.id, 6)}
              alt={language === "ja" ? "トラのマスコット" : "Tiger mascot"}
              width={48}
              height={48}
              className="w-12 h-12 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">
                {stateTestLabel ? `Missed questions: ${stateTestLabel}` : testFilter
                  ? t("drill.titleTest").replace("{{n}}", String(routes.displayTestNumber(testFilter)))
                  : t("drill.title")}
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {misses.length === 0
                  ? t("drill.subEmpty")
                  : misses.length === 1
                    ? t("drill.subOne")
                    : t("drill.sub")
                        .replace("{{n}}", String(misses.length))
                        .replace("{{m}}", String(summary.attemptCount))}
              </p>
            </div>
            {misses.length > 0 && (
              <span
                className={`text-xs font-semibold tabular-nums rounded-full px-2.5 py-1 flex-shrink-0 ${
                  allFixed
                    ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
                    : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400"
                }`}
              >
                {t("drill.fixedChip")
                  .replace("{{fixed}}", String(fixedCount))
                  .replace("{{total}}", String(unlockedCount))}
              </span>
            )}
          </div>
        </div>

        {/* Empty states */}
        {misses.length === 0 && (
          <div className="rounded-xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-4 py-6 text-center">
            <p className="text-base font-bold text-green-800 dark:text-green-300 mb-1">
              {summary.attemptCount === 0
                ? t("drill.emptyNoAttemptsTitle")
                : summary.everMissedCount > 0
                  ? t("drill.emptyAllFixedTitle").replace(
                      "{{n}}",
                      String(summary.everMissedCount)
                    )
                  : t("drill.emptyCleanTitle")}
            </p>
            <p className="text-sm text-green-700 dark:text-green-300 mb-4">
              {summary.attemptCount === 0
                ? t("drill.emptyNoAttemptsBody")
                : t("drill.emptyFixedBody")}
            </p>
            <Button
              className="bg-brand text-white hover:bg-brand-hover font-bold"
              onClick={() => router.push(backHref)}
            >
              {t("common.back")}
            </Button>
          </div>
        )}

        {/* Drill rows */}
        <div className="space-y-2">
          {misses.map((entry, idx) => {
            const q = displayed?.[idx] ?? entry.question;
            const locked = idx >= unlockedCount;
            const communityQ = communityMap.get(q.questionId);
            const signId = getSignIdForQuestion(q.questionId);
            const missedLabel =
              entry.timesMissed >= entry.timesSeen
                ? t("drill.missedEvery").replace("{{n}}", String(entry.timesMissed))
                : t("drill.missedOf")
                    .replace("{{a}}", String(entry.timesMissed))
                    .replace("{{b}}", String(entry.timesSeen));
            const subtitleBits = [
              testFilter ? null : routes.stateTestLabel?.(entry.testNumber) ?? `${t("testCard.test")} ${routes.displayTestNumber(entry.testNumber)}`,
              communityQ
                ? t("results.communityAlsoMissed").replace(
                    "{{pct}}",
                    String(communityQ.errorRate)
                  )
                : null,
            ].filter(Boolean);

            if (locked) {
              return (
                <Fragment key={q.questionId}>
                  {idx === unlockedCount && (
                    <button
                      ref={unlockRef}
                      onClick={() =>
                        upgrade.openPaywall("full_stats", "drill_locked", "Drill Locked Misses")
                      }
                      className="w-full flex items-center gap-3 rounded-xl border border-brand-border-light bg-brand-light px-4 py-2.5 text-left hover:shadow-md transition-shadow"
                    >
                      <Lock className="h-4 w-4 text-brand-dark shrink-0" />
                      <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-100">
                        {lockedCount === 1
                          ? t("drill.lockedUpsellOne")
                          : t("drill.lockedUpsell").replace("{{n}}", String(lockedCount))}
                      </span>
                      <span className="text-sm font-semibold text-brand-dark whitespace-nowrap">
                        {t("drill.unlock")}
                      </span>
                    </button>
                  )}
                  <button
                    onClick={() =>
                      upgrade.openPaywall("full_stats", "drill_locked_row", "Drill Locked Row")
                    }
                    className="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-4 py-3 text-left hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="shrink-0 text-center min-w-[3rem]">
                        <div className="text-lg font-bold text-red-500 dark:text-red-400">✗</div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                          {t("drill.missedTimes").replace("{{n}}", String(entry.timesMissed))}
                        </div>
                      </div>
                      <p
                        className="flex-1 text-sm text-gray-700 dark:text-gray-200 blur-[4px] select-none"
                        aria-hidden="true"
                      >
                        {q.question}
                      </p>
                      <Lock className="h-4 w-4 text-gray-300 shrink-0" />
                    </div>
                  </button>
                </Fragment>
              );
            }

            return (
              <QuizRow
                key={q.questionId}
                chipValue="✗"
                chipLabel={t("drill.missedTimes").replace("{{n}}", String(entry.timesMissed))}
                chipColorClass="text-red-500 dark:text-red-400"
                subtitle={subtitleBits.length > 0 ? subtitleBits.join(" · ") : undefined}
                question={q.question}
                options={[q.optionA, q.optionB, q.optionC, q.optionD].filter(Boolean)}
                correctAnswer={optionText(q, q.correctAnswer)}
                media={signId ? <QuestionImage testLanguage={testLanguage} questionId={q.questionId} /> : undefined}
                onAnswer={(correct) => {
                  if (correct) setFixedCount((n) => n + 1);
                }}
                renderFooter={({ answered }) => (
                  <div className="pt-1 px-1 space-y-1.5">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {entry.lastAnswer
                        ? t("drill.lastPicked")
                            .replace("{{context}}", missedLabel)
                            .replace("{{letter}}", entry.lastAnswer)
                        : t("drill.lastSkipped").replace("{{context}}", missedLabel)}
                    </p>
                    {answered && q.explanation && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed animate-in fade-in duration-300">
                        {q.explanation}
                        <UkFirstAidNotice question={q} />
                      </p>
                    )}
                  </div>
                )}
              />
            );
          })}
        </div>

        {allFixed && (
          <div className="mt-3 rounded-xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-4 py-3 text-sm font-semibold text-green-800 dark:text-green-300 text-center">
            {lockedCount > 0
              ? t("drill.allFixedFree")
                  .replace("{{n}}", String(unlockedCount))
                  .replace("{{m}}", String(lockedCount))
              : t("drill.allFixedAll").replace("{{n}}", String(unlockedCount))}
          </div>
        )}

        {testFilter && misses.length > 0 && (
          <button
            onClick={() => router.push(routes.test(testFilter))}
            className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-lg bg-brand text-white font-bold text-sm px-4 py-3 hover:bg-brand-hover transition-colors"
          >
            {t("drill.readyRetake")}
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
      </div>
    </div>
  );
}
