"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function SingaporeComgiDashboardPage() {
  return <ExamDashboard exam={getExamById("sgcomgi")!} />;
}
