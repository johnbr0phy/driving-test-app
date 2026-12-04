"use client";

import "@/lib/banks/rydayskip";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function RydayskipDrillPage() {
  return <ExamDrillPage exam={getExamById("rydayskip")!} />;
}
