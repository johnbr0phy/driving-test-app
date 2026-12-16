/**
 * Receives lib/syncErrorReport.ts reports: a signed-in page failed to load or
 * save users/{uid}. Logs one "[sync-error]" line to the Vercel runtime logs,
 * with the account document's current size read here, and keeps a tally per
 * account in syncErrors/{uid} (counts by kind and by UTC day, the last error,
 * the document's size and latest recovery per kind), which /admin Ops lists
 * (/api/admin/sync-errors). Returns nothing.
 */

import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { requireCaller } from "@/lib/server/classAuth";
import { getAdminDb } from "@/lib/firebase-admin";
import { isBotUserAgent } from "@/lib/botUserAgent";

const FIRESTORE_DOC_LIMIT = 1_048_576;

function clean(value: unknown, max = 300): string | number | boolean | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.slice(0, max);
  return undefined;
}

export async function POST(request: NextRequest) {
  const userAgent = (request.headers.get("user-agent") ?? "").slice(0, 200);
  if (isBotUserAgent(userAgent)) return new NextResponse(null, { status: 204 });
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || (body.kind !== "load" && body.kind !== "save")) return new NextResponse(null, { status: 400 });
  const kind = body.kind;

  const incidentId = typeof body.incidentId === "string" && /^[a-f0-9-]{36}$/i.test(body.incidentId)
    ? body.incidentId : null;
  if (body.recovered === true) {
    if (!incidentId) return new NextResponse(null, { status: 400 });
    const caller = await requireCaller(request);
    if (!caller.ok) return caller.response;
    if (caller.uid !== body.uid) return new NextResponse(null, { status: 403 });
    const db = getAdminDb();
    const ref = db.collection("syncErrors").doc(caller.uid);
    // An old tab must not resolve a newer error. The update is idempotent
    // and never creates a tally or touches failure counts, dates or details.
    await db.runTransaction(async (tx) => {
      const latest = (await tx.get(ref)).data()?.byKind?.[kind];
      if (latest?.incidentId === incidentId && latest.recoveredAt === null) {
        tx.update(ref, { [`byKind.${kind}.recoveredAt`]: new Date().toISOString() });
      }
    });
    return new NextResponse(null, { status: 204 });
  }

  const entry: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body).slice(0, 20)) {
    if (key === "incidentId") continue;
    const v = clean(value);
    if (v !== undefined) entry[key.slice(0, 40)] = v;
  }

  const uid = typeof body.uid === "string" && /^[A-Za-z0-9_-]{6,128}$/.test(body.uid) ? body.uid : null;
  const db = getAdminDb();
  let exists = false;
  if (uid) {
    try {
      const snap = await db.collection("users").doc(uid).get();
      exists = snap.exists;
      if (snap.exists) {
        const data = snap.data() ?? {};
        const bytes = (v: unknown) => Buffer.byteLength(JSON.stringify(v ?? null));
        entry.docBytes = bytes(data);
        entry.docShareOfLimit = Math.round((Number(entry.docBytes) / FIRESTORE_DOC_LIMIT) * 100) / 100;
        entry.completedTests = Array.isArray(data.completedTests) ? data.completedTests.length : 0;
        entry.completedTestsBytes = bytes(data.completedTests);
        entry.answerHistory = Array.isArray(data.trainingAnswerHistory) ? data.trainingAnswerHistory.length : 0;
        entry.answerHistoryBytes = bytes(data.trainingAnswerHistory);
        // The largest top-level fields, in case something else fills the document.
        entry.biggestFields = Object.entries(data)
          .map(([k, v]) => [k, bytes(v)] as const)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([k, n]) => `${k}=${n}`)
          .join(",");
      } else {
        entry.docBytes = 0;
      }
    } catch (error) {
      entry.sizeError = error instanceof Error ? error.message.slice(0, 200) : "unknown";
    }
  }
  entry.userAgent = userAgent;

  console.warn(`[sync-error] ${JSON.stringify(entry)}`);

  // Only real accounts get a tally, so a made-up uid cannot fill the collection.
  if (uid && exists) {
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    try {
      await db.collection("syncErrors").doc(uid).set(
        {
          total: FieldValue.increment(1),
          [kind]: FieldValue.increment(1),
          days: { [day]: FieldValue.increment(1) },
          byKind: {
            [kind]: {
              at: now.toISOString(),
              code: entry.code ?? "unknown",
              message: entry.message ?? "",
              path: entry.path ?? "",
              docBytes: entry.docBytes ?? null,
              completedTests: entry.completedTests ?? null,
              answerHistory: entry.answerHistory ?? null,
              incidentId,
              // Older clients cannot confirm recovery. Remove any earlier
              // timestamp for this kind instead of inheriting its status.
              recoveredAt: incidentId ? null : FieldValue.delete(),
            },
          },
          lastAt: now.toISOString(),
          lastKind: kind,
          lastCode: entry.code ?? "unknown",
          lastMessage: entry.message ?? "",
          lastPath: entry.path ?? "",
          docBytes: entry.docBytes ?? null,
          completedTests: entry.completedTests ?? null,
          answerHistory: entry.answerHistory ?? null,
          userAgent,
        },
        { merge: true },
      );
    } catch (error) {
      console.error("[sync-error] tally failed:", error);
    }
  }
  return new NextResponse(null, { status: 204 });
}
