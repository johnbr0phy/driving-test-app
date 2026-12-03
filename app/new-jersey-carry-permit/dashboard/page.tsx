"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NjcarryDashboardPage() {
  return <ExamDashboard exam={getExamById("njcarry")!} />;
}
