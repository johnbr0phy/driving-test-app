"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Ai200DashboardPage() {
  return <ExamDashboard exam={getExamById("ai200")!} />;
}
