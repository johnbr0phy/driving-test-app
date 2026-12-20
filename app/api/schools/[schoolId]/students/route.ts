import { isLanguage } from "@/i18n";
import { LANG_COOKIE } from "@/lib/homeLanguages";
import { schoolInviteEmail } from "@/lib/schoolEmail";
import { recipientEmailLanguage } from "@/lib/server/recipientEmailLanguage";
import { emailLanguageForUser } from "@/lib/emailLanguage";
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import type { SchoolStudent } from "@/lib/school-types";

import { sendEmail } from "@/lib/resend";
import { requireSchoolAdmin } from "@/lib/server/school-auth";

// ── GET /api/schools/[schoolId]/students ──────────────────────────────────
// Returns all students (active + inactive) for the given school account.
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ schoolId: string }> }
) {
  const { schoolId } = await params;
  if (!schoolId) {
    return NextResponse.json({ error: "schoolId required" }, { status: 400 });
  }

  const gate = await requireSchoolAdmin(req, schoolId);
  if (!gate.ok) return gate.response;

  try {
    const db = getAdminDb();
    const snap = await db
      .collection("school_accounts")
      .doc(schoolId)
      .collection("students")
      .orderBy("createdAt", "asc")
      .get();

    const students: SchoolStudent[] = snap.docs.map((doc) => {
      const d = doc.data();
      return {
        uid: doc.id,
        name: d.name ?? d.email.split("@")[0],
        email: d.email,
        testsTaken: d.sectionsCompleted ?? 0,
        lastActive: d.lastActive ?? d.createdAt ?? new Date().toISOString().split("T")[0],
        active: d.active ?? true,
      };
    });

    return NextResponse.json({ students });
  } catch (err) {
    console.error("[schools students GET]", err);
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}

// ── POST /api/schools/[schoolId]/students ─────────────────────────────────
// Body: { emails: string[] }  — adds new students, writes to Firestore, sends invite emails.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ schoolId: string }> }
) {
  const { schoolId } = await params;
  if (!schoolId) {
    return NextResponse.json({ error: "schoolId required" }, { status: 400 });
  }

  const gate = await requireSchoolAdmin(req, schoolId);
  if (!gate.ok) return gate.response;

  let body: { emails?: string[]; language?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const MAX_BULK_INVITE = 50;
  const rawEmails = (body.emails ?? [])
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes("@"));

  if (!rawEmails.length) {
    return NextResponse.json({ error: "No valid emails provided" }, { status: 400 });
  }

  if (rawEmails.length > MAX_BULK_INVITE) {
    return NextResponse.json(
      { error: `Too many emails — max ${MAX_BULK_INVITE} per batch. Got ${rawEmails.length}.` },
      { status: 400 }
    );
  }

  const emails = rawEmails;

  try {
    const db = getAdminDb();
    const schoolRef = db.collection("school_accounts").doc(schoolId);
    const studentsRef = schoolRef.collection("students");

    // Fetch school name for the invite email
    const schoolDoc = await schoolRef.get();
    const schoolName = schoolDoc.data()?.schoolName ?? "";

    // Fetch existing active emails to check duplicates
    const existing = await studentsRef.where("active", "==", true).get();
    const activeEmails = new Set(existing.docs.map((d) => d.data().email?.toLowerCase()));

    const newEmails = emails.filter((e) => !activeEmails.has(e));
    if (!newEmails.length) {
      return NextResponse.json({ added: 0, skipped: emails.length, emailsSent: 0 });
    }

    // Write to Firestore
    const today = new Date().toISOString().split("T")[0];
    const batch = db.batch();

    for (const email of newEmails) {
      const ref = studentsRef.doc(); // auto-id
      batch.set(ref, {
        email,
        name: email.split("@")[0],
        sectionsCompleted: 0,
        active: true,
        createdAt: today,
        lastActive: today,
        inviteStatus: "invited",
        invitedAt: today,
      });
    }

    await batch.commit();

    // Send invite emails (fire-and-forget per email, collect results)
    const requested = body.language ?? req.cookies.get(LANG_COOKIE)?.value;
    const fallback = isLanguage(requested) ? requested : emailLanguageForUser(schoolDoc.data());
    const emailResults = await Promise.all(
      newEmails.map(async (email) => {
        const lang = await recipientEmailLanguage(email, fallback);
        return sendEmail({
          kind: "transactional",
          to: email,
          ...schoolInviteEmail(schoolName, lang),
        });
      })
    );

    // sendEmail() reports Resend's own rejections, which a resolved promise
    // used to hide — a quota-blocked invite counted as "sent".
    const emailsSent = emailResults.filter((r) => r.ok).length;
    const emailsFailed = emailResults.filter((r) => !r.ok).length;

    if (emailsFailed > 0) {
      console.warn(`[school invite] ${emailsFailed}/${newEmails.length} emails failed to send for school ${schoolId}`);
    }

    return NextResponse.json({
      added: newEmails.length,
      skipped: emails.length - newEmails.length,
      emailsSent,
    });
  } catch (err) {
    console.error("[schools students POST]", err);
    return NextResponse.json({ error: "Failed to add students" }, { status: 500 });
  }
}
