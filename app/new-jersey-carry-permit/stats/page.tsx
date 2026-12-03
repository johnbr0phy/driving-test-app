"use client";

import "@/lib/banks/njcarry";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NjcarryStatsPage() {
  return <ExamStatsPage exam={getExamById("njcarry")!} />;
}
