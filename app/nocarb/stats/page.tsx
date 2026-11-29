"use client";

import "@/lib/banks/nocarb";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NorwayCarTheoryStatsPage() {
  return <ExamStatsPage exam={getExamById("nocarb")!} />;
}
