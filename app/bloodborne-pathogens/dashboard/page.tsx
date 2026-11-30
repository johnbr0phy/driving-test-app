"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function BloodborneDashboardPage() {
  return <ExamDashboard exam={getExamById("bloodborne")!} />;
}
