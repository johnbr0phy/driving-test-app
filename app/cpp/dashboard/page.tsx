"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CppDashboardPage() {
  return <ExamDashboard exam={getExamById("cpp")!} />;
}
