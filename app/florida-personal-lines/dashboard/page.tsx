"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function FloridaPersonalLinesDashboardPage() {
  return <ExamDashboard exam={getExamById("flpersonal")!} />;
}
