import type { PremiumOfferContext } from "@/components/ContextualPremiumOffer";
import type { QuestionPerformance } from "@/types";

/** Aggregate the learner's recorded answers in memory. These samples are only for display. */
export function personalTopicSample<Q>(
  rows: readonly { question: Q; timesAnswered: number; correct: number }[],
  topicFor: (question: Q) => string,
) {
  const topics = new Map<string, { label: string; correct: number; total: number }>();
  for (const { question, timesAnswered, correct } of rows) {
    if (timesAnswered <= 0) continue;
    const label = topicFor(question);
    const topic = topics.get(label) ?? { label, correct: 0, total: 0 };
    topic.correct += correct;
    topic.total += timesAnswered;
    topics.set(label, topic);
  }
  // Focus the sample on the topic with the most missed answers. Prefer the
  // more frequently practised topic when two have the same number of misses.
  return [...topics.values()].sort((a, b) =>
    (b.total - b.correct) - (a.total - a.correct) || b.total - a.total
  )[0];
}

export function communityQuestionSample(row?: { question: string; total: number; wrong: number }) {
  if (!row || row.total <= 0 || row.wrong < 0 || row.wrong > row.total) return undefined;
  return { label: row.question, total: row.total, correct: row.total - row.wrong, community: true };
}

export function dmvHeaderStatsContext(performance: readonly QuestionPerformance[]): PremiumOfferContext {
  let correct = 0;
  let total = 0;
  for (const question of performance) {
    correct += question.timesCorrect;
    total += question.timesAnswered;
  }
  return {
    examId: "dmv",
    kind: "stats",
    title: "Your DMV practice stats",
    stat: total > 0 ? { label: "DMV practice answers", correct, total } : undefined,
  };
}
