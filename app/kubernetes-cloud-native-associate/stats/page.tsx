"use client";

import "@/lib/banks/kcna";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function KcnaStatsPage() {
  return <ExamStatsPage exam={getExamById("kcna")!} />;
}
