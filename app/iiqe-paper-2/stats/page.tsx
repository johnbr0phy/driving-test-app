"use client";

import "@/lib/banks/hkiiqe2";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function IiqePaper2StatsPage() {
  return <ExamStatsPage exam={getExamById("hkiiqe2")!} />;
}
