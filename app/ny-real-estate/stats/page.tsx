"use client";

import "@/lib/banks/nyrealestate";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NyrealestateStatsPage() {
  return <ExamStatsPage exam={getExamById("nyrealestate")!} />;
}
