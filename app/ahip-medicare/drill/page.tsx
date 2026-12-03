"use client";

import "@/lib/banks/ahip";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AhipDrillPage() {
  return <ExamDrillPage exam={getExamById("ahip")!} />;
}
