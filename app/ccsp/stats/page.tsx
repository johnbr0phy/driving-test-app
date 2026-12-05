"use client";

import "@/lib/banks/ccsp";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CcspStatsPage() {
  return <ExamStatsPage exam={getExamById("ccsp")!} />;
}
