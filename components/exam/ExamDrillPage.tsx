"use client";

import { Suspense } from "react";
import { MissDrill } from "@/components/MissDrill";
import { ExamConfig } from "@/lib/exams";
import { useLocalizedExam } from "@/hooks/useLocalizedExam";
import { useReviewTranslation } from "@/components/exam/useReviewTranslation";

export function ExamDrillPage({ exam }: { exam: ExamConfig }) {
  const { routes, lang } = useLocalizedExam(exam);
  const translate = useReviewTranslation(exam, lang);
  return (
    <Suspense fallback={<div className="flex-1 bg-gray-50 dark:bg-gray-950" />}>
      <MissDrill testLanguage={lang} routes={routes} translateQuestions={translate} />
    </Suspense>
  );
}
