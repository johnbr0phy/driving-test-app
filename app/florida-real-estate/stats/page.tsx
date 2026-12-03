"use client";

import "@/lib/banks/flrealestate";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FlrealestateStatsPage() {
  return <ExamStatsPage exam={getExamById("flrealestate")!} />;
}
