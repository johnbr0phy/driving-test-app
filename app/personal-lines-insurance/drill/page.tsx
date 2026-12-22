"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function PersonalLinesDrillPage() {
  return <ExamDrillPage exam={getExamById("personallines")!} />;
}
