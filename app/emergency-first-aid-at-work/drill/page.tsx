"use client";

import "@/lib/banks/ukefaw";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UkefawDrillPage() {
  return <ExamDrillPage exam={getExamById("ukefaw")!} />;
}
