"use client";

import "@/lib/banks/cia1";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Cia1StatsPage() {
  return <ExamStatsPage exam={getExamById("cia1")!} />;
}
