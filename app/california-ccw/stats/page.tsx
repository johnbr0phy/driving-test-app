"use client";

import "@/lib/banks/caccw";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CaccwStatsPage() {
  return <ExamStatsPage exam={getExamById("caccw")!} />;
}
