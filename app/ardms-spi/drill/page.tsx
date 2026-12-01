"use client";

import "@/lib/banks/ardmsspi";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function ArdmsspiDrillPage() {
  return <ExamDrillPage exam={getExamById("ardmsspi")!} />;
}
