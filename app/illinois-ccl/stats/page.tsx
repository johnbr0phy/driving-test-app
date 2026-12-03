"use client";

import "@/lib/banks/ilccl";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function IlcclStatsPage() {
  return <ExamStatsPage exam={getExamById("ilccl")!} />;
}
