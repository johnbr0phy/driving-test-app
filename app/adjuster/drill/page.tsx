"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AdjusterDrillPage() {
  return <ExamDrillPage exam={getExamById("adjuster")!} />;
}
