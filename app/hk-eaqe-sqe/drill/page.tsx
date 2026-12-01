"use client";

import "@/lib/banks/hkeaqe";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function HkeaqeDrillPage() {
  return <ExamDrillPage exam={getExamById("hkeaqe")!} />;
}
