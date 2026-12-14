"use client";

import { useParams } from "next/navigation";
import { useTestResults } from "@/hooks/useTestResults";
import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { ResultsHeroDebrief } from "@/components/results/ResultsHeroDebrief";
import { ResultsDebriefBody } from "@/components/results/ResultsDebriefBody";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";

// Test results — "The Debrief". No PASSED/FAILED stamp anywhere: a coach
// line + readiness meter replaces the verdict, first-attempt fails get a
// "baseline" frame instead, the review is a re-answerable miss drill, and
// the premium ask lives inside the user's plan (or after drill engagement)
// — never beside a bad score.
export default function ResultsPage() {
  const params = useParams();
  const testId = parseInt(params.id as string);
  const upgrade = useUpgradeFlow("results_page");
  const results = useTestResults(testId, upgrade.openPaywall);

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

  const { stateName, language, attemptNumber, t } = results;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <p className="px-4 pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            {stateName} · {t(`practiceTests.${testId}`)} ·{" "}
            {attemptNumber === 1 ? t("results.firstAttempt") : `${t("results.attempt")} ${attemptNumber}`}
          </p>
      <ResultsHeroDebrief
        results={results}
        onDrill={scrollToDrill}
      />
      <ResultsDebriefBody results={results} upgrade={upgrade} />
    </div>
  );
}
