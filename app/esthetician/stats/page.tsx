"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function EstheticianStatsPage() {
  return <FamilyStatsPage exam={getExamById("esthetician")!} />;
}
