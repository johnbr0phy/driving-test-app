"use client";

import "@/lib/banks/bloodborne";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function BloodborneDrillPage() {
  return <ExamDrillPage exam={getExamById("bloodborne")!} />;
}
