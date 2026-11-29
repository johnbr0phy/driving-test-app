"use client";

import "@/lib/banks/flpersonal";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FloridaPersonalLinesStatsPage() {
  return <ExamStatsPage exam={getExamById("flpersonal")!} />;
}
