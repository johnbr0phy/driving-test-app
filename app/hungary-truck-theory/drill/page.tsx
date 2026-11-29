"use client";

import "@/lib/banks/hutruck";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function HungaryTruckDrillPage() {
  return <ExamDrillPage exam={getExamById("hutruck")!} />;
}
