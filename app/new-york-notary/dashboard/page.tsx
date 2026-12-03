"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NynotaryDashboardPage() {
  return <ExamDashboard exam={getExamById("nynotary")!} />;
}
