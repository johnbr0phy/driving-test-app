"use client";

import "@/lib/banks/sphr";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function SphrDrillPage() {
  return <ExamDrillPage exam={getExamById("sphr")!} />;
}
