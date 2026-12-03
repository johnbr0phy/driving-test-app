"use client";

import "@/lib/banks/nyrealestate";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function NyrealestateDrillPage() {
  return <ExamDrillPage exam={getExamById("nyrealestate")!} />;
}
