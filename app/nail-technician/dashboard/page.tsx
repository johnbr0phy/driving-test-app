"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function ManicuristDashboardPage() {
  return <ExamDashboard exam={getExamById("nailtech")!} />;
}
