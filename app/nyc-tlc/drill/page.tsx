"use client";

import "@/lib/banks/nyctlc";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NycTlcDrillPage() {
  return <ExamDrillPage exam={getExamById("nyctlc")!} />;
}
