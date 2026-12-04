import { classExamInfo, type ClassOverviewStats } from "@/lib/classes";
import type { MemberDoc } from "@/lib/server/classReport";

// The /teach overview's numbers for one class: students, active this week,
// accuracy and the weakest topic. Pure, so it can be tested on stored shapes.

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** A topic needs this many class answers before it can be called weakest. */
export const OVERVIEW_TOPIC_MIN_ANSWERS = 10;

export function classOverviewStats(
  code: string,
  c: FirebaseFirestore.DocumentData,
  members: Pick<MemberDoc, "lastActive" | "answered" | "correct" | "byCategory" | "tests">[],
  now = Date.now(),
): ClassOverviewStats {
  const weekAgo = now - WEEK_MS;
  const topics: Record<string, { a: number; c: number }> = {};
  let answered = 0;
  let correct = 0;
  let activeThisWeek = 0;
  for (const m of members) {
    answered += m.answered ?? 0;
    correct += m.correct ?? 0;
    const practiced = (m.answered ?? 0) > 0 || Object.keys(m.tests ?? {}).length > 0;
    if (practiced && m.lastActive && Date.parse(m.lastActive) >= weekAgo) activeThisWeek++;
    for (const [k, v] of Object.entries(m.byCategory ?? {})) {
      topics[k] = topics[k] ?? { a: 0, c: 0 };
      topics[k].a += v.a ?? 0;
      topics[k].c += v.c ?? 0;
    }
  }
  const weakest = Object.entries(topics)
    .filter(([, v]) => v.a >= OVERVIEW_TOPIC_MIN_ANSWERS && v.c < v.a)
    .sort(([, x], [, y]) => x.c / x.a - y.c / y.a)[0];
  const exam = classExamInfo(c.examId, c.state);
  return {
    code,
    memberCount: members.length,
    activeThisWeek,
    answered,
    correct,
    weakestTopic: weakest ? exam?.topicLabel(weakest[0]) ?? weakest[0] : null,
  };
}
