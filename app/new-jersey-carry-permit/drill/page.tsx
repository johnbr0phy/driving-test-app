"use client";

import "@/lib/banks/njcarry";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NjcarryDrillPage() {
  return <ExamDrillPage exam={getExamById("njcarry")!} />;
}
