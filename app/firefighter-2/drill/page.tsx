"use client";

import "@/lib/banks/ffii";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FfiiDrillPage() {
  return <ExamDrillPage exam={getExamById("ffii")!} />;
}
