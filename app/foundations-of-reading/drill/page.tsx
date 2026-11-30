"use client";

import "@/lib/banks/foundreading";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FoundreadingDrillPage() {
  return <ExamDrillPage exam={getExamById("foundreading")!} />;
}
