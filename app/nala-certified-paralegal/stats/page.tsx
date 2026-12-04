"use client";

import "@/lib/banks/nalacp";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NalacpStatsPage() {
  return <ExamStatsPage exam={getExamById("nalacp")!} />;
}
