"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function JourneymanPlumberDrillPage() {
  return <ExamDrillPage exam={getExamById("plumberjourney")!} />;
}
