"use client";

import "@/lib/banks/uksiaguard";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UksiaguardDrillPage() {
  return <ExamDrillPage exam={getExamById("uksiaguard")!} />;
}
