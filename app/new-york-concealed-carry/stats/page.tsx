"use client";

import "@/lib/banks/nyccw";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NyccwStatsPage() {
  return <ExamStatsPage exam={getExamById("nyccw")!} />;
}
