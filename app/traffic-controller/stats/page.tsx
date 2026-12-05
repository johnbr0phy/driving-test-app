"use client";

import "@/lib/banks/autraffic";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AutrafficStatsPage() {
  return <ExamStatsPage exam={getExamById("autraffic")!} />;
}
