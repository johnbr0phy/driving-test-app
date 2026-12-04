"use client";

import "@/lib/banks/cacsc1";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Cacsc1StatsPage() {
  return <ExamStatsPage exam={getExamById("cacsc1")!} />;
}
