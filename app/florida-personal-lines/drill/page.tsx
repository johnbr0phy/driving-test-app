"use client";

import "@/lib/banks/flpersonal";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FloridaPersonalLinesDrillPage() {
  return <ExamDrillPage exam={getExamById("flpersonal")!} />;
}
