"use client";

import "@/lib/banks/desbf";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function DesbfDrillPage() {
  return <ExamDrillPage exam={getExamById("desbf")!} />;
}
