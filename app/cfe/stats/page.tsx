"use client";

import "@/lib/banks/cfe";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CfeStatsPage() {
  return <ExamStatsPage exam={getExamById("cfe")!} />;
}
