"use client";

import "@/lib/banks/nynotary";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NynotaryDrillPage() {
  return <ExamDrillPage exam={getExamById("nynotary")!} />;
}
