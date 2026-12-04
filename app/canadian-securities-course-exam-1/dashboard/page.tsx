"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Cacsc1DashboardPage() {
  return <ExamDashboard exam={getExamById("cacsc1")!} />;
}
