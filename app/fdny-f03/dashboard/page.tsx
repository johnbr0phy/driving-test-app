"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FdnyF03DashboardPage() {
  return <ExamDashboard exam={getExamById("fdnyf03")!} />;
}
