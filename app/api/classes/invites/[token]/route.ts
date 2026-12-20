import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireCaller } from "@/lib/server/classAuth";
import { MAX_CO_TEACHERS, classExamNameById, cleanName, isInviteToken, type ClassInvitePreview } from "@/lib/classes";

// A co-teacher invite (made by POST /api/classes/[code]/teachers). GET shows
// what it is for, to anyone holding the link; POST accepts it as the
// signed-in account. The token is the secret: one use, CLASS_INVITE_DAYS long.

const GONE = () => NextResponse.json({ error: "This invite has expired or was already used." }, { status: 410 });

export async function GET(_request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token;
  if (!isInviteToken(token)) return GONE();
  const db = getAdminDb();
  const invite = (await db.collection("classInvites").doc(token).get()).data();
  if (!invite || invite.acceptedBy || invite.expiresAt <= new Date().toISOString()) return GONE();
  const c = (await db.collection("classes").doc(invite.code).get()).data();
  if (!c) return GONE();
  const preview: ClassInvitePreview = {
    className: c.name,
    examName: classExamNameById(c.examId, c.state),
    inviterName: invite.invitedByName ?? c.teacherName,
    school: c.school ?? "",
  };
  return NextResponse.json(preview);
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;
  const token = (await params).token;
  if (!isInviteToken(token)) return GONE();
  const db = getAdminDb();
  const inviteRef = db.collection("classInvites").doc(token);

  const result = await db.runTransaction(async (tx) => {
    const invite = (await tx.get(inviteRef)).data();
    if (!invite) return { gone: true as const };
    const classRef = db.collection("classes").doc(invite.code);
    const c = (await tx.get(classRef)).data();
    // Following your own link again just opens the class.
    if (c && (c.teacherUid === caller.uid || (c.coTeacherUids ?? []).includes(caller.uid))) return { code: invite.code as string };
    if (!c || invite.acceptedBy || invite.expiresAt <= new Date().toISOString()) return { gone: true as const };
    if ((c.coTeacherUids ?? []).length >= MAX_CO_TEACHERS) return { full: true as const };
    const name = cleanName(caller.name) || cleanName(caller.email?.split("@")[0]) || "Co-teacher";
    tx.update(classRef, {
      coTeacherUids: FieldValue.arrayUnion(caller.uid),
      [`coTeachers.${caller.uid}`]: { name, email: caller.email ?? null, addedAt: new Date().toISOString(), invitedEmail: invite.email },
    });
    tx.update(inviteRef, { acceptedBy: caller.uid, acceptedAt: new Date().toISOString() });
    return { code: invite.code as string };
  });

  if ("gone" in result) return GONE();
  if ("full" in result) return NextResponse.json({ issue: "teacherLimit", error: `This class already has ${MAX_CO_TEACHERS} co-teachers.` }, { status: 400 });
  return NextResponse.json({ code: result.code });
}
