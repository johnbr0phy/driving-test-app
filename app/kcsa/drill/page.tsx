"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function KcsaDrillPage() {
  return <ExamDrillPage exam={getExamById("kcsa")!} />;
}
