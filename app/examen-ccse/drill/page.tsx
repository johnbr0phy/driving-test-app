"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function EsccseDrillPage() {
  return <ExamDrillPage exam={getExamById("esccse")!} />;
}
