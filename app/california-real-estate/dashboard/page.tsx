"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CarealestateDashboardPage() {
  return <ExamDashboard exam={getExamById("carealestate")!} />;
}
