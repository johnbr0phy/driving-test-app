"use client";

import "@/lib/banks/asa101";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Asa101DrillPage() {
  return <ExamDrillPage exam={getExamById("asa101")!} />;
}
