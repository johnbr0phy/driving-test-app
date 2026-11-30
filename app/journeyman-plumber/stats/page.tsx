"use client";

import "@/lib/banks/plumberjourney";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function JourneymanPlumberStatsPage() {
  return <ExamStatsPage exam={getExamById("plumberjourney")!} />;
}
