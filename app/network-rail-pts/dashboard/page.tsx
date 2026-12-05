"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function UkptsDashboardPage() {
  return <ExamDashboard exam={getExamById("ukpts")!} />;
}
