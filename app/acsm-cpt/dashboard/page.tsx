"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function AcsmcptDashboardPage() {
  return <ExamDashboard exam={getExamById("acsmcpt")!} />;
}
