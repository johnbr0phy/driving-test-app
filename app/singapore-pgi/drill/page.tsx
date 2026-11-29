"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function SingaporePgiDrillPage() {
  return <ExamDrillPage exam={getExamById("sgpgi")!} />;
}
