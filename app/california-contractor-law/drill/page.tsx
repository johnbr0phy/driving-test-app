"use client";

import "@/lib/banks/cslblaw";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CaliforniaContractorLawAgentDrillPage() {
  return <ExamDrillPage exam={getExamById("cslblaw")!} />;
}
