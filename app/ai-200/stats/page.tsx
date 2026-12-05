"use client";

import "@/lib/banks/ai200";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Ai200StatsPage() {
  return <ExamStatsPage exam={getExamById("ai200")!} />;
}
