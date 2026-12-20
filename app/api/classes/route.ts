import { NextRequest, NextResponse } from "next/server";
import { randomInt } from "crypto";
import { getAdminDb } from "@/lib/firebase-admin";
import { requireCaller } from "@/lib/server/classAuth";
import { listTeacherClassDocs } from "@/lib/server/teacherClasses";
import { createClassInvite } from "@/lib/server/classInvites";
import {
  CLASS_CODE_ALPHABET,
  CLASS_CODE_LENGTH,
  MAX_CLASSES_PER_CREATE,
  MAX_CLASSES_PER_TEACHER,
  DMV_EXAM_ID,
  cleanEmail,
  cleanName,
  isDmvState,
  classExamNameById,
  isClassExamId,
  type ClassSummary,
} from "@/lib/classes";

// Instructor classes (lib/classes.ts). POST makes one class, or several at
// once (`classes: [{ name, examId, state?, teacherName?, inviteEmail? }]`
// sharing teacherName and school), for the signed-in teacher. A class's own
// teacherName is the instructor students see when someone else teaches it
// (the creator's name is kept as ownerName), and inviteEmail invites that
// instructor as a co-teacher. GET lists the classes they own and co-teach.

function newCode(): string {
  let code = "";
  for (let i = 0; i < CLASS_CODE_LENGTH; i++) code += CLASS_CODE_ALPHABET[randomInt(CLASS_CODE_ALPHABET.length)];
  return code;
}

interface ClassInput {
  name: string;
  examId: string;
  state: string | null;
  /** Who teaches it, when not the creator. */
  teacherName: string;
  inviteEmail: string;
}

function parseClass(raw: unknown): ClassInput | string {
  const body = (raw ?? {}) as Record<string, unknown>;
  const name = cleanName(body.name);
  if (!name) return "Give each class a name";
  if (!isClassExamId(body.examId)) return "Pick an exam";
  const state = body.examId === DMV_EXAM_ID ? body.state : null;
  if (body.examId === DMV_EXAM_ID && !isDmvState(state)) return "Pick your state";
  const inviteEmail = body.inviteEmail ? cleanEmail(body.inviteEmail) : "";
  if (body.inviteEmail && !inviteEmail) return "Check the teacher's email address";
  return { name, examId: body.examId, state: (state as string | null) ?? null, teacherName: cleanName(body.teacherName), inviteEmail };
}

export async function POST(request: NextRequest) {
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;

  const body = await request.json().catch(() => ({}));
  const teacherName = cleanName(body.teacherName);
  const school = cleanName(body.school);
  const batch = Array.isArray(body.classes);
  const raw: unknown[] = batch ? body.classes : [body];
  if (!raw.length) return NextResponse.json({ error: "Pick an exam" }, { status: 400 });
  if (raw.length > MAX_CLASSES_PER_CREATE) {
    return NextResponse.json({ error: `Up to ${MAX_CLASSES_PER_CREATE} classes at a time` }, { status: 400 });
  }
  const inputs: ClassInput[] = [];
  for (const r of raw) {
    const parsed = parseClass(r);
    if (typeof parsed === "string") {
      return NextResponse.json({ error: !batch && parsed.startsWith("Give each") ? "Give the class a name" : parsed }, { status: 400 });
    }
    inputs.push(parsed);
  }
  if (!teacherName) return NextResponse.json({ error: "Add the name your students know you by" }, { status: 400 });

  const db = getAdminDb();
  const mine = await db.collection("classes").where("teacherUid", "==", caller.uid).count().get();
  if (mine.data().count + inputs.length > MAX_CLASSES_PER_TEACHER) {
    return NextResponse.json({ issue: "classLimit", error: `You can have up to ${MAX_CLASSES_PER_TEACHER} classes` }, { status: 400 });
  }

  const codes: string[] = [];
  const invites: { code: string; email: string; url: string; emailed: boolean }[] = [];
  for (const input of inputs) {
    let made = false;
    // A code is 31^5 (28M) wide; retry the rare collision.
    for (let attempt = 0; attempt < 5 && !made; attempt++) {
      const code = newCode();
      try {
        const doc = {
          code,
          name: input.name,
          examId: input.examId,
          state: input.state,
          teacherUid: caller.uid,
          teacherEmail: caller.email ?? null,
          teacherName: input.teacherName || teacherName,
          ...(input.teacherName && input.teacherName !== teacherName ? { ownerName: teacherName } : {}),
          school,
          createdAt: new Date().toISOString(),
          memberCount: 0,
        };
        await db.collection("classes").doc(code).create(doc);
        codes.push(code);
        made = true;
        if (input.inviteEmail) {
          const invite = await createClassInvite({
            code,
            classData: doc,
            email: input.inviteEmail,
            language: body.language,
            inviterUid: caller.uid,
            inviterName: teacherName,
            replyTo: caller.email ?? undefined,
          });
          if (invite.ok) invites.push({ code, email: input.inviteEmail, url: invite.url, emailed: invite.emailed });
        }
      } catch (error: unknown) {
        if ((error as { code?: number }).code !== 6) throw error; // 6 = ALREADY_EXISTS
      }
    }
    if (!made) {
      return NextResponse.json({ error: "Couldn't make a class code. Try again.", codes }, { status: 500 });
    }
  }
  return NextResponse.json(batch ? { codes, invites } : { code: codes[0] });
}

export async function GET(request: NextRequest) {
  const caller = await requireCaller(request);
  if (!caller.ok) return caller.response;
  const now = new Date().toISOString();
  const [docs, invites] = await Promise.all([
    listTeacherClassDocs(caller.uid),
    getAdminDb().collection("classInvites").where("invitedBy", "==", caller.uid).get(),
  ]);
  // Invites still waiting on an answer, per class, for the "Invite pending" tag.
  const pending: Record<string, number> = {};
  for (const d of invites.docs) {
    const i = d.data();
    if (!i.acceptedBy && i.expiresAt > now) pending[i.code] = (pending[i.code] ?? 0) + 1;
  }
  const classes: ClassSummary[] = docs
    .map(({ data: c, role }) => ({
      code: c.code,
      name: c.name,
      examId: c.examId,
      examName: classExamNameById(c.examId, c.state),
      ...(c.state ? { state: c.state } : {}),
      teacherName: c.teacherName,
      school: c.school ?? "",
      createdAt: c.createdAt,
      memberCount: c.memberCount ?? 0,
      role,
      ...(c.ownerName ? { ownerName: c.ownerName } : {}),
      ...(role === "owner" && pending[c.code] ? { pendingInvites: pending[c.code] } : {}),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ classes });
}
