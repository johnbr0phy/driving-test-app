"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function DesbfDashboardPage() {
  return <ExamDashboard exam={getExamById("desbf")!} />;
}
