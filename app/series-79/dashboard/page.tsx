"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Series79DashboardPage() {
  return <ExamDashboard exam={getExamById("series79")!} />;
}
