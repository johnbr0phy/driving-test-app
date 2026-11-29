"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function MotTesterGroupBDrillPage() {
  return <ExamDrillPage exam={getExamById("ukmotb")!} />;
}
