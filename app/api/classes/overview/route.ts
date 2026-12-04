import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireCaller } from "@/lib/server/classAuth";
import { listTeacherClassDocs } from "@/lib/server/teacherClasses";
import { classOverviewStats } from "@/lib/server/classOverview";
import type { MemberDoc } from "@/lib/server/classReport";

// Numbers for every class on /teach (owned and co-taught) in one call:
// students, active this week, accuracy and weakest topic. Reads only the
// member fields it needs, never the per-question maps.
export async function GET(request: NextRequest) {
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;
  const db = getAdminDb();
  const docs = await listTeacherClassDocs(caller.uid);
  const stats = await Promise.all(
    docs.map(async ({ data }) => {
      const snap = await db
        .collection("classes").doc(data.code).collection("members")
        .select("lastActive", "answered", "correct", "byCategory", "tests")
        .get();
      return classOverviewStats(data.code, data, snap.docs.map((d) => d.data() as MemberDoc));
    }),
  );
  return NextResponse.json({ stats });
}
