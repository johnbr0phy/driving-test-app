"use client";

import "@/lib/banks/nocarb";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NorwayCarTheoryDrillPage() {
  return <ExamDrillPage exam={getExamById("nocarb")!} />;
}
