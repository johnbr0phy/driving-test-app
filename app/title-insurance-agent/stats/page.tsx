"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function TitleAgentStatsPage() {
  return <FamilyStatsPage exam={getExamById("titleagent")!} />;
}
