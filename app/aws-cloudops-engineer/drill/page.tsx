"use client";

import "@/lib/banks/awssoa";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { getExamById } from "@/lib/exams";

export default function AwssoaDrillPage() {
  return <ExamDrillPage exam={getExamById("awssoa")!} />;
}
