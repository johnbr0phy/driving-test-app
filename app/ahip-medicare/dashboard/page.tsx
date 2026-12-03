"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function AhipDashboardPage() {
  return <ExamDashboard exam={getExamById("ahip")!} />;
}
