"use client";

import "@/lib/banks/asa101";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function Asa101StatsPage() {
  return <ExamStatsPage exam={getExamById("asa101")!} />;
}
