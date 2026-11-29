"use client";

import "@/lib/banks/nyctlc";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NycTlcStatsPage() {
  return <ExamStatsPage exam={getExamById("nyctlc")!} />;
}
