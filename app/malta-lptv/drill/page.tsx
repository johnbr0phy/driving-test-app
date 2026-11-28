"use client";

import "@/lib/banks/mtlptv";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function MaltaLptvDrillPage() {
  return <ExamDrillPage exam={getExamById("mtlptv")!} />;
}
