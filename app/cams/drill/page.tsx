"use client";

import "@/lib/banks/cams";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function CamsDrillPage() {
  return <ExamDrillPage exam={getExamById("cams")!} />;
}
