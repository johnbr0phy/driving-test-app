"use client";

import "@/lib/banks/autraffic";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AutrafficDrillPage() {
  return <ExamDrillPage exam={getExamById("autraffic")!} />;
}
