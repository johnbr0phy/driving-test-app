"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NycTlcDashboardPage() {
  return <ExamDashboard exam={getExamById("nyctlc")!} />;
}
