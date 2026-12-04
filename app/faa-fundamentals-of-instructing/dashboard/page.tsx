"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FaafoiDashboardPage() {
  return <ExamDashboard exam={getExamById("faafoi")!} />;
}
