"use client";

import "@/lib/banks/acsmcpt";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AcsmcptStatsPage() {
  return <ExamStatsPage exam={getExamById("acsmcpt")!} />;
}
