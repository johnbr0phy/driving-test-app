"use client";

import "@/lib/banks/flhealth";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FloridaHealthAgentDrillPage() {
  return <ExamDrillPage exam={getExamById("flhealth")!} />;
}
