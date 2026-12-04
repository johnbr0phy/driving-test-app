"use client";

import "@/lib/banks/cpp";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CppDrillPage() {
  return <ExamDrillPage exam={getExamById("cpp")!} />;
}
