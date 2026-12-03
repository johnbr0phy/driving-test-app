"use client";

import "@/lib/banks/txrealestate";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function TxrealestateStatsPage() {
  return <ExamStatsPage exam={getExamById("txrealestate")!} />;
}
