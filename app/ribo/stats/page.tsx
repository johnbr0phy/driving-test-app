"use client";

import "@/lib/banks/caribo";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function RiboStatsPage() {
  return <ExamStatsPage exam={getExamById("caribo")!} />;
}
