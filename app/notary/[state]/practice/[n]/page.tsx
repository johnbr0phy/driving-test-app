"use client";

import "@/lib/banks/notaryStates";
import { ExamTrainingPage } from "@/components/exam/ExamTrainingPage";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateTrainingPage() {
  return <ExamTrainingPage exam={useExamVariant("notary")} />;
}
