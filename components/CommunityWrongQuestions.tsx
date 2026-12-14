"use client";

import { GatedStatsList } from "@/components/stats/StatsParts";
import { LastMinutePrep, type PrepControls, type PrepProps } from "@/components/prep/LastMinutePrep";
import { QuizRow } from "@/components/QuizRow";
import { useTranslation } from "@/contexts/LanguageContext";
import { useCommunityStats, type CommunityStatsData } from "@/hooks/useCommunityStats";
import { trackDailyQuizAnswer } from "@/lib/analytics";
import { showsTestTakerCount } from "@/lib/communityStats";

interface Props {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export function CommunityWrongQuestions({ prep, ...props }: Props & { prep: PrepProps }) {
  const { data, loading } = useCommunityStats(prep.lang);
  return (
    <LastMinutePrep {...prep} ready={!loading} mistakes={data?.questions ?? []}>
      {review => <CommunityWrongQuestionsList {...props} data={data} loading={loading} review={review} />}
    </LastMinutePrep>
  );
}

/** The list itself, for any test's most-missed questions (registry exams pass
 *  theirs from useExamCommunityStats). `analyticsKey` names the quiz answers. */
export function CommunityWrongQuestionsList({
  isPremium,
  onUpgradeClick,
  data,
  loading,
  review,
  analyticsKey = "stats_community",
}: Props & { data: CommunityStatsData | null; loading: boolean; review?: PrepControls; analyticsKey?: string }) {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (!data || data.questions.length === 0) {
    return review?.action ?? (
      <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-8">
        {t("stats.notEnoughData")}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {(review || showsTestTakerCount(data.totalUsers)) && (
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          {showsTestTakerCount(data.totalUsers) && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t("stats.basedOnAnswers")}{" "}
              <span className="font-medium text-gray-700 dark:text-gray-200">
                {data.totalUsers.toLocaleString()} {t("stats.realTestTakers")}
              </span>
            </p>
          )}
          {review?.action}
        </div>
      )}

      <GatedStatsList
        items={data.questions}
        isPremium={isPremium}
        keyOf={q => q.questionId}
        renderRow={q => (
          <QuizRow
            chipValue={`${q.errorRate}%`}
            chipLabel={t("dashboard.dailyMissedGetWrong")}
            question={q.question}
            options={q.options ?? []}
            correctAnswer={q.correctAnswer}
            onAnswer={(correct) => {
              review?.recordAnswer(q.questionId, correct);
              trackDailyQuizAnswer(correct, analyticsKey);
            }}
            renderFooter={({ answered }) => (
              <div className="pt-1 px-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {q.wrong} {t("stats.outOf")} {q.total} {t("stats.peopleGotWrong")}
                </p>
                {answered && q.explanation && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed animate-in fade-in duration-300">
                    {q.explanation}
                  </p>
                )}
              </div>
            )}
          />
        )}
        previewOf={q => ({
          chip: { value: `${q.errorRate}%`, label: t("dashboard.dailyMissedGetWrong"), color: "text-red-500 dark:text-red-400" },
          text: q.question,
        })}
        lockTitle={count => `${count} ${t("stats.questionsLocked")}`}
        lockSubtitle={t("stats.upgradeToSeeFullList")}
        lockCta={t("common.unlockWithPremium")}
        onUnlock={onUpgradeClick}
      />
    </div>
  );
}
