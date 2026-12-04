"use client";

import "@/lib/banks/cacsc1";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function Cacsc1DrillPage() {
  return <ExamDrillPage exam={getExamById("cacsc1")!} />;
}
