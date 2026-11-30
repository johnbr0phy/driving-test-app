"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function UksiaguardDashboardPage() {
  return <ExamDashboard exam={getExamById("uksiaguard")!} />;
}
