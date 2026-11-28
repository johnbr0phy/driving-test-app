"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NorwayCarTheoryDashboardPage() {
  return <ExamDashboard exam={getExamById("nocarb")!} />;
}
