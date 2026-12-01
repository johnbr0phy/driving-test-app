"use client";

import "@/lib/banks/nscacscs";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NscacscsStatsPage() {
  return <ExamStatsPage exam={getExamById("nscacscs")!} />;
}
