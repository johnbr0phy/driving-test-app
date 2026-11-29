"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function IePlumbT2DrillPage() {
  return <ExamDrillPage exam={getExamById("ieplumbt2")!} />;
}
