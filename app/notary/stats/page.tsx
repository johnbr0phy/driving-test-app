"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function NotaryStatsPage() {
  return <FamilyStatsPage exam={getExamById("notary")!} />;
}
