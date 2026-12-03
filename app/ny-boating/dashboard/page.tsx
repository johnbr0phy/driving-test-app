"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NyboatingDashboardPage() {
  return <ExamDashboard exam={getExamById("nyboating")!} />;
}
