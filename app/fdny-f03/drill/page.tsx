"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FdnyF03DrillPage() {
  return <ExamDrillPage exam={getExamById("fdnyf03")!} />;
}
