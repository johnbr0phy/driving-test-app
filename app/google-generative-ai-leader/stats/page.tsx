"use client";

import "@/lib/banks/genaileader";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function GenerativeAiLeaderStatsPage() {
  return <ExamStatsPage exam={getExamById("genaileader")!} />;
}
