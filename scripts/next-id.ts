// Prints the idBase a new exam should use (Dec 15 2026). The block comes from a hash of the
// exam's id (lib/idBlocks.ts), so two builds cut from the same main get different blocks.
//
//   npx tsx scripts/next-id.ts <examId>             v1 exam, block of 100
//   npx tsx scripts/next-id.ts --state <variantId>  state version row, block of 50 (e.g. security-wa)
//
// An exam that already exists prints its own idBase. Run `npx tsx scripts/check-open-pr-ids.ts`
// before opening the PR to check the block against other open PRs.

import { ALL_EXAMS, examSetBase, examTestTotal } from "../lib/exams";
import { examIdBaseFor, stateIdBaseFor, type IdRange } from "../lib/idBlocks";

const args = process.argv.slice(2);
const state = args[0] === "--state";
const id = state ? args[1] : args[0];
if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.error("Usage: npx tsx scripts/next-id.ts <examId> | --state <variantId>");
  process.exit(1);
}

const existing = ALL_EXAMS.find((e) => e.id === id);
if (existing) {
  console.log(existing.idBase);
} else {
  const taken: IdRange[] = ALL_EXAMS.flatMap((e) => [
    [e.idBase + 1, e.idBase + examTestTotal(e)] as const,
    [examSetBase(e) + 1, examSetBase(e) + e.trainingSets.length] as const,
  ]);
  console.log(state ? stateIdBaseFor(id, taken) : examIdBaseFor(id, taken));
}
