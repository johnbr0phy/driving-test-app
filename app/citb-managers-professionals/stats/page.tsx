"use client";

import "@/lib/banks/ukcitbmap";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UkcitbmapStatsPage() {
  return <ExamStatsPage exam={getExamById("ukcitbmap")!} />;
}
