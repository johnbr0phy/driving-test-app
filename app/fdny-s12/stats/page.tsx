"use client";

import "@/lib/banks/fdnys12";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FdnyS12StatsPage() {
  return <ExamStatsPage exam={getExamById("fdnys12")!} />;
}
