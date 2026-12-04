"use client";

import "@/lib/banks/nalacp";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NalacpDrillPage() {
  return <ExamDrillPage exam={getExamById("nalacp")!} />;
}
