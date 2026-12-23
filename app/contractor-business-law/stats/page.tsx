"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function ContractorLawStatsPage() {
  return <FamilyStatsPage exam={getExamById("contractorlaw")!} />;
}
