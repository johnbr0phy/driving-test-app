"use client";

import "@/lib/banks/series79";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Series79StatsPage() {
  return <ExamStatsPage exam={getExamById("series79")!} />;
}
