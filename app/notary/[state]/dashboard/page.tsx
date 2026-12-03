"use client";

import "@/lib/banks/notaryStates";
import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { useExamVariant } from "@/hooks/useExamVariant";

export default function NotaryStateDashboardPage() {
  return <ExamDashboard exam={useExamVariant("notary")} />;
}
