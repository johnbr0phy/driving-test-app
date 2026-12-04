"use client";

import "@/lib/banks/wset3";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Wset3StatsPage() {
  return <ExamStatsPage exam={getExamById("wset3")!} />;
}
