"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NscacscsDashboardPage() {
  return <ExamDashboard exam={getExamById("nscacscs")!} />;
}
