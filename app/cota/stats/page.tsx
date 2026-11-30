"use client";

import "@/lib/banks/cota";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CotaStatsPage() {
  return <ExamStatsPage exam={getExamById("cota")!} />;
}
