"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function WolverhamptonPrivateHireDrillPage() {
  return <ExamDrillPage exam={getExamById("ukwolvph")!} />;
}
