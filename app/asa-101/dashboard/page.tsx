"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Asa101DashboardPage() {
  return <ExamDashboard exam={getExamById("asa101")!} />;
}
