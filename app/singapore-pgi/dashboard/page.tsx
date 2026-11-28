"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function SingaporePgiDashboardPage() {
  return <ExamDashboard exam={getExamById("sgpgi")!} />;
}
