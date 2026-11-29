"use client";

import "@/lib/banks/cslblaw";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CaliforniaContractorLawAgentStatsPage() {
  return <ExamStatsPage exam={getExamById("cslblaw")!} />;
}
