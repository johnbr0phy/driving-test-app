"use client";

import "@/lib/banks/ukwolvph";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function WolverhamptonPrivateHireStatsPage() {
  return <ExamStatsPage exam={getExamById("ukwolvph")!} />;
}
