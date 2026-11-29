"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function MtcpcDrillPage() {
  return <ExamDrillPage exam={getExamById("mtcpc")!} />;
}
