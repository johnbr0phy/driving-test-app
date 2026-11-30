"use client";

import "@/lib/banks/tsc";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function TscDrillPage() {
  return <ExamDrillPage exam={getExamById("tsc")!} />;
}
