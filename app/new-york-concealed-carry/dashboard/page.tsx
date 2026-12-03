"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NyccwDashboardPage() {
  return <ExamDashboard exam={getExamById("nyccw")!} />;
}
