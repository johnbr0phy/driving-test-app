"use client";

import "@/lib/banks/nyccw";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NyccwDrillPage() {
  return <ExamDrillPage exam={getExamById("nyccw")!} />;
}
