"use client";

import "@/lib/banks/nzsitesafe";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NzsitesafeDrillPage() {
  return <ExamDrillPage exam={getExamById("nzsitesafe")!} />;
}
