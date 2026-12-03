"use client";

import "@/lib/banks/flrealestate";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FlrealestateDrillPage() {
  return <ExamDrillPage exam={getExamById("flrealestate")!} />;
}
