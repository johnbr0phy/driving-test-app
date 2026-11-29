"use client";

import "@/lib/banks/kcsa";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function KcsaStatsPage() {
  return <ExamStatsPage exam={getExamById("kcsa")!} />;
}
