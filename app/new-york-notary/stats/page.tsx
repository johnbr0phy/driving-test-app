"use client";

import "@/lib/banks/nynotary";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NynotaryStatsPage() {
  return <ExamStatsPage exam={getExamById("nynotary")!} />;
}
