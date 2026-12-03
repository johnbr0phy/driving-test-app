"use client";

import "@/lib/banks/califeah";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CalifeahStatsPage() {
  return <ExamStatsPage exam={getExamById("califeah")!} />;
}
