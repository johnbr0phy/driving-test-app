"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function TxltcDashboardPage() {
  return <ExamDashboard exam={getExamById("txltc")!} />;
}
