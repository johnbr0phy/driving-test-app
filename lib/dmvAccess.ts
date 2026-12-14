// Shared by the DMV dashboard, test and training routes, results and MCP.
// Registry exams use useExamLocks. A started step remains available.
export function isDmvPremiumStep(id: number): boolean {
  return id === 3 || id === 4;
}

interface TestProgress {
  selectedState?: string | null;
  currentTests?: Record<number, { questions: unknown[] }>;
  completedTests?: { testNumber: number; state: string }[];
}

export function dmvTestUnlocked(id: number, premium: boolean, progress: TestProgress): boolean {
  if (!isDmvPremiumStep(id) || premium || progress.currentTests?.[id]?.questions?.length) return true;
  const state = progress.selectedState || "CA";
  return !!progress.completedTests?.some(t => t.testNumber === id && t.state === state);
}

export function dmvSetUnlocked(id: number, premium: boolean, set?: { masteredIds: string[]; wrongQueue: string[] }): boolean {
  return !isDmvPremiumStep(id) || premium || !!set?.masteredIds?.length || !!set?.wrongQueue?.length;
}
