"use client";

import "@/lib/banks/notaryStates";
import { ExamTestPage } from "@/components/exam/ExamTestPage";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateTestPage() {
  return <ExamTestPage exam={useExamVariant("notary")} />;
}
