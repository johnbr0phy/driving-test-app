"use client";

import "@/lib/banks/ukpts";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UkptsDrillPage() {
  return <ExamDrillPage exam={getExamById("ukpts")!} />;
}
