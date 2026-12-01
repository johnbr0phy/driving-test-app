"use client";

import "@/lib/banks/rncob";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function RncobStatsPage() {
  return <ExamStatsPage exam={getExamById("rncob")!} />;
}
