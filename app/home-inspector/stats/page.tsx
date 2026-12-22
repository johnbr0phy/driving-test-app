"use client";

import { FamilyStatsPage } from "@/components/exam/StateVariantPage";
import { getExamById } from "@/lib/exams";

export default function HomeInspectorStatsPage() {
  return <FamilyStatsPage exam={getExamById("nhie")!} />;
}
