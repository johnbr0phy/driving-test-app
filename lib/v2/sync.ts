import { doc, runTransaction } from "firebase/firestore";
import { getAccountDoc } from "@/lib/accountLoad";
import { db } from "@/lib/firebase";
import { EMPTY_V2, V2Data, useV2Store } from "@/store/useV2Store";
import { mergeV2, pickV2Data, preserveRemoteFirstAnswers, withoutExamV2 } from "./merge";
import { assertMcpProgressRevision, captureMcpProgressRevision, throwIfMcpProgressConflict } from "@/lib/mcpProgressGuard";

export { mergeV2 } from "./merge";

/**
 * Firestore mirror for the v2 store. Everything lives in one `v2` field on
 * users/{uid}, written with updateDoc so the field is replaced as a whole
 * (deleted sessions really go away) and v1 fields are never touched.
 */

/** Firestore rejects undefined values; JSON drops them. */
function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

/** Keep the newest results so the document stays far below Firestore's 1 MB cap. */
const MAX_RESULTS = 40;

// A logout can follow the first answer before its debounced save. Let the
// active V2 page flush and finish its writes before Firebase signs out.
let flushPage: (() => Promise<void>) | undefined;
export function registerV2Flush(flush: () => Promise<void>) {
  flushPage = flush;
  return () => { if (flushPage === flush) flushPage = undefined; };
}
export async function flushV2Progress() {
  if (!flushPage) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([flushPage(), new Promise<void>((resolve) => { timer = setTimeout(resolve, 8000); })]);
  } finally { clearTimeout(timer); }
}

export async function loadV2(uid: string): Promise<V2Data | null> {
  throwIfMcpProgressConflict(uid, 'v2');
  const snap = await getAccountDoc(uid);
  captureMcpProgressRevision(uid, 'v2', snap.data());
  const v2 = snap.exists() ? (snap.data().v2 as Partial<V2Data> | undefined) : undefined;
  if (!v2) return null;
  return pickV2Data({ ...EMPTY_V2, ...v2 });
}

export async function saveV2(uid: string, data: V2Data, deletingExam?: string): Promise<void> {
  throwIfMcpProgressConflict(uid, 'v2');
  const payload = clean({
    ...data,
    results: [...data.results].sort((a, b) => b.completedAt.localeCompare(a.completedAt)).slice(0, MAX_RESULTS),
    updatedAt: new Date().toISOString(),
  });
  const ref = doc(db, "users", uid);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    assertMcpProgressRevision(uid, 'v2', snap.data());
    const v2 = preserveRemoteFirstAnswers(payload, snap.data()?.v2, deletingExam);
    if (snap.exists()) tx.update(ref, { v2 });
    else tx.set(ref, { v2 }, { merge: true });
  });
}

/**
 * Delete one exam's v2 progress from this device and the account. V2Sync only
 * runs on v2 pages and merges as a union, so a local-only delete made anywhere
 * else would come back on the next v2 page; this removes it on both sides.
 */
export async function deleteV2Exam(uid: string, examId: string): Promise<void> {
  const state = useV2Store.getState();
  const local: V2Data = state.syncedUid && state.syncedUid !== uid ? EMPTY_V2 : state;
  const remote = await loadV2(uid);
  const merged = withoutExamV2(remote ? mergeV2(local, remote) : local, examId);
  useV2Store.getState().replaceData(merged, uid);
  await saveV2(uid, merged, examId);
}
