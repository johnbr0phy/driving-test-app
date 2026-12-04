"use client";

import "@/lib/banks/cams";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CamsStatsPage() {
  return <ExamStatsPage exam={getExamById("cams")!} />;
}
