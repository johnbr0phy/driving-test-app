"use client";

import "@/lib/banks/cpp";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function CppStatsPage() {
  return <ExamStatsPage exam={getExamById("cpp")!} />;
}
