"use client";

import "@/lib/banks/otr";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function OtrStatsPage() {
  return <ExamStatsPage exam={getExamById("otr")!} />;
}
