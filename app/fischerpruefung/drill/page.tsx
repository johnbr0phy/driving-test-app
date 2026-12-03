"use client";

import "@/lib/banks/defisch";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function DefischDrillPage() {
  return <ExamDrillPage exam={getExamById("defisch")!} />;
}
