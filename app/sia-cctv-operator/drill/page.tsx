"use client";

import "@/lib/banks/uksiacctv";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function UksiacctvDrillPage() {
  return <ExamDrillPage exam={getExamById("uksiacctv")!} />;
}
