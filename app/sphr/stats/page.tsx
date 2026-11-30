"use client";

import "@/lib/banks/sphr";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function SphrStatsPage() {
  return <ExamStatsPage exam={getExamById("sphr")!} />;
}
