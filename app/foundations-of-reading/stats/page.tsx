"use client";

import "@/lib/banks/foundreading";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FoundreadingStatsPage() {
  return <ExamStatsPage exam={getExamById("foundreading")!} />;
}
