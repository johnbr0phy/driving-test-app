"use client";

import "@/lib/banks/uksiacctv";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function UksiacctvStatsPage() {
  return <ExamStatsPage exam={getExamById("uksiacctv")!} />;
}
