"use client";

import "@/lib/banks/ai200";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Ai200DrillPage() {
  return <ExamDrillPage exam={getExamById("ai200")!} />;
}
