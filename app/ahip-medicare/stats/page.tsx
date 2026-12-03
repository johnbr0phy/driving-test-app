"use client";

import "@/lib/banks/ahip";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AhipStatsPage() {
  return <ExamStatsPage exam={getExamById("ahip")!} />;
}
