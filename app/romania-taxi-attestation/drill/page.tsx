"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function RotaxiDrillPage() {
  return <ExamDrillPage exam={getExamById("rotaxi")!} />;
}
