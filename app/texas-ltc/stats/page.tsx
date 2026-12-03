"use client";

import "@/lib/banks/txltc";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function TxltcStatsPage() {
  return <ExamStatsPage exam={getExamById("txltc")!} />;
}
