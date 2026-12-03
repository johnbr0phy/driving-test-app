"use client";

import "@/lib/banks/maltc";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function MaltcStatsPage() {
  return <ExamStatsPage exam={getExamById("maltc")!} />;
}
