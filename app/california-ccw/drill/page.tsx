"use client";

import "@/lib/banks/caccw";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CaccwDrillPage() {
  return <ExamDrillPage exam={getExamById("caccw")!} />;
}
