"use client";

import "@/lib/banks/carealestate";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CarealestateDrillPage() {
  return <ExamDrillPage exam={getExamById("carealestate")!} />;
}
