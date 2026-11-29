"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function KcnaDrillPage() {
  return <ExamDrillPage exam={getExamById("kcna")!} />;
}
