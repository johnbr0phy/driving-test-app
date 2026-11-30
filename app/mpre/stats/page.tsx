"use client";

import "@/lib/banks/mpre";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function MpreStatsPage() {
  return <ExamStatsPage exam={getExamById("mpre")!} />;
}
