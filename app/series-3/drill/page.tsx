"use client";

import "@/lib/banks/series3";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Series3DrillPage() {
  return <ExamDrillPage exam={getExamById("series3")!} />;
}
