"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function IiqePaper2DashboardPage() {
  return <ExamDashboard exam={getExamById("hkiiqe2")!} />;
}
