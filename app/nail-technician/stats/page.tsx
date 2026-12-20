"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function ManicuristStatsPage() {
  return <FamilyStatsPage exam={getExamById("nailtech")!} />;
}
