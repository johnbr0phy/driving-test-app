"use client";

import "@/lib/banks/hkiiqe3";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function IiqePaper3StatsPage() {
  return <ExamStatsPage exam={getExamById("hkiiqe3")!} />;
}
