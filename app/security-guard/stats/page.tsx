"use client";

import "@/lib/banks/security";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function SecurityStatsPage() {
  return <ExamStatsPage exam={getExamById("security")!} />;
}
