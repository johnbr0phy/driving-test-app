"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Wset3DashboardPage() {
  return <ExamDashboard exam={getExamById("wset3")!} />;
}
