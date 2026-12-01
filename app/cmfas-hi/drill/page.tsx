"use client";

import "@/lib/banks/sghi";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function SghiDrillPage() {
  return <ExamDrillPage exam={getExamById("sghi")!} />;
}
