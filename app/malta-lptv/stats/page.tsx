"use client";

import "@/lib/banks/mtlptv";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function MaltaLptvStatsPage() {
  return <ExamStatsPage exam={getExamById("mtlptv")!} />;
}
