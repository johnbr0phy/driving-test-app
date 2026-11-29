"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CiiR01DrillPage() {
  return <ExamDrillPage exam={getExamById("ukr01")!} />;
}
