"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function PesticideDrillPage() {
  return <ExamDrillPage exam={getExamById("pesticide")!} />;
}
