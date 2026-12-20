import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireClassTeacher } from "@/lib/server/classAuth";
import { classOwnerName, createClassInvite } from "@/lib/server/classInvites";
import {
  cleanEmail,
  isClassCode,
  isInviteToken,
  normalizeClassCode,
  type ClassInviteSummary,
  type ClassTeacher,
  type ClassTeachersInfo,
} from "@/lib/classes";

// A class's teachers: its owner and co-teachers. GET lists them (any teacher
// of the class); POST invites a co-teacher by email (owner only: a one-use
// link, emailed and returned to copy); DELETE removes a co-teacher or cancels
// an invite (owner), or lets a co-teacher leave ({ uid: their own }).

async function codeOf(params: Promise<{ code: string }>) {
  const code = normalizeClassCode((await params).code);
  return isClassCode(code) ? code : null;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = await codeOf(params);
  if (!code) return NextResponse.json({ error: "No such class" }, { status: 404 });
  const teacher = await requireClassTeacher(request, code);
  if (!teacher.ok) return teacher.response;
  const c = teacher.classData;
  const coTeachers = (c.coTeachers ?? {}) as Record<string, { name?: string; email?: string | null }>;
  const teachers: ClassTeacher[] = [
    { uid: c.teacherUid, name: classOwnerName(c), email: c.teacherEmail ?? null, role: "owner" },
    ...((c.coTeacherUids ?? []) as string[]).map((uid) => ({
      uid,
      name: coTeachers[uid]?.name || coTeachers[uid]?.email || "Co-teacher",
      email: coTeachers[uid]?.email ?? null,
      role: "coteacher" as const,
    })),
  ];
  let invites: ClassInviteSummary[] = [];
  if (teacher.role !== "coteacher") {
    const now = new Date().toISOString();
    const snap = await getAdminDb().collection("classInvites").where("code", "==", code).get();
    invites = snap.docs
      .map((d) => d.data())
      .filter((i) => !i.acceptedBy && i.expiresAt > now)
      .map((i) => ({ token: i.token, email: i.email, createdAt: i.createdAt }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  const info: ClassTeachersInfo = { teachers, invites, you: teacher.role };
  return NextResponse.json(info);
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = await codeOf(params);
  if (!code) return NextResponse.json({ error: "No such class" }, { status: 404 });
  const owner = await requireClassTeacher(request, code, { ownerOnly: true });
  if (!owner.ok) return owner.response;
  const body = await request.json().catch(() => ({}));
  const email = cleanEmail(body.email);
  if (!email) return NextResponse.json({ error: "Enter their email address" }, { status: 400 });
  const c = owner.classData;
  const result = await createClassInvite({
    code,
    classData: c,
    email,
    language: body.language,
    inviterUid: owner.uid,
    inviterName: classOwnerName(c) || owner.name || "",
    replyTo: owner.email ?? undefined,
  });
  if (!result.ok) return NextResponse.json({ error: result.error, issue: result.issue }, { status: result.status });
  return NextResponse.json({ token: result.token, url: result.url, emailed: result.emailed });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = await codeOf(params);
  if (!code) return NextResponse.json({ error: "No such class" }, { status: 404 });
  const teacher = await requireClassTeacher(request, code);
  if (!teacher.ok) return teacher.response;
  const body = await request.json().catch(() => ({}));
  const db = getAdminDb();

  if (typeof body.uid === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(body.uid)) {
    const leaving = body.uid === teacher.uid;
    if (!leaving && teacher.role === "coteacher") {
      return NextResponse.json({ error: "Only the class owner can do that" }, { status: 403 });
    }
    if (body.uid === teacher.classData.teacherUid) {
      return NextResponse.json({ error: "The owner can't be removed" }, { status: 400 });
    }
    await db.collection("classes").doc(code).update({
      coTeacherUids: FieldValue.arrayRemove(body.uid),
      [`coTeachers.${body.uid}`]: FieldValue.delete(),
    });
    return NextResponse.json({ ok: true });
  }

  if (isInviteToken(body.token)) {
    if (teacher.role === "coteacher") return NextResponse.json({ error: "Only the class owner can do that" }, { status: 403 });
    const ref = db.collection("classInvites").doc(body.token);
    const snap = await ref.get();
    if (snap.exists && snap.data()?.code === code) await ref.delete();
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Nothing to remove" }, { status: 400 });
}
