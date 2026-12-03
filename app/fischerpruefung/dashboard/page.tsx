"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function DefischDashboardPage() {
  return <ExamDashboard exam={getExamById("defisch")!} />;
}
