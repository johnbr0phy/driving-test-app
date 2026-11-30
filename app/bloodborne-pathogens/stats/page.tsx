"use client";

import "@/lib/banks/bloodborne";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function BloodborneStatsPage() {
  return <ExamStatsPage exam={getExamById("bloodborne")!} />;
}
