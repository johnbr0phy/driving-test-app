"use client";

import "@/lib/banks/fllifeonly";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FloridaLifeAgentStatsPage() {
  return <ExamStatsPage exam={getExamById("fllifeonly")!} />;
}
