// Advance by one reviewed batch. Nothing changes in production until deployment.
const { writeFileSync } = require("node:fs");
const file = require.resolve("../lib/spanishRelease.json");
const release = require(file);
const { batches, publishedBatches } = release;
if (!Number.isInteger(publishedBatches) || publishedBatches < 0 || publishedBatches > batches.length) {
  throw new Error("Invalid Spanish release position");
}
const next = batches[publishedBatches];
if (!next) {
  console.log("All Spanish pages have been released.");
} else {
  console.log(`Spanish batch ${publishedBatches + 1} of ${batches.length}\n${next.join("\n")}`);
  if (!process.argv.includes("--dry-run")) {
    release.publishedBatches++;
    writeFileSync(file, JSON.stringify(release, null, 2) + "\n");
    console.log("Commit lib/spanishRelease.json with the next release.");
  }
}
