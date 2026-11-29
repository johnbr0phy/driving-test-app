"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FihygieneDrillPage() {
  return <ExamDrillPage exam={getExamById("fihygiene")!} />;
}
