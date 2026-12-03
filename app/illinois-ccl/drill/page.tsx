"use client";

import "@/lib/banks/ilccl";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function IlcclDrillPage() {
  return <ExamDrillPage exam={getExamById("ilccl")!} />;
}
