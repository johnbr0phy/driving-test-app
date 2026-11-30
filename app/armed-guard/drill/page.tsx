"use client";

import "@/lib/banks/armedguard";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function ArmedguardDrillPage() {
  return <ExamDrillPage exam={getExamById("armedguard")!} />;
}
