"use client";

import "@/lib/banks/auasbestos";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AuasbestosStatsPage() {
  return <ExamStatsPage exam={getExamById("auasbestos")!} />;
}
