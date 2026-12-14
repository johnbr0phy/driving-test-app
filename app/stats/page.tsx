"use client";

import { useUpgradeFlow } from "@/hooks/useUpgradeFlow";
import { useStatsView } from "@/lib/statsViews";
import { DailyRankPanel, useRankReturnHref } from "@/components/DailyRank";
import { DMV_ROUTES } from "@/lib/examRoutes";
import { usePurchaseReturn } from "@/hooks/usePurchaseReturn";
import { useEffect, useState, useMemo, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BarChart3, Users } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { trackDailyQuizAnswer } from "@/lib/analytics";
import { usePersonalStats, type QuestionWithPerformance } from "@/hooks/usePersonalStats";
import { PersonalStatsList } from "@/components/stats/PersonalStatsList";
import { signupForDestination } from "@/lib/authDestination";
import { AccountLoadRetry } from "@/components/AccountLoadRetry";
import { DmvStatePrompt } from "@/components/dashboard/DmvStatePicker";
import { useTranslation } from "@/contexts/LanguageContext";
import { useDmvTestLanguage } from "@/hooks/useTestLanguage";
import { PaywallModal } from "@/components/PaywallModal";
import { Question } from "@/types";
import { getQuestionsData } from "@/lib/testGenerator";
import { getExamForQuestionId } from "@/lib/exams";
import { CommunityWrongQuestions } from "@/components/CommunityWrongQuestions";
import { QuizRow } from "@/components/QuizRow";
import { inClassFor, useClassMemberships } from "@/hooks/useClassMemberships";
import { DMV_EXAM_ID } from "@/lib/classes";
import { usePremiumPrice } from "@/hooks/usePremiumPrice";

type SortField = "timesAnswered" | "correct" | "wrong" | "accuracy";
type SortDirection = "asc" | "desc";

function optionText(q: Question, letter: string): string {
  const map: Record<string, string> = {
    A: q.optionA,
    B: q.optionB,
    C: q.optionC,
    D: q.optionD,
  };
  return map[letter] ?? "";
}

