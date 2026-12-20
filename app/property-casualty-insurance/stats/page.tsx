"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function PncStatsPage() {
  return <FamilyStatsPage exam={getExamById("pnc")!} />;
}
