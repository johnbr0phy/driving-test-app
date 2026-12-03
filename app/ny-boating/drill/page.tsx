"use client";

import "@/lib/banks/nyboating";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NyboatingDrillPage() {
  return <ExamDrillPage exam={getExamById("nyboating")!} />;
}
