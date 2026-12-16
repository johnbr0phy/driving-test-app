import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireClassTeacher } from "@/lib/server/classAuth";
import { loadClassBank } from "@/lib/server/classQuestions";
import { buildClassReport, type MemberDoc } from "@/lib/server/classReport";
import { isClassCode, normalizeClassCode } from "@/lib/classes";

// The teacher's view of a class (lib/server/classReport.ts). Owner, co-teacher or site admin only.
export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = normalizeClassCode((await params).code);
  if (!isClassCode(code)) return NextResponse.json({ error: "No such class" }, { status: 404 });
  const owner = await requireClassTeacher(request, code);
  if (!owner.ok) return owner.response;
  const classRef = getAdminDb().collection("classes").doc(code);
  // How often the teacher comes back to look, for the /admin Teachers tab. A site admin's look doesn't count.
  // Run alongside the member read and the bank load rather than before them.
  const viewed = owner.admin
    ? Promise.resolve()
    : classRef.update({ teacherViews: FieldValue.increment(1), teacherLastViewedAt: new Date().toISOString() }).then(() => undefined, () => undefined);
  const [snap] = await Promise.all([classRef.collection("members").get(), loadClassBank(owner.classData.examId), viewed]);
  return NextResponse.json({ ...buildClassReport(code, owner.classData, snap.docs.map((d) => d.data() as MemberDoc)), role: owner.role, guidedSpanish: owner.classData.guidedSpanish === true });
}
