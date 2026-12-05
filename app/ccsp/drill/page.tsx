"use client";

import "@/lib/banks/ccsp";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CcspDrillPage() {
  return <ExamDrillPage exam={getExamById("ccsp")!} />;
}
