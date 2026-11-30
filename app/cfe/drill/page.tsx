"use client";

import "@/lib/banks/cfe";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CfeDrillPage() {
  return <ExamDrillPage exam={getExamById("cfe")!} />;
}
