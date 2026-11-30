/**
 * Receives lib/syncErrorReport.ts reports: a signed-in page failed to load or
 * save users/{uid}. Logs one "[sync-error]" line to the Vercel runtime logs,
 * with the account document's current size read here, so a failure only one
 * account hits can be traced. Stores nothing and returns nothing.
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";

const FIRESTORE_DOC_LIMIT = 1_048_576;

function clean(value: unknown, max = 300): string | number | boolean | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value.slice(0, max);
  return undefined;
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || (body.kind !== "load" && body.kind !== "save")) return new NextResponse(null, { status: 400 });

  const entry: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body).slice(0, 20)) {
    const v = clean(value);
    if (v !== undefined) entry[key.slice(0, 40)] = v;
  }

  const uid = typeof body.uid === "string" && /^[A-Za-z0-9_-]{6,128}$/.test(body.uid) ? body.uid : null;
  if (uid) {
    try {
      const snap = await getAdminDb().collection("users").doc(uid).get();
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
  entry.userAgent = (request.headers.get("user-agent") ?? "").slice(0, 200);

  console.warn(`[sync-error] ${JSON.stringify(entry)}`);
  return new NextResponse(null, { status: 204 });
}
