"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function UkefawDashboardPage() {
  return <ExamDashboard exam={getExamById("ukefaw")!} />;
}
