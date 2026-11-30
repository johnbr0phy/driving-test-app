"use client";

import "@/lib/banks/mpre";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function MpreDrillPage() {
  return <ExamDrillPage exam={getExamById("mpre")!} />;
}
