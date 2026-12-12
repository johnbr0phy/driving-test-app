"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function SecurityDashboardPage() {
  return <ExamDashboard exam={getExamById("security")!} />;
}
