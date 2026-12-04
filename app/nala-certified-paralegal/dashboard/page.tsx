"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function NalacpDashboardPage() {
  return <ExamDashboard exam={getExamById("nalacp")!} />;
}
