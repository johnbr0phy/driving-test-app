"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function KcsaDashboardPage() {
  return <ExamDashboard exam={getExamById("kcsa")!} />;
}
