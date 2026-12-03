"use client";

import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { getExamById } from "@/lib/exams";

export default function IlcclDashboardPage() {
  return <ExamDashboard exam={getExamById("ilccl")!} />;
}
