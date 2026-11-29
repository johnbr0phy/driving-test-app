"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CaliforniaContractorLawAgentDashboardPage() {
  return <ExamDashboard exam={getExamById("cslblaw")!} />;
}
