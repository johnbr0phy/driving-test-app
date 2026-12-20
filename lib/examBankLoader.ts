import type { ExamAppRoute } from "@/lib/examAppRoute";

// Server only. Load the configured exam for API responses and public samples.
// State versions use loadStateBank. Never bundle the all.ts script entry.
export function loadExamBank(route: ExamAppRoute): Promise<unknown> {
  const id = route.exam.id;
  return route.kind === "v1"
    ? import(/* webpackExclude: /(all|States)\.ts$|[\\/]states[\\/]/ */ `./banks/${id}`)
    : import(`./v2/banks/${id}`);
}
