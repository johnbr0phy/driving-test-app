"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function RydayskipDashboardPage() {
  return <ExamDashboard exam={getExamById("rydayskip")!} />;
}
