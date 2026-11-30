"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function UksiacctvDashboardPage() {
  return <ExamDashboard exam={getExamById("uksiacctv")!} />;
}
