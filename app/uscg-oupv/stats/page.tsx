"use client";

import "@/lib/banks/uscgoupv";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UscgoupvStatsPage() {
  return <ExamStatsPage exam={getExamById("uscgoupv")!} />;
}
