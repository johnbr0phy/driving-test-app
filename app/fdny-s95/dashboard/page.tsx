"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FdnyS95DashboardPage() {
  return <ExamDashboard exam={getExamById("fdnys95")!} />;
}
