"use client";

import "@/lib/banks/hkiiqe3";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Hkiiqe3DrillPage() {
  return <ExamDrillPage exam={getExamById("hkiiqe3")!} />;
}
