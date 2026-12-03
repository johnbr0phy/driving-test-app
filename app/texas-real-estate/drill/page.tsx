"use client";

import "@/lib/banks/txrealestate";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function TxrealestateDrillPage() {
  return <ExamDrillPage exam={getExamById("txrealestate")!} />;
}
