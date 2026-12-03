"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateDrillPage() {
  return <ExamDrillPage exam={useExamVariant("notary")} />;
}
