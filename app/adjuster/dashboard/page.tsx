"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function AdjusterDashboardPage() {
  return <ExamDashboard exam={getExamById("adjuster")!} />;
}
