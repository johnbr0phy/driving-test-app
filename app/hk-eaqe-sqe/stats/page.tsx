"use client";

import "@/lib/banks/hkeaqe";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function HkeaqeStatsPage() {
  return <ExamStatsPage exam={getExamById("hkeaqe")!} />;
}
