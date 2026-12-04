"use client";

import "@/lib/banks/uscgoupv";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UscgoupvDrillPage() {
  return <ExamDrillPage exam={getExamById("uscgoupv")!} />;
}
