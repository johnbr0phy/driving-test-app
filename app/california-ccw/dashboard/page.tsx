"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CaccwDashboardPage() {
  return <ExamDashboard exam={getExamById("caccw")!} />;
}
