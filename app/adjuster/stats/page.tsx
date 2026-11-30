"use client";

import "@/lib/banks/adjuster";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AdjusterStatsPage() {
  return <ExamStatsPage exam={getExamById("adjuster")!} />;
}
