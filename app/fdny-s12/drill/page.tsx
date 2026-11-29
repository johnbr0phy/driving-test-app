"use client";

import "@/lib/banks/fdnys12";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FdnyS12DrillPage() {
  return <ExamDrillPage exam={getExamById("fdnys12")!} />;
}
