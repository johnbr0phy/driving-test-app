"use client";

import "@/lib/banks/fdnyf03";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FdnyF03StatsPage() {
  return <ExamStatsPage exam={getExamById("fdnyf03")!} />;
}
