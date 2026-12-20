/**
 * GET /api/community-stats (DMV), or ?exam=cdl (registry).
 * Return IDs and rates only. The viewer's own bank supplies the allowed
 * questions in their selected test language.
 */

import { NextRequest, NextResponse } from "next/server";
import { readExamStats } from "@/lib/server/mostMissed";
import { getAdminDb } from "@/lib/firebase-admin";
import type { ExamCommunityQuestion } from "@/lib/communityStats";

// Rebuilt once a night, so a CDN copy an hour old is as good as fresh.
const CACHE = { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" };

// Older nightly documents contain the question, answer and explanation.
// Project only public fields even while those documents still exist.
function publicRates(questions: ExamCommunityQuestion[] = []) {
  return questions.map(({ questionId, wrong, total, errorRate }) => ({ questionId, wrong, total, errorRate }));
}

export async function GET(req: NextRequest) {
  const exam = req.nextUrl.searchParams.get("exam");

  try {
    if (exam) {
      const data = await readExamStats(exam);
      const stats = data?.exams?.[exam];
      return NextResponse.json(
        { questions: publicRates(stats?.questions), totalUsers: stats?.users ?? 0, updatedAt: data?.updatedAt ?? null },
        { headers: CACHE },
      );
    }
    const snap = await getAdminDb().collection("globalStats").doc("wrongQuestions").get();

    if (!snap.exists) {
      return NextResponse.json({ questions: [], totalUsers: 0, updatedAt: null });
    }

    const data = snap.data()!;

    return NextResponse.json(
      { questions: publicRates(data.questions), totalUsers: data.totalUsers ?? 0, updatedAt: data.updatedAt ?? null },
      { headers: CACHE },
    );
  } catch {
    return NextResponse.json({ error: "Could not load community stats" }, { status: 500 });
  }
}
