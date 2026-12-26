"use client";

// Results use the same personal access check as the dashboard and test page.

import { useExamTestParam } from "@/hooks/useExamTestParam";
import { useTestResults } from "@/hooks/useTestResults";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { ResultsHeroDebrief } from "@/components/results/ResultsHeroDebrief";
import { ResultsDebriefBody } from "@/components/results/ResultsDebriefBody";
import { ExamConfig, examFamilyId, isMockTest } from "@/lib/exams";
import { checkoutLocation } from "@/lib/checkoutSteps";
import { useLocalizedExam } from "@/hooks/useLocalizedExam";
import { useReviewTranslation } from "@/components/exam/useReviewTranslation";
import { useExamLocks } from "@/hooks/useExamLocks";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";

export function ExamResultsPage({ exam }: { exam: ExamConfig }) {
  const { exam: localized, routes, ui, lang } = useLocalizedExam(exam);
  const translate = useReviewTranslation(exam, lang);
  const testId = useExamTestParam(routes, "results");
  const locks = useExamLocks(exam);
  // This exam's own paywall location and dashboard, never the DMV's defaults.
  const upgrade = useUpgradeFlow(checkoutLocation(examFamilyId(exam), "results"), routes.dashboard, exam.id);
  const results = useTestResults(testId, upgrade.openPaywall, { routes, locks, exam: localized, ui });

  if (!results.ready) {
    if (results.retryUid) return <AccountLoadRetry uid={results.retryUid} />;
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-xl font-semibold mb-2">{results.t("results.loadingResults")}</div>
      </div>
    );
  }

  const scrollToDrill = () =>
    document.getElementById("miss-drill")?.scrollIntoView({ behavior: "smooth" });

  const { stateName, attemptNumber, displayTestNumber, t } = results;
  const review = translate ? { ...results, questions: translate(results.questions) } : results;

  const n = displayTestNumber(testId);
  const testLabel = routes.stateTestLabel?.(testId) ??
    (isMockTest(localized, n) ? ui.mockN(n - localized.testCount) : ui.testN(n)).replace(/^(🎯|⏱️) /u, "");

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <p className="px-4 pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        {stateName} · {testLabel} ·{" "}
        {attemptNumber === 1 ? t("results.firstAttempt") : `${t("results.attempt")} ${attemptNumber}`}
      </p>
      <ResultsHeroDebrief results={results} onDrill={scrollToDrill} categoryLabels={localized.categoryLabels} />
      <ResultsDebriefBody testLanguage={lang} results={review} upgrade={upgrade} />
    </div>
  );
}
