"use client";

import "@/lib/banks/sgcomgi";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function SingaporeComgiStatsPage() {
  return <ExamStatsPage exam={getExamById("sgcomgi")!} />;
}
