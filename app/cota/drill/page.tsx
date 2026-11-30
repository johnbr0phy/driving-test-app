"use client";

import "@/lib/banks/cota";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CotaDrillPage() {
  return <ExamDrillPage exam={getExamById("cota")!} />;
}
