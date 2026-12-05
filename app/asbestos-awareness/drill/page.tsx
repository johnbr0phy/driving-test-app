"use client";

import "@/lib/banks/auasbestos";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AuasbestosDrillPage() {
  return <ExamDrillPage exam={getExamById("auasbestos")!} />;
}
