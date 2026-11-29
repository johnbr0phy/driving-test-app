"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function MaltaLptvDashboardPage() {
  return <ExamDashboard exam={getExamById("mtlptv")!} />;
}
