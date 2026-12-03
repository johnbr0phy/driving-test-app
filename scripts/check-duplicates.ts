/**
 * Is a build candidate already on Tigertest? Run before picking or building.
 *
 *   npx tsx scripts/check-duplicates.ts ahip,txltc          # backlog ids
 *   npx tsx scripts/check-duplicates.ts --all               # the whole backlog
 *   npx tsx scripts/check-duplicates.ts --name "Florida Real Estate Sales Associate" [--search "a,b"] [--region US]
 *
 * Prints block / review / clear per candidate (lib/duplicateCheck.ts) and exits
 * 1 when any named candidate cannot be built: blocked, or review without a
 * `notDuplicate` note in its backlog entry. --all only reports.
 */
import { readFileSync } from "node:fs";
import { checkDuplicate, DuplicateCandidate } from "@/lib/duplicateCheck";

const argv = process.argv.slice(2);
const opt = (k: string) => {
  const i = argv.indexOf(k);
  return i >= 0 ? argv[i + 1] : undefined;
};

const backlog: DuplicateCandidate[] = JSON.parse(readFileSync("tools/queue/backlog.json", "utf8")).candidates;

let picks: DuplicateCandidate[];
const all = argv.includes("--all");
if (opt("--name")) {
  picks = [{ id: opt("--id") ?? "new", name: opt("--name")!, region: opt("--region"), search: opt("--search")?.split(",").map((s) => s.trim()) }];
} else if (all) {
  picks = backlog;
} else {
  const ids = (argv.find((a) => !a.startsWith("--")) ?? "").split(",").filter(Boolean);
  if (!ids.length) {
    console.error("usage: check-duplicates.ts <id,id> | --all | --name <name>");
    process.exit(2);
  }
  picks = ids.map((id) => backlog.find((c) => c.id === id) ?? { id, name: id });
}

let bad = 0;
for (const p of picks) {
  const r = checkDuplicate(p);
  if (!r.buildable) bad++;
  if (all && r.verdict === "clear") continue;
  const tag = r.verdict === "block" ? "BLOCK " : r.verdict === "review" ? (r.buildable ? "REVIEW (notDuplicate given)" : "REVIEW") : "CLEAR ";
  console.log(`${tag} ${p.id}: ${p.name}`);
  for (const why of r.reasons) console.log(`    - ${why}`);
  if (r.verdict === "review" && p.notDuplicate) console.log(`    notDuplicate: ${p.notDuplicate}`);
}
console.log(`\n${picks.length - bad} of ${picks.length} buildable`);
process.exit(!all && bad > 0 ? 1 : 0);
