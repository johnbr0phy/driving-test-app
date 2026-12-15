// Prints the ids of the v1 exams and state versions this branch adds over main, one per
// line (Dec 15 2026). The exam page check runs on these.
//
//   npx tsx scripts/new-exams.ts [baseRef]     default baseRef: origin/main
//
// v2 exams are not listed: the page check covers the v1 engine only for now.

import { execFileSync } from "node:child_process";
import { ALL_EXAMS } from "../lib/exams";
import { newExamIds } from "../lib/newExams";

const base = process.argv[2] || "origin/main";
const show = (path: string) => {
  try {
    return execFileSync("git", ["show", `${base}:${path}`], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  } catch {
    return "";
  }
};
const mainExams = show("lib/exams.ts");
if (!mainExams) {
  console.error(`Cannot read lib/exams.ts at ${base}. Fetch it first: git fetch origin main`);
  process.exit(1);
}
for (const id of newExamIds(ALL_EXAMS, mainExams, show("lib/stateVariantSpecs.json"))) console.log(id);
