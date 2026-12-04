"use client";

import "@/lib/banks/rydayskip";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function RydayskipStatsPage() {
  return <ExamStatsPage exam={getExamById("rydayskip")!} />;
}
