"use client";

import "@/lib/banks/fllifeonly";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function FloridaLifeAgentDrillPage() {
  return <ExamDrillPage exam={getExamById("fllifeonly")!} />;
}
