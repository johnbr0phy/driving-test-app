"use client";

import "@/lib/banks/cmsrn";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CmsrnStatsPage() {
  return <ExamStatsPage exam={getExamById("cmsrn")!} />;
}
