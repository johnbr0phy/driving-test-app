"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function ManicuristDrillPage() {
  return <ExamDrillPage exam={getExamById("nailtech")!} />;
}
