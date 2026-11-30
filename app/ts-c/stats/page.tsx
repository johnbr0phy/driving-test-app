"use client";

import "@/lib/banks/tsc";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function TscStatsPage() {
  return <ExamStatsPage exam={getExamById("tsc")!} />;
}
