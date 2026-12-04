"use client";

import "@/lib/banks/faafoi";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FaafoiStatsPage() {
  return <ExamStatsPage exam={getExamById("faafoi")!} />;
}
