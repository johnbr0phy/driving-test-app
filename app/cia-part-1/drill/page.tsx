"use client";

import "@/lib/banks/cia1";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Cia1DrillPage() {
  return <ExamDrillPage exam={getExamById("cia1")!} />;
}
