"use client";

import "@/lib/banks/carealestate";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CarealestateStatsPage() {
  return <ExamStatsPage exam={getExamById("carealestate")!} />;
}
