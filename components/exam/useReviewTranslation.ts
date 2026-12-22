"use client";

import { useMemo } from "react";
import { useQuestionBank } from "@/components/exam/useSharedExamRoute";
import { translateAttempt } from "@/lib/examData";
import { examPracticeLanguages, type ExamConfig } from "@/lib/exams";
import type { TestLanguage } from "@/i18n";
import type { Question } from "@/types";

// Saved questions stay usable offline. Only a bank authorized for the
// current account can replace their text, including when switching back
// to the exam's base language.
export function useReviewTranslation(exam: ExamConfig, lang: TestLanguage) {
  const multilingual = examPracticeLanguages(exam).length > 1;
  const { ready } = useQuestionBank(multilingual ? { kind: "v1", exam } : undefined, "optional");
  return useMemo(() => multilingual && ready
    ? (questions: Question[]) => translateAttempt(exam.id, questions, lang)
    : undefined, [multilingual, ready, exam.id, lang]);
}
