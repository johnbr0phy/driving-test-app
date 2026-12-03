"use client";

import "@/lib/banks/notaryStates";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateStatsPage() {
  return <ExamStatsPage exam={useExamVariant("notary")} />;
}
