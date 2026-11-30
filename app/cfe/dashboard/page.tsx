"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CfeDashboardPage() {
  return <ExamDashboard exam={getExamById("cfe")!} />;
}
