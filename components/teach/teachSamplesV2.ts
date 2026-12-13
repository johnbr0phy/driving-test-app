import { pickSampleQuestionsV2 } from "@/components/v2/SampleQuestionsV2";
import { TEACH_SAMPLE_COUNT } from "@/components/teach/teachSamples";
import { getBank } from "@/lib/v2/bank";
import { isPrintable, topicQuestionsV2 } from "@/lib/v2/printable";
import { examTopicsV2, hasTopicPagesV2 } from "@/lib/v2/topicPages";
import { heldOutTests } from "@/lib/v2/training";
import type { ExamV2Config, QuestionV2 } from "@/lib/v2/types";

/**
 * The v2 twin of pickTeachSamples (teachSamples.ts): one stand-alone question
 * per domain, the middle one by id, never a held-out test's, the landing's
 * samples or a topic page's questions.
 */
export function pickTeachSamplesV2(exam: ExamV2Config, count = TEACH_SAMPLE_COUNT): QuestionV2[] {
  const shown = new Set(pickSampleQuestionsV2(exam.id, Number.MAX_SAFE_INTEGER).map((q) => q.id));
  if (hasTopicPagesV2(exam.id)) for (const t of examTopicsV2(exam)) for (const q of topicQuestionsV2(exam.id, t)) shown.add(q.id);
  const heldOut = heldOutTests(exam);
  const byDomain = new Map<string, QuestionV2[]>();
  const usable = getBank(exam.id)
    .questions.filter((q) => !heldOut.includes(q.test) && !shown.has(q.id) && isPrintable(exam.id, q, "alone"))
    .sort((a, b) => a.id.localeCompare(b.id));
  for (const q of usable) byDomain.set(q.domain, [...(byDomain.get(q.domain) ?? []), q]);
  return [...byDomain.values()].map((list) => list[Math.floor(list.length / 2)]).slice(0, count);
}
