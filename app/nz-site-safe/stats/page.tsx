"use client";

import "@/lib/banks/nzsitesafe";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NzsitesafeStatsPage() {
  return <ExamStatsPage exam={getExamById("nzsitesafe")!} />;
}
