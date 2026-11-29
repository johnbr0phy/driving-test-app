/** A null threshold means raw practice scores, without a pass/fail claim. */
export function minimumPassingScore(total: number, passPct: number | null): number | null {
  return passPct === null ? null : Math.ceil((total * passPct) / 100);
}

export function practicePassResult(score: number, total: number, passPct: number | null): boolean | null {
  const required = minimumPassingScore(total, passPct);
  return required === null ? null : score >= required;
}

/** Raw-score tests complete on a finished attempt, including a zero score. */
export function practiceStepComplete(bestScore: number | null, total: number, passPct: number | null): boolean {
  return bestScore !== null && (practicePassResult(bestScore, total, passPct) ?? true);
}
