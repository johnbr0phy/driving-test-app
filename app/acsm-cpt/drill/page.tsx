"use client";

import "@/lib/banks/acsmcpt";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AcsmcptDrillPage() {
  return <ExamDrillPage exam={getExamById("acsmcpt")!} />;
}
