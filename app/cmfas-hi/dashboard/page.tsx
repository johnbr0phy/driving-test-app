"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function SghiDashboardPage() {
  return <ExamDashboard exam={getExamById("sghi")!} />;
}
