"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function PersonalLinesStatsPage() {
  return <FamilyStatsPage exam={getExamById("personallines")!} />;
}
