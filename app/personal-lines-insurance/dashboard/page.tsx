"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function PersonalLinesDashboardPage() {
  return <ExamDashboard exam={getExamById("personallines")!} />;
}
