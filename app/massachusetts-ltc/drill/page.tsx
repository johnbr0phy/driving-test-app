"use client";

import "@/lib/banks/maltc";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function MaltcDrillPage() {
  return <ExamDrillPage exam={getExamById("maltc")!} />;
}
