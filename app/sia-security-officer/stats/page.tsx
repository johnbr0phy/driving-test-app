"use client";

import "@/lib/banks/uksiaguard";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UksiaguardStatsPage() {
  return <ExamStatsPage exam={getExamById("uksiaguard")!} />;
}
