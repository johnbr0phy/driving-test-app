"use client";

import "@/lib/banks/ukefaw";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UkefawStatsPage() {
  return <ExamStatsPage exam={getExamById("ukefaw")!} />;
}
