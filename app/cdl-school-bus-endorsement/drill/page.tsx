"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function SchoolBusDrillPage() {
  return <ExamDrillPage exam={getExamById("schoolbus")!} />;
}
