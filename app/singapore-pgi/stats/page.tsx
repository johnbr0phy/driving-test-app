"use client";

import "@/lib/banks/sgpgi";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function SingaporePgiStatsPage() {
  return <ExamStatsPage exam={getExamById("sgpgi")!} />;
}
