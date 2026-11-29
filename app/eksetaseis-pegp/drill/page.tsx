"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function GrcitizenDrillPage() {
  return <ExamDrillPage exam={getExamById("grcitizen")!} />;
}
