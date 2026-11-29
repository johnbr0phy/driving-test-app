"use client";

import "@/lib/banks/fdnys95";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FdnyS95DrillPage() {
  return <ExamDrillPage exam={getExamById("fdnys95")!} />;
}
