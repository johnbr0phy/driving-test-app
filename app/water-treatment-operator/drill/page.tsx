"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function WaterOpDrillPage() {
  return <ExamDrillPage exam={getExamById("waterop")!} />;
}
