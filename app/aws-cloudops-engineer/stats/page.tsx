"use client";

import "@/lib/banks/awssoa";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { getExamById } from "@/lib/exams";

export default function AwssoaStatsPage() {
  return <ExamStatsPage exam={getExamById("awssoa")!} />;
}
