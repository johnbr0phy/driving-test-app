"use client";

import "@/lib/banks/flhealth";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function FloridaHealthAgentStatsPage() {
  return <ExamStatsPage exam={getExamById("flhealth")!} />;
}
