"use client";

import "@/lib/banks/hutruck";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function HungaryTruckStatsPage() {
  return <ExamStatsPage exam={getExamById("hutruck")!} />;
}
