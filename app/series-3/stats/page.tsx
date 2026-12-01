"use client";

import "@/lib/banks/series3";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Series3StatsPage() {
  return <ExamStatsPage exam={getExamById("series3")!} />;
}
