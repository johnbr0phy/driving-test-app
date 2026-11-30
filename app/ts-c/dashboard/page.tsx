"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function TscDashboardPage() {
  return <ExamDashboard exam={getExamById("tsc")!} />;
}
