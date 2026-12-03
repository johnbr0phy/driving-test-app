"use client";

import "@/lib/banks/califeah";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CalifeahDrillPage() {
  return <ExamDrillPage exam={getExamById("califeah")!} />;
}
