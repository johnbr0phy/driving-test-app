"use client";

import "@/lib/banks/nscacscs";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NscacscsDrillPage() {
  return <ExamDrillPage exam={getExamById("nscacscs")!} />;
}
