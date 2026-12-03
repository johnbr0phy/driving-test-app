"use client";

import "@/lib/banks/canotary";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CanotaryDrillPage() {
  return <ExamDrillPage exam={getExamById("canotary")!} />;
}
