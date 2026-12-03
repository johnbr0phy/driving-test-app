"use client";

import "@/lib/banks/nyboating";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NyboatingStatsPage() {
  return <ExamStatsPage exam={getExamById("nyboating")!} />;
}
