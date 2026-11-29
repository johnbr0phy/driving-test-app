"use client";

import "@/lib/banks/flsurplus";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FloridaSurplusLinesStatsPage() {
  return <ExamStatsPage exam={getExamById("flsurplus")!} />;
}
