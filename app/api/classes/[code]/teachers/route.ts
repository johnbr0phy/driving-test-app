import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireClassTeacher } from "@/lib/server/classAuth";
import { sendEmail } from "@/lib/resend";
import { classInviteEmail, classInviteSubject } from "@/lib/email-templates";
import { SITE_URL } from "@/lib/siteUrl";
import {
  CLASS_INVITE_DAYS,
  MAX_CO_TEACHERS,
  classExamNameById,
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

/** Invites one class may send in a day, so the form can't be used to spam. */
const INVITES_PER_DAY = 20;

async function codeOf(params: Promise<{ code: string }>) {
  const code = normalizeClassCode((await params).code);
  return isClassCode(code) ? code : null;
}

function inviteUrl(token: string) {
  return `${SITE_URL}/teach/invite/${token}`;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = await codeOf(params);
  if (!code) return NextResponse.json({ error: "No such class" }, { status: 404 });
  const teacher = await requireClassTeacher(request, code);
  if (!teacher.ok) return teacher.response;
  const c = teacher.classData;
  const coTeachers = (c.coTeachers ?? {}) as Record<string, { name?: string; email?: string | null }>;
  const teachers: ClassTeacher[] = [
    { uid: c.teacherUid, name: c.teacherName, email: c.teacherEmail ?? null, role: "owner" },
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
  if (email === String(c.teacherEmail ?? "").toLowerCase()) {
    return NextResponse.json({ error: "That's the class owner's own email" }, { status: 400 });
  }
  if (((c.coTeacherUids ?? []) as string[]).length >= MAX_CO_TEACHERS) {
    return NextResponse.json({ error: `A class can have up to ${MAX_CO_TEACHERS} co-teachers` }, { status: 400 });
  }
  const db = getAdminDb();
  const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const recent = (await db.collection("classInvites").where("code", "==", code).get()).docs.filter((d) => d.data().createdAt > dayAgo);
  if (recent.length >= INVITES_PER_DAY) {
    return NextResponse.json({ error: "Too many invites today. Try again tomorrow." }, { status: 429 });
  }

  const token = randomBytes(16).toString("hex");
  const now = new Date();
  const inviterName = c.teacherName || owner.name || "Your colleague";
  await db.collection("classInvites").doc(token).create({
    token,
    code,
    email,
    invitedBy: owner.uid,
    invitedByName: inviterName,
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + CLASS_INVITE_DAYS * 24 * 60 * 60 * 1000).toISOString(),
  });

  const url = inviteUrl(token);
  const content = { inviterName, className: c.name, examName: classExamNameById(c.examId, c.state), school: c.school ?? "", url };
  const sent = await sendEmail({
    to: email,
    subject: classInviteSubject(content),
    html: classInviteEmail(content),
    replyTo: owner.email ?? undefined,
    idempotencyKey: `class-invite-${token}`,
    kind: "transactional",
  });
  if (!sent.ok) console.error("[class-invite] email not sent:", sent.error);
  return NextResponse.json({ token, url, emailed: sent.ok });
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
