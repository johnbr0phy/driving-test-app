"use client";

import "@/lib/banks/sgcomgi";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function SingaporeComgiDrillPage() {
  return <ExamDrillPage exam={getExamById("sgcomgi")!} />;
}
