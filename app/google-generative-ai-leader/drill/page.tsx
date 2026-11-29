"use client";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function GenerativeAiLeaderDrillPage() {
  return <ExamDrillPage exam={getExamById("genaileader")!} />;
}
