"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function AuasbestosDashboardPage() {
  return <ExamDashboard exam={getExamById("auasbestos")!} />;
}
