"use client";

import "@/lib/banks/armedguard";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function ArmedguardStatsPage() {
  return <ExamStatsPage exam={getExamById("armedguard")!} />;
}
