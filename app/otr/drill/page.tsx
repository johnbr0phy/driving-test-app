"use client";

import "@/lib/banks/otr";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function OtrDrillPage() {
  return <ExamDrillPage exam={getExamById("otr")!} />;
}
