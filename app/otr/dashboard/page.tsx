"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function OtrDashboardPage() {
  return <ExamDashboard exam={getExamById("otr")!} />;
}
