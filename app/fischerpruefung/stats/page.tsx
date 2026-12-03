"use client";

import "@/lib/banks/defisch";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function DefischStatsPage() {
  return <ExamStatsPage exam={getExamById("defisch")!} />;
}
