"use client";

import "@/lib/banks/ardmsspi";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function ArdmsspiStatsPage() {
  return <ExamStatsPage exam={getExamById("ardmsspi")!} />;
}