function StatsContent() {
  const price = usePremiumPrice();
  const router = useRouter();
  const hydrated = useHydration();
  const { t } = useTranslation();
  const { lang: language } = useDmvTestLanguage();

  const selectedState = useStore((state) => state.selectedState);
  const returnHref = useRankReturnHref(DMV_ROUTES.dashboard);
  usePurchaseReturn();

  // Students in a teacher's DMV class see every stat without Premium.
  const paid = useStore(s => s.subscription?.isPremium === true);
  const inClass = inClassFor(useClassMemberships(), DMV_EXAM_ID);

  const searchParams = useSearchParams();
  const signupDestination = signupForDestination("/stats", searchParams.toString());
  const [activeTab, setActiveTab] = useState<"yours" | "community">(
    searchParams.get("tab") === "community" ? "community" : "yours"
  );

  // Get all questions for the current state
  const stateQuestions = useMemo(() => {
    if (!selectedState) return [];
    const allQuestions = getQuestionsData(language);
    return allQuestions.filter(
      (q) => q.state === "ALL" || q.state === selectedState
    );
  }, [selectedState, language]);

  const wantsCommunity = activeTab === "community";
  const { user, guest, loadFailed, showPersonal, isPremium, preview, rows: questionsWithPerformance } =
    usePersonalStats(stateQuestions, selectedState ?? undefined, inClass, wantsCommunity, signupDestination);

  // Signed-in learners with no answers still default to the community tab.
  const autoTabbed = useRef(false);
  useEffect(() => {
    if (!showPersonal || !user || !selectedState || autoTabbed.current) return;
    autoTabbed.current = true;
    if (!searchParams.get("tab") && !questionsWithPerformance.some(row => row.timesAnswered)) {
      setActiveTab("community");
    }
  }, [showPersonal, user, selectedState, searchParams, questionsWithPerformance]);

  const [sortField, setSortField] = useState<SortField>("wrong");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const upgrade = useUpgradeFlow("stats_page", wantsCommunity ? `${DMV_ROUTES.stats}?tab=community` : DMV_ROUTES.stats);
  const openStatsPaywall = (item: string, label: string) => upgrade.openPaywall("stats_page", item, label);

  // Sort questions
  const sortedQuestions = useMemo(() => {
    const sorted = [...questionsWithPerformance].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "timesAnswered":
          comparison = a.timesAnswered - b.timesAnswered;
          break;
        case "correct":
          comparison = a.correct - b.correct;
          break;
        case "wrong":
          comparison = a.wrong - b.wrong;
          break;
        case "accuracy":
          comparison = a.accuracy - b.accuracy;
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });
    return sorted;
  }, [questionsWithPerformance, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const chipFor = (item: QuestionWithPerformance, field: SortField = sortField) => {
    if (field === "wrong") {
      return {
        value: `${item.wrong}`,
        label: t("stats.wrongLabel"),
        color: item.wrong > 0 ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400",
      };
    }
    if (field === "correct") {
      return {
        value: `${item.correct}`,
        label: t("stats.correctLabel"),
        color: item.correct > 0 ? "text-green-600 dark:text-green-400" : "text-gray-500 dark:text-gray-400",
      };
    }
    if (field === "timesAnswered") {
      return {
        value: `${item.timesAnswered}`,
        label: t("stats.answered"),
        color: item.timesAnswered > 0 ? "text-gray-700 dark:text-gray-200" : "text-gray-500 dark:text-gray-400",
      };
    }
    if (item.timesAnswered === 0) {
      return { value: "–", label: t("stats.accuracy"), color: "text-gray-500 dark:text-gray-400" };
    }
    return {
      value: `${item.accuracy}%`,
      label: t("stats.accuracy"),
      color:
        item.accuracy === 100
          ? "text-green-600 dark:text-green-400"
          : item.accuracy >= 50
            ? "text-yellow-600 dark:text-yellow-400"
            : "text-red-500 dark:text-red-400",
    };
  };

  const statsRow = (item: QuestionWithPerformance) => {
    const chip = chipFor(item);
    return (
      <QuizRow
        key={item.question.questionId}
        chipValue={chip.value}
        chipLabel={chip.label}
        chipColorClass={chip.color}
        question={item.question.question}
        subtitle={getExamForQuestionId(item.question.questionId)?.categoryLabels[item.question.category] ?? t(`categories.${item.question.category}`)}
        options={[
          item.question.optionA,
          item.question.optionB,
          item.question.optionC,
          item.question.optionD,
        ].filter(Boolean)}
        correctAnswer={optionText(item.question, item.question.correctAnswer)}
        onAnswer={(correct) => trackDailyQuizAnswer(correct, "stats_yours")}
        renderFooter={() => (
          <div className="flex items-center gap-4 pt-1 px-1 text-xs text-gray-500 dark:text-gray-400">
            <span>
              {t("stats.answered")}:{" "}
              <span className="font-semibold text-gray-700 dark:text-gray-200">{item.timesAnswered}</span>
            </span>
            <span>
              {t("stats.correctLabel")}:{" "}
              <span className="font-semibold text-green-600 dark:text-green-400">{item.correct}</span>
            </span>
            <span>
              {t("stats.wrongLabel")}:{" "}
              <span className="font-semibold text-red-600 dark:text-red-400">{item.wrong}</span>
            </span>
          </div>
        )}
      />
    );
  };

  // Stats page traffic (lib/statsViews.ts): one view once the page really shows.
  useStatsView("dmv", hydrated && showPersonal && !!selectedState);
  if (loadFailed && user) return <AccountLoadRetry uid={user.uid} />;
  if (!hydrated || !showPersonal) {
    return null;
  }

  // Keep the requested stats URL (including its email tracking query) while
  // collecting the prerequisite. A state choice reveals these stats in place.
  if (!selectedState) return <div className="container mx-auto max-w-3xl px-4 py-6">
    <h1 className="mb-4 text-xl font-semibold">{t("settings.chooseState")}</h1>
    <DmvStatePrompt />
  </div>;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-brand-light to-transparent pointer-events-none" />
        <div className="relative container mx-auto px-4 py-6 max-w-3xl">
        {/* Paywall Modal */}
        <PaywallModal
          examId="dmv"
          open={!isPremium && upgrade.paywallOpen}
          onOpenChange={(open) => open ? openStatsPaywall("full_stats", "Full Stats") : upgrade.onOpenChange(false)}
          feature="full_stats"
          onUpgrade={upgrade.handleUpgrade}
          prepareApplePay={upgrade.prepareApplePay}
          isGuest={guest}
          onSignUp={() => router.push(signupDestination)}
        />

        {/* Today's rank, explained (lib/dailyRank.ts). */}
        <DailyRankPanel />

        {/* Tab Navigation */}
        <div className="flex gap-1.5 mb-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-1.5 shadow-sm">
          <button
            onClick={() => setActiveTab("yours")}
            aria-pressed={activeTab === "yours"}
            className={`flex-1 flex items-center justify-center gap-2 text-sm font-semibold py-2.5 px-4 rounded-lg transition-all ${
              activeTab === "yours"
                ? "bg-brand text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            {t("stats.yourStats")}
          </button>
          <button
            onClick={() => setActiveTab("community")}
            aria-pressed={activeTab === "community"}
            className={`flex-1 flex items-center justify-center gap-2 text-sm font-semibold py-2.5 px-4 rounded-lg transition-all ${
              activeTab === "community"
                ? "bg-brand text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <Users className="h-4 w-4" />
            {t("stats.commonMistakes")}
          </button>
        </div>

        {/* Community Tab */}
        {activeTab === "community" && (
          <CommunityWrongQuestions
            key={`${selectedState}:${language}:${user?.uid}:${paid}:${inClass}`}
            prep={{
              source: { kind: "dmv", state: selectedState },
              lang: language,
              // Class access covers Stats but does not unlock DMV training sets.
              unlocked: !guest && paid,
              onUnlock: inClass ? undefined : openStatsPaywall,
            }}
            isPremium={isPremium}
            onUpgradeClick={() => openStatsPaywall("community_wrong_questions", "Community Wrong Questions")}
          />
        )}

        {/* Your Stats Tab */}
        {activeTab === "yours" && (
          <div>
            {!preview && (
              <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 -mx-4 px-4">
                {[
                  { field: "wrong" as SortField, label: t("stats.wrongLabel") },
                  { field: "correct" as SortField, label: t("stats.correctLabel") },
                  { field: "timesAnswered" as SortField, label: t("stats.answered") },
                  { field: "accuracy" as SortField, label: t("stats.accuracy") },
                ].map(({ field, label }) => (
                  <button
                    key={field}
                    onClick={() => handleSort(field)}
                    className={`whitespace-nowrap text-sm px-3 py-1.5 rounded-full border transition-colors ${
                      sortField === field
                        ? "bg-brand-light border-brand-border text-brand-dark font-medium"
                        : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300"
                    }`}
                  >
                    {label}
                    {sortField === field && (
                      <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>
                    )}
                  </button>
                ))}
                <span className="ml-auto text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {sortedQuestions.length} {t("stats.questions")}
                </span>
              </div>
            )}
            {!preview && sortedQuestions.length === 0 ? (
              <div className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 text-center text-gray-500 dark:text-gray-400">
                {t("stats.noQuestionsAvailable")}
              </div>
            ) : (
              <PersonalStatsList
                rows={sortedQuestions}
                renderRow={statsRow}
                chipFor={chipFor}
                isPremium={isPremium}
                preview={preview}
                price={price}
                practiceHref={returnHref}
                signupHref={signupDestination}
                onUnlock={() => openStatsPaywall("stats_question_list", "Stats Question List")}
              />
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default function StatsPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-gray-50 dark:bg-gray-950" />}>
      <StatsContent />
    </Suspense>
  );
}
