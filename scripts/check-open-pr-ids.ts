// Checks this branch's new ID blocks and question id prefixes against every other open PR
// (Dec 15 2026). Runs in .github/workflows/checks.yml on each PR, and by hand before
// opening one:
//
//   npx tsx scripts/check-open-pr-ids.ts
//
// For each open PR it fetches the head (depth 1 in CI), reads lib/exams.ts,
// lib/stateVariantSpecs.json and the question banks in data/, and takes what that head adds
// over main. A clash with an older PR fails with its number and the block, so the later PR moves
// (`npx tsx scripts/next-id.ts <examId>` gives a new block once the clash is on main).
// Needs `gh` with read access to pull requests (GH_TOKEN in CI).

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { addedBlocks, blockClashes, prefixesIn, type AddedBlock } from "../lib/openPrIds";

const ID_FILES = ["lib/exams.ts", "lib/stateVariantSpecs.json"];

function git(...args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

function show(ref: string, path: string): string {
  try {
    return git("show", `${ref}:${path}`);
  } catch {
    return "";
  }
}

function bankFiles(ref: string): string[] {
  try {
    return git("ls-tree", "--name-only", `${ref}`, "data/").split("\n").filter((f) => f.endsWith("-questions.json"));
  } catch {
    return [];
  }
}

interface Adds {
  blocks: AddedBlock[];
  prefixes: Map<string, string>; // prefix -> new bank file
}

function addsOver(base: string, head: string): Adds {
  const blocks = ID_FILES.flatMap((f) => addedBlocks(show(base, f), show(head, f), f));
  const old = new Set(bankFiles(base));
  const prefixes = new Map<string, string>();
  for (const f of bankFiles(head)) {
    if (old.has(f)) continue;
    for (const p of prefixesIn(show(head, f))) prefixes.set(p, f);
  }
  return { blocks, prefixes };
}

function repoName(): string {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY;
  const url = git("remote", "get-url", "origin").trim();
  const m = /github\.com[:/](.+?\/.+?)(?:\.git)?$/.exec(url);
  if (!m) throw new Error(`Cannot tell the GitHub repo from origin ${url}`);
  return m[1];
}

interface Pull {
  number: number;
  head: { ref: string };
}

function openPulls(repo: string): Pull[] {
  const all: Pull[] = [];
  for (let page = 1; page <= 10; page++) {
    const out = execFileSync("gh", ["api", `repos/${repo}/pulls?state=open&per_page=100&page=${page}`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    const rows = JSON.parse(out) as Pull[];
    all.push(...rows);
    if (rows.length < 100) break;
  }
  return all;
}

function thisPr(pulls: Pull[]): number | undefined {
  if (process.env.GITHUB_EVENT_PATH) {
    try {
      const n = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"))?.pull_request?.number;
      if (n) return n;
    } catch {
      // fall through
    }
  }
  const branch = git("rev-parse", "--abbrev-ref", "HEAD").trim();
  return pulls.find((p) => p.head.ref === branch)?.number;
}

// --depth=1 only in a clone that is shallow already (CI): it would make a full clone shallow.
const depth = git("rev-parse", "--is-shallow-repository").trim() === "true" ? ["--depth=1"] : [];
const baseBranch = process.env.GITHUB_BASE_REF || "main";
const repo = repoName();
git("fetch", "--no-tags", ...depth, "origin", `+refs/heads/${baseBranch}:refs/remotes/origin/${baseBranch}`);
const base = `refs/remotes/origin/${baseBranch}`;

const mine = addsOver(base, "HEAD");
if (!mine.blocks.length && !mine.prefixes.size) {
  console.log("This branch adds no ID blocks or question banks. Nothing to check.");
  process.exit(0);
}

const pulls = openPulls(repo);
const self = thisPr(pulls);
// The older PR keeps its block: a PR is only checked against PRs opened before it, so the
// later one is told to move. A branch with no PR yet is checked against all of them.
const others = pulls.filter((p) => (self === undefined ? true : p.number < self));
if (others.length) {
  git("fetch", "--no-tags", ...depth, "origin", ...others.map((p) => `+refs/pull/${p.number}/head:refs/remotes/pr/${p.number}`));
}


const problems: string[] = [];
for (const p of others) {
  const theirs = addsOver(base, `refs/remotes/pr/${p.number}`);
  for (const [m, t] of blockClashes(mine.blocks, theirs.blocks)) {
    problems.push(`idBase ${m.base} (${m.file}) overlaps PR #${p.number}'s idBase ${t.base} (${t.file}).`);
  }
  for (const [prefix, file] of mine.prefixes) {
    const other = theirs.prefixes.get(prefix);
    if (other) problems.push(`Question id prefix "${prefix}" (${file}) is also new in PR #${p.number} (${other}).`);
  }
}

const what = `${mine.blocks.length} ID block(s) and ${mine.prefixes.size} question id prefix(es)`;
if (problems.length) {
  console.error(`Clashes with other open PRs (checked ${what} against ${others.length} PRs):`);
  for (const line of problems) console.error(`  - ${line}`);
  console.error("Move this branch's block or prefix. Run `npx tsx scripts/next-id.ts <examId>` for a hashed block.");
  process.exit(1);
}
console.log(`No clash: ${what} checked against ${others.length} open PRs.`);
