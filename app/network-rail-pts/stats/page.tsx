"use client";

import "@/lib/banks/ukpts";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UkptsStatsPage() {
  return <ExamStatsPage exam={getExamById("ukpts")!} />;
}
