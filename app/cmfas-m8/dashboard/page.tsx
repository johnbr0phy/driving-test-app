"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CmfasM8DashboardPage() {
  return <ExamDashboard exam={getExamById("sgm8")!} />;
}
