"use client";

import "@/lib/banks/nycfood";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function NycFoodStatsPage() {
  return <ExamStatsPage exam={getExamById("nycfood")!} />;
}
