"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function IiqePaper2DrillPage() {
  return <ExamDrillPage exam={getExamById("hkiiqe2")!} />;
}
