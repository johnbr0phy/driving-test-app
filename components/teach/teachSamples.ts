import { pickSampleQuestions, spreadSampleKeys } from "@/components/exam/ExamSampleQuestions";
import { hasPositionDependentAnswers } from "@/lib/shuffleOptions";
import { getSignIdForQuestion } from "@/lib/signImages";
import { TOPIC_PAGE_SIZE, hasTopicPages } from "@/lib/topicPages";
import type { Question } from "@/types";

/**
 * Sample questions for a teacher page (/teach/<exam>), so each of those pages
 * shows real questions from its own exam's bank, not only template copy.
 *
 * They never repeat another indexable page's questions: the landing's samples
 * (the last question of each category) and, for exams with topic pages, the
 * first TOPIC_PAGE_SIZE questions of each category. From what is left, each
 * category gives its middle question. Stable between builds (ID order).
 * Server only: the page loads the bank first (loadExamBank). The v2 twin is
 * teachSamplesV2.ts (kept apart: its sample component imports CSS).
 */
export const TEACH_SAMPLE_COUNT = 4;

export function pickTeachSamples(examId: string, bank: Question[], count = TEACH_SAMPLE_COUNT): Question[] {
  const onLanding = new Set(pickSampleQuestions(bank, Number.MAX_SAFE_INTEGER).map((q) => q.questionId));
  const skipFirst = hasTopicPages(examId) ? TOPIC_PAGE_SIZE : 0;
  const byCategory = new Map<string, Question[]>();
  for (const q of [...bank].sort((a, b) => a.questionId.localeCompare(b.questionId))) {
    // Same pool as a topic page: sign-image questions never print.
    if (getSignIdForQuestion(q.questionId)) continue;
    byCategory.set(q.category, [...(byCategory.get(q.category) ?? []), q]);
  }
  const picked: Question[] = [];
  for (const list of byCategory.values()) {
    const left = list.slice(skipFirst).filter((q) => !onLanding.has(q.questionId) && !hasPositionDependentAnswers(q));
    if (left.length > 0) picked.push(left[Math.floor(left.length / 2)]);
    if (picked.length === count) break;
  }
  return spreadSampleKeys(picked);
}
