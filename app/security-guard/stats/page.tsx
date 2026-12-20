"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function SecurityStatsPage() {
  return <FamilyStatsPage exam={getExamById("security")!} />;
}
