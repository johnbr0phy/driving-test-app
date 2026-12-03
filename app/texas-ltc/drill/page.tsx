"use client";

import "@/lib/banks/txltc";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function TxltcDrillPage() {
  return <ExamDrillPage exam={getExamById("txltc")!} />;
}
