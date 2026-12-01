"use client";

import "@/lib/banks/series79";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Series79DrillPage() {
  return <ExamDrillPage exam={getExamById("series79")!} />;
}
