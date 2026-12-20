import { schoolProgressEmail } from "@/lib/schoolEmail";
import { recipientEmailLanguage } from "@/lib/server/recipientEmailLanguage";
import { emailLanguageForUser } from "@/lib/emailLanguage";
import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";

import { sendEmail } from "@/lib/resend";
import { requireSchoolAdmin } from "@/lib/server/school-auth";

const TOTAL_SECTIONS = 8;

// ── POST /api/schools/[schoolId]/students/[uid]/progress ──────────────────
// Body: { sectionsCompleted: number, studentName?: string, studentEmail?: string }
// Updates the student's sectionsCompleted in Firestore.
// If sectionsCompleted == TOTAL_SECTIONS and not already notified, sends a
// pass-notification email to the school admin.
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ schoolId: string; uid: string }> }
) {
  const { schoolId, uid } = await params;
  if (!schoolId || !uid) {
    return NextResponse.json({ error: "schoolId and uid required" }, { status: 400 });
  }

  const gate = await requireSchoolAdmin(req, schoolId);
  if (!gate.ok) return gate.response;

  let body: {
    sectionsCompleted?: number;
    studentName?: string;
    studentEmail?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { sectionsCompleted, studentName, studentEmail } = body;

  if (typeof sectionsCompleted !== "number" || sectionsCompleted < 0 || sectionsCompleted > TOTAL_SECTIONS) {
    return NextResponse.json(
      { error: `sectionsCompleted must be a number between 0 and ${TOTAL_SECTIONS}` },
      { status: 400 }
    );
  }

  try {
    const db = getAdminDb();
    const schoolRef = db.collection("school_accounts").doc(schoolId);
    const studentRef = schoolRef.collection("students").doc(uid);

    // Fetch existing student doc + school doc in parallel
    const [studentSnap, schoolSnap] = await Promise.all([
      studentRef.get(),
      schoolRef.get(),
    ]);

    if (!studentSnap.exists) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    if (!schoolSnap.exists) {
      return NextResponse.json({ error: "School not found" }, { status: 404 });
    }

    const studentData = studentSnap.data()!;
    const schoolData = schoolSnap.data()!;

    const prevSections: number = studentData.sectionsCompleted ?? 0;
    const alreadyNotified: boolean = studentData.passNotificationSent === true;
    const today = new Date().toISOString().split("T")[0];

    // Update student doc
    await studentRef.update({
      sectionsCompleted,
      lastActive: today,
      ...(sectionsCompleted === TOTAL_SECTIONS && !alreadyNotified
        ? { passNotificationSent: true, passedAt: today }
        : {}),
    });

    // Send pass notification if just hit 8 sections and not already sent
    let notificationSent = false;
    if (
      sectionsCompleted === TOTAL_SECTIONS &&
      prevSections < TOTAL_SECTIONS &&
      !alreadyNotified
    ) {
      const adminEmail: string = schoolData.adminEmail ?? "";
      const schoolName: string = schoolData.schoolName ?? "";
      const resolvedStudentName: string =
        studentName ?? studentData.name ?? studentData.email?.split("@")[0] ?? "";
      const resolvedStudentEmail: string =
        studentEmail ?? studentData.email ?? "";

      if (adminEmail) {
        // Non-fatal — log failures but don't fail the progress update.
        const lang = await recipientEmailLanguage(adminEmail, emailLanguageForUser(schoolData));
        const result = await sendEmail({
          kind: "transactional",
          to: adminEmail,
          ...schoolProgressEmail(resolvedStudentName, resolvedStudentEmail, schoolName, lang),
        });
        if (result.ok) {
          notificationSent = true;
        } else {
          console.error(
            "[schools progress] Failed to send pass notification:",
            result.error
          );
        }
      }
    }

    return NextResponse.json({
      ok: true,
      sectionsCompleted,
      notificationSent,
    });
  } catch (err) {
    console.error("[schools students progress POST]", err);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}

// ── GET /api/schools/[schoolId]/students/[uid]/progress ───────────────────
// Returns the current sectionsCompleted + passedAt for a student.
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ schoolId: string; uid: string }> }
) {
  const { schoolId, uid } = await params;
  if (!schoolId || !uid) {
    return NextResponse.json({ error: "schoolId and uid required" }, { status: 400 });
  }

  const gate = await requireSchoolAdmin(req, schoolId);
  if (!gate.ok) return gate.response;

  try {
    const db = getAdminDb();
    const studentSnap = await db
      .collection("school_accounts")
      .doc(schoolId)
      .collection("students")
      .doc(uid)
      .get();

    if (!studentSnap.exists) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const data = studentSnap.data()!;
    return NextResponse.json({
      sectionsCompleted: data.sectionsCompleted ?? 0,
      passedAt: data.passedAt ?? null,
      passNotificationSent: data.passNotificationSent ?? false,
    });
  } catch (err) {
    console.error("[schools students progress GET]", err);
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}
