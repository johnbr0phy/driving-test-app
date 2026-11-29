"use client";

import "@/lib/banks/nycfood";

import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NycFoodDrillPage() {
  return <ExamDrillPage exam={getExamById("nycfood")!} />;
}
