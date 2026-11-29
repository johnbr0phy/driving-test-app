"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function BcRealEstateDrillPage() {
  return <ExamDrillPage exam={getExamById("bcrealestate")!} />;
}
