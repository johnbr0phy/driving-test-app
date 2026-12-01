"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function RncobDashboardPage() {
  return <ExamDashboard exam={getExamById("rncob")!} />;
}
