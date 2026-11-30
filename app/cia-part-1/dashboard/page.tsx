"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Cia1DashboardPage() {
  return <ExamDashboard exam={getExamById("cia1")!} />;
}
