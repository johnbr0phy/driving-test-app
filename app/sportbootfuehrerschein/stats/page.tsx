"use client";

import "@/lib/banks/desbf";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function DesbfStatsPage() {
  return <ExamStatsPage exam={getExamById("desbf")!} />;
}
