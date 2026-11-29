"use client";

import "@/lib/banks/ukmotb";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function MotTesterGroupBStatsPage() {
  return <ExamStatsPage exam={getExamById("ukmotb")!} />;
}
