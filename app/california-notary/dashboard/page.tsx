"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CanotaryDashboardPage() {
  return <ExamDashboard exam={getExamById("canotary")!} />;
}
