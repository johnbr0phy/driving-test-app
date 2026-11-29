"use client";

import "@/lib/banks/flsurplus";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FloridaSurplusLinesDrillPage() {
  return <ExamDrillPage exam={getExamById("flsurplus")!} />;
}
