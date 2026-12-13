/**
 * Prints the newest Search Console report (or the one for --date YYYY-MM-DD)
 * from gscReports/{date} in Firestore, where scripts/gsc-report.ts keeps it.
 * The repo is public, so reports are never committed.
 *
 *   npx tsx scripts/gsc-latest.ts [--date 2026-12-14]
 *
 * Needs FIREBASE_SERVICE_ACCOUNT_KEY (John's desktop).
 */
import { getAdminDb } from "@/lib/firebase-admin";

async function main() {
  const i = process.argv.indexOf("--date");
  const date = i >= 0 ? process.argv[i + 1] : undefined;
  const col = getAdminDb().collection("gscReports");
  const snap = date ? await col.doc(date).get() : (await col.orderBy("date", "desc").limit(1).get()).docs[0];
  const md = snap?.exists ? (snap.data()?.md as string | undefined) : undefined;
  if (!md) throw new Error(date ? `No report saved for ${date}.` : "No report saved yet.");
  console.log(md);
}

main().then(() => process.exit(0)).catch((e) => {
  console.error(`[gsc-latest] ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
});
