import { classInviteCopy, inviteAuthor } from "./classInviteCopy";
import { randomBytes } from "crypto";
import { getAdminDb } from "@/lib/firebase-admin";
import { sendEmail } from "@/lib/resend";
import { classInviteEmail, classInviteSubject } from "@/lib/email-templates";
import { SITE_URL } from "@/lib/siteUrl";
import { CLASS_INVITE_DAYS, MAX_CO_TEACHERS, classExamNameById } from "@/lib/classes";

// One co-teacher invite: a classInvites/{token} doc and the email with its
// link. Shared by the class page's Teachers card and /teach/new, which can
// invite each class's instructor as the classes are made.

/** Invites one class may send in a day, so the form can't be used to spam. */
export const INVITES_PER_DAY = 20;

/** The class owner's own name: `ownerName` when the class is taught by someone else. */
export function classOwnerName(c: FirebaseFirestore.DocumentData): string {
  return c.ownerName || c.teacherName || "";
}

export type InviteResult = { ok: true; token: string; url: string; emailed: boolean } | { ok: false; error: string; status: number; issue?: "ownerEmail" | "teacherLimit" };

export async function createClassInvite(opts: {
  code: string;
  classData: FirebaseFirestore.DocumentData;
  /** Already cleaned with cleanEmail(). */
  email: string;
  inviterUid: string;
  inviterName: string;
  replyTo?: string;
  language?: unknown;
}): Promise<InviteResult> {
  const { code, classData: c, email } = opts;
  if (email === String(c.teacherEmail ?? "").toLowerCase()) {
    return { ok: false, issue: "ownerEmail", error: "That's the class owner's own email", status: 400 };
  }
  if (((c.coTeacherUids ?? []) as string[]).length >= MAX_CO_TEACHERS) {
    return { ok: false, issue: "teacherLimit", error: `A class can have up to ${MAX_CO_TEACHERS} co-teachers`, status: 400 };
  }
  const db = getAdminDb();
  const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const recent = (await db.collection("classInvites").where("code", "==", code).get()).docs.filter((d) => d.data().createdAt > dayAgo);
  if (recent.length >= INVITES_PER_DAY) return { ok: false, error: "Too many invites today. Try again tomorrow.", status: 429 };

  const token = randomBytes(16).toString("hex");
  const now = new Date();
  const inviterName = inviteAuthor(opts.language, opts.inviterName);
  await db.collection("classInvites").doc(token).create({
    token,
    code,
    email,
    invitedBy: opts.inviterUid,
    invitedByName: inviterName,
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + CLASS_INVITE_DAYS * 24 * 60 * 60 * 1000).toISOString(),
  });

  const url = `${SITE_URL}/teach/invite/${token}`;
  const translation = classInviteCopy(opts.language, inviterName, c.name);
  const content = {
    translation, inviterName, className: c.name,
    examName: classExamNameById(c.examId, c.state, translation?.language),
    school: c.school ?? "", url,
  };
  const sent = await sendEmail({
    to: email,
    subject: classInviteSubject(content),
    html: classInviteEmail(content),
    replyTo: opts.replyTo,
    idempotencyKey: `class-invite-${token}`,
    kind: "transactional",
  });
  if (!sent.ok) console.error("[class-invite] email not sent:", sent.error);
  return { ok: true, token, url, emailed: sent.ok };
}
