"use client";

import "@/lib/banks/wset3";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Wset3DrillPage() {
  return <ExamDrillPage exam={getExamById("wset3")!} />;
}
