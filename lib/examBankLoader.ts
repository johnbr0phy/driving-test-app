import type { ExamAppRoute } from "@/lib/examAppRoute";

// Kept apart from lib/examAppRoute.ts so the server layouts and the DMV state
// landing, which only look exams up, never pull in the per-bank import context.

/**
 * Load an exam's question bank, which registers itself on import. Each bank
 * is its own chunk, so a page only downloads the exam it shows. all.ts (every
 * bank, for scripts) and the state-variant modules are never loaded here:
 * a state version's bank loads through loadStateBank() in lib/stateBankLoader.ts.
 */
export function loadExamBank(route: ExamAppRoute): Promise<unknown> {
  const id = route.exam.id;
  return route.kind === "v1"
    ? import(/* webpackExclude: /(all|States)\.ts$|[\\/]states[\\/]/ */ `./banks/${id}`)
    : import(`./v2/banks/${id}`);
}
