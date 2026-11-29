"use client";

import "@/lib/banks/fdnys95";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FdnyS95StatsPage() {
  return <ExamStatsPage exam={getExamById("fdnys95")!} />;
}
