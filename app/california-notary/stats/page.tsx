"use client";

import "@/lib/banks/canotary";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CanotaryStatsPage() {
  return <ExamStatsPage exam={getExamById("canotary")!} />;
}
