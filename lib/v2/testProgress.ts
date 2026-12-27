import { practiceStepComplete } from "@/lib/examScoring";
import type { ExamV2Config, TestResultV2 } from "./types";

/** Evaluate each attempt separately since a half test can have a different denominator. */
export function testProgress(exam: ExamV2Config, result: TestResultV2) {
  const { composite, sections } = result;
  // Use the same raw-count boundary as v1. A rounded 70% (32/46) can fall short.
  const raw = sections.reduce((n, section) => n + section.raw, 0);
  const total = sections.reduce((n, section) => n + section.total, 0);
  if (exam.passPct === undefined) return { score: composite, complete: true, raw, total };
  const complete = total > 0 && practiceStepComplete(raw, total, exam.passPct);
  // Show the extra decimal only when rounding would imply a pass.
  const score = !complete && total > 0 && composite >= exam.passPct
    ? Number((raw * 100 / total).toFixed(1))
    : composite;
  return { score, complete, raw, total };
}
