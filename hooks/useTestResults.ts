"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { useAccountNavigation } from "@/hooks/useAccountNavigation";
import type { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import type { useExamLocks } from "@/hooks/useExamLocks";
import { useTranslation } from "@/contexts/LanguageContext";
import { states } from "@/data/states";
import { useCommunityStats } from "@/hooks/useCommunityStats";
import { minimumPassingScore, practicePassResult } from "@/lib/examScoring";
import { DMV_ROUTES, ExamRoutes } from "@/lib/examRoutes";
import { EXAM_PAYWALL_PREFIX } from "@/lib/examLocks";
import { examFamilyId, isMockTest, type ExamConfig } from "@/lib/exams";
import type { ExamUiFull } from "@/lib/examUi";
import { examPremiumBullets } from "@/lib/examPaywallCopy";

interface RegistryResults {
  routes: ExamRoutes;
  exam: ExamConfig;
  ui: ExamUiFull;
  locks: ReturnType<typeof useExamLocks>;
}

// Shared data/derived-state for the test results page: the session, score,
// attempt history, weak categories, and premium/guest flags the results UI
// is built from.
export function useTestResults(testId: number, openPaywall: ReturnType<typeof useUpgradeFlow>["openPaywall"], registry?: RegistryResults) {
  const router = useRouter();
  const routes = registry?.routes ?? DMV_ROUTES;
  const { user, ready, loadFailed } = useAccountNavigation();
  const hydrated = ready && (!registry || registry.locks.settled);
  const { t, language } = useTranslation();

  const getTestSession = useStore((state) => state.getTestSession);
  const getTestAttemptStats = useStore((state) => state.getTestAttemptStats);
  const isGuest = useStore((state) => state.isGuest || !state.userId);
  const isTestUnlocked = useStore((state) => state.isTestUnlocked);
  const isPremium = useStore((state) => state.hasPremiumAccess());

  const testSession = hydrated ? getTestSession(testId) : null;
  const attemptStats = hydrated ? getTestAttemptStats(testId) : null;

  const { data: communityData } = useCommunityStats();
  const communityMap = useMemo(
    () => new Map((communityData?.questions ?? []).map((q) => [q.questionId, q])),
    [communityData]
  );

  useEffect(() => {
    if (!hydrated) return;
    if (!testSession) router.push(routes.test(testId));
  }, [hydrated, testSession, testId, router, routes]);

  const weakCategories = useMemo(() => {
    if (!testSession) return [];
    const categoryStats: { [cat: string]: { correct: number; wrong: number } } = {};
    testSession.answers.forEach((answer, index) => {
      const q = testSession.questions[index];
      if (!q) return;
      const cat = q.category;
      if (!categoryStats[cat]) categoryStats[cat] = { correct: 0, wrong: 0 };
      if (answer.isCorrect) categoryStats[cat].correct++;
      else categoryStats[cat].wrong++;
    });
    return Object.entries(categoryStats)
      .filter(([, stats]) => stats.wrong > 0)
      .map(([category, stats]) => ({
        category,
        wrong: stats.wrong,
        total: stats.correct + stats.wrong,
        accuracy: Math.round((stats.correct / (stats.correct + stats.wrong)) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [testSession]);

  if (!hydrated || !testSession) {
    return { ready: false as const, hydrated, t, language, retryUid: loadFailed ? user?.uid : undefined };
  }

  const questions = testSession.questions;
  const score = testSession.score || 0;
  const answers: { [key: number]: string } = {};
  testSession.answers.forEach((answer, index) => {
    answers[index] = answer.userAnswer;
  });

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  // The exam's own pass mark, the same rule its dashboard uses to turn a
  // test green (DMV 40 of 50, a registry exam's passPct).
  const passPct = routes.chartPassPct;
  const passScore = minimumPassingScore(totalQuestions, passPct);
  const passed = practicePassResult(score, totalQuestions, passPct);
  const stateName =
    routes.examLabel ?? (states.find((s) => s.code === testSession.state)?.name || testSession.state);

  const firstScore = attemptStats?.firstScore ?? score;
  const bestScore = attemptStats?.bestScore ?? score;
  const firstPercentage = Math.round((firstScore / totalQuestions) * 100);
  const bestPercentage = Math.round((bestScore / totalQuestions) * 100);
  const improvement = percentage - firstPercentage;
  const isNewBest = score === bestScore && !!attemptStats && attemptStats.attemptCount > 1;
  const attemptNumber = attemptStats?.attemptCount ?? 1;

  const testIndex = routes.dashboardTestIds.indexOf(testId);
  const hasNextTest = testIndex !== -1 && testIndex < routes.dashboardTestIds.length - 1;
  const nextTestId = hasNextTest ? routes.dashboardTestIds[testIndex + 1] : testId + 1;
  const nextTestIsLocked = hasNextTest && (registry ? registry.locks.testLocked(nextTestId) : !isTestUnlocked(nextTestId));
  // All three buttons open the same item. The URL number need not be the
  // visible number (state papers, full-length forms and timed mocks).
  const nextTestOffer = (() => {
    if (!nextTestIsLocked) return null;
    const n = routes.displayTestNumber(nextTestId);
    const unlock = t("common.unlockWithPremium");
    if (!registry) {
      return {
        label: `${unlock} · ${t(`practiceTests.${n}`)}`,
        open: () => openPaywall("practice_test_4", `test_${n}`, `Practice Test ${n}`),
      };
    }
    const { exam, ui } = registry;
    const family = examFamilyId(exam);
    const name = routes.stateTestLabel?.(nextTestId) ??
      (isMockTest(exam, n) ? ui.mockN(n - exam.testCount) : ui.testN(n)).replace(/^(🎯|⏱️) /u, "");
    return {
      label: `${unlock} · ${name}`,
      open: () => openPaywall(`${family}_premium`, `${EXAM_PAYWALL_PREFIX}${family}_test_${n}`, `${exam.shortName} ${name}`),
      benefits: examPremiumBullets(exam, language),
    };
  })();

  // How many of the tests have at least one attempt — a simple "journey"
  // progress signal for the milestone hero.
  const testsCompletedCount = routes.testIds.filter(
    (id) => (id === testId ? true : !!getTestAttemptStats(id))
  ).length;

  const planTrainingSet = routes.planTrainingSet(testId, weakCategories);

  return {
    ready: true as const,
    hydrated,
    t,
    language,
    testSession,
    questions,
    answers,
    score,
    totalQuestions,
    percentage,
    passed,
    passPct,
    passScore,
    stateName,
    attemptStats,
    firstScore,
    bestScore,
    firstPercentage,
    bestPercentage,
    improvement,
    isNewBest,
    attemptNumber,
    weakCategories,
    communityMap,
    isGuest,
    isPremium,
    nextTestId,
    hasNextTest,
    nextTestOffer,
    testsCompletedCount,
    testId,
    routes,
    displayTestNumber: routes.displayTestNumber,
    planTrainingSet,
  };
}

export type TestResults = ReturnType<typeof useTestResults>;
export type ReadyTestResults = Extract<TestResults, { ready: true }>;
