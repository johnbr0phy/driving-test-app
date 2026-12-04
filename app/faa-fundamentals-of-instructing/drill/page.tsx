"use client";

import "@/lib/banks/faafoi";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FaafoiDrillPage() {
  return <ExamDrillPage exam={getExamById("faafoi")!} />;
}
