"use client";

import "@/lib/banks/rncob";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function RncobDrillPage() {
  return <ExamDrillPage exam={getExamById("rncob")!} />;
}
