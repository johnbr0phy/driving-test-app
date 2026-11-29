"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CarshairDrillPage() {
  return <ExamDrillPage exam={getExamById("carshair")!} />;
}
