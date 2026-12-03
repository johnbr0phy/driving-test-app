"use client";

import "@/lib/banks/notaryStates";
import { ExamResultsPage } from "@/components/exam/ExamResultsPage";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateResultsPage() {
  return <ExamResultsPage exam={useExamVariant("notary")} />;
}
