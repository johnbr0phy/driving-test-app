"use client";

import "@/lib/banks/sgm8";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CmfasM8StatsPage() {
  return <ExamStatsPage exam={getExamById("sgm8")!} />;
}
