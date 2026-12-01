"use client";

import "@/lib/banks/sghi";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function SghiStatsPage() {
  return <ExamStatsPage exam={getExamById("sghi")!} />;
}
