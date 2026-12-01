"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function Hkiiqe3DashboardPage() {
  return <ExamDashboard exam={getExamById("hkiiqe3")!} />;
}
