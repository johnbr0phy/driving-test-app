"use client";

import type { Question } from "@/types";
import { QuizRow } from "@/components/QuizRow";
import { CommonMistakesList } from "@/components/stats/CommonMistakesList";
import { useCommunityStats, type CommunityStatsData } from "@/hooks/useCommunityStats";
import { trackDailyQuizAnswer } from "@/lib/analytics";

interface Props {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export function CommunityWrongQuestions({ bank, ...props }: Props & { bank: Question[] }) {
  const { data, loading } = useCommunityStats();
  const byId = new Map(bank.map(q => [q.questionId, q]));
  const questions = data?.questions.flatMap(rate => {
    const q = byId.get(rate.questionId);
    if (!q) return [];
    const options = [q.optionA, q.optionB, q.optionC, q.optionD];
    return [{
      ...rate,
      question: q.question,
      options,
      correctAnswer: options["ABCD".indexOf(q.correctAnswer)],
      explanation: q.explanation ?? "",
    }];
  });
  return <CommunityWrongQuestionsList {...props} data={data && questions ? { ...data, questions } : null} loading={loading} />;
}

/** DMV and registry exams use QuizRow for their single-choice questions. */
export function CommunityWrongQuestionsList({
  isPremium,
  onUpgradeClick,
  data,
  loading,
  analyticsKey = "stats_community",
}: Props & { data: CommunityStatsData | null; loading: boolean; analyticsKey?: string }) {
  return (
    <CommonMistakesList
      items={data?.questions ?? []}
      loading={loading}
      totalUsers={data?.totalUsers ?? 0}
      isPremium={isPremium}
      onUnlock={onUpgradeClick}
      previewText={q => q.question}
      renderRow={(q, chip, footer) => (
        <QuizRow
          chipValue={chip.value}
          chipLabel={chip.label}
          chipColorClass={chip.color}
          question={q.question}
          options={q.options ?? []}
          correctAnswer={q.correctAnswer}
          onAnswer={correct => trackDailyQuizAnswer(correct, analyticsKey)}
          renderFooter={({ answered }) => (
            <div className="pt-1 px-1">
              {footer}
              {answered && q.explanation && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed animate-in fade-in duration-300">
                  {q.explanation}
                </p>
              )}
            </div>
          )}
        />
      )}
    />
  );
}
