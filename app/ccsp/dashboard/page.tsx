"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function CcspDashboardPage() {
  return <ExamDashboard exam={getExamById("ccsp")!} />;
}
