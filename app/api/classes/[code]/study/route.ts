import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { isClassCode, isMemberId, normalizeClassCode } from "@/lib/classes";
import { studyLanguages } from "@/lib/v2/studyTranslations";

// Guest members use the same proof as progress reports. Keep it out of URLs.
export async function POST(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const code = normalizeClassCode((await params).code);
  const body = await request.json().catch(() => null);
  if (!isClassCode(code) || !isMemberId(body?.memberId) ||
      typeof body.examId !== "string" || !studyLanguages(body.examId).includes("es")) {
    return NextResponse.json({ guidedSpanish: false }, { status: 400 });
  }
  const ref = getAdminDb().collection("classes").doc(code);
  const data = (await ref.get()).data();
  const guidedSpanish = data?.examId === body.examId && data?.guidedSpanish === true &&
    (await ref.collection("members").doc(body.memberId).get()).exists;
  return NextResponse.json({ guidedSpanish });
}
