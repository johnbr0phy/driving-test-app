import { PracticeReview } from "@/components/exam/PracticeReview";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { RichTextStatic } from "@/components/v2/richTextNodes";
import { TopicTryCard, type TryRichNodes } from "@/components/exam/LandingTryQuestion";
import { pickLandingTryQuestion, type LandingTryQuestion, type TryTopic } from "@/lib/landingTryQuestion";
import { examBaseLanguage, getExamById, getExamByPath, localizeExam } from "@/lib/exams";
import { getExamV2, getExamV2ByPath } from "@/lib/v2/registry";
import { getTigerAsset } from "@/lib/tigerAssets";
import type { TestLanguage } from "@/i18n";
import { stateLandingFamily } from "@/lib/landingState";
import { buildStateOpeners } from "@/lib/server/landingStateOpeners";
import type { ComponentProps } from "react";

async function StateLandingHero(props: ComponentProps<typeof ExamLandingHeroClient> & { familyId: string; language: TestLanguage }) {
  const { familyId, language, ...hero } = props;
  const stateOpeners = await buildStateOpeners(familyId, language);
  return <ExamLandingHeroClient {...hero} stateOpeners={stateOpeners} />;
}

export { ExamLandingCTA } from "@/components/exam/ExamLandingHeroClient";

// Server half of the exam landing hero: picks the playable "Try one now"
// question from the bank the page imported (none if it imported no bank),
// then renders the client hero (components/exam/ExamLandingHeroClient.tsx).
// A rich v2 question (bold, KaTeX, a passage) is drawn here, on the server,
// so KaTeX never ships to the browser; its CSS comes from the page's
// SampleQuestionsV2, which every v2 landing renders.
export function ExamLandingHero({
  tryQuestion = true,
  tryFrom,
  ...props
}: {
  dashboardHref: string;
  subtitle: string;
  shortName: string;
  shots: { mobile: string; desktop: string };
  lang?: TestLanguage;
  /** False where set 1 is not the right place to land (state versions). */
  tryQuestion?: boolean;
  /** A state version: its exam id (its URL resolves to the family) and its state, so the try card asks about that state's law. */
  tryFrom?: { examId: string; mention: string };
}) {
  const q = tryQuestion ? pickLandingTryQuestion(props.dashboardHref, props.lang, tryFrom) : null;
  const family = stateLandingFamily(q?.examId);
  const hero = {
    ...props,
    tryQuestion: q,
    tryRich: tryRichNodes(q),
    first: q ? {
      mascot: getTigerAsset(q.examId, 3),
      topic: questionTopic(q, props.lang),
      facts: tryFrom ? "#state-facts" : "#exam-facts",
    } : undefined,
  };
  const content = family
    ? <StateLandingHero key={props.dashboardHref} {...hero} familyId={family.id} language={props.lang ?? examBaseLanguage(family)} />
    : <ExamLandingHeroClient key={props.dashboardHref} {...hero} />;
  const id = tryFrom?.examId ?? q?.examId ?? getExamByPath(props.dashboardHref)?.id ?? getExamV2ByPath(props.dashboardHref)?.id;
  const review = PracticeReview({ examId: id, lang: props.lang });
  return review ? <>{review}{content}</> : content;
}

// Keep the badge to one short, localized topic. Never use an internal key.
function questionTopic(q: LandingTryQuestion, lang: TestLanguage = "en") {
  const exam = getExamById(q.examId);
  const label = q.v2 ? getExamV2(q.examId).domainLabels[q.category]
    : exam && localizeExam(exam, lang).categoryLabels[q.category];
  if (!label || label.length > 26 || q.options.some(o => o.toLowerCase() === label.toLowerCase())) return;
  return label;
}

/** Topic pages keep their printed samples even when there is no matching free step. */
export function TopicTryQuestion({ dashboardHref, topic }: { dashboardHref: string; topic: TryTopic }) {
  const q = pickLandingTryQuestion(dashboardHref, "en", { topic });
  return q ? <TopicTryCard key={q.questionId} q={q} rich={tryRichNodes(q)} /> : null;
}

export function tryRichNodes(q: LandingTryQuestion | null): TryRichNodes | undefined {
  return q?.rich
    ? {
        stem: <RichTextStatic text={q.stem} />,
        options: q.options.map((o, i) => <RichTextStatic key={i} text={o} />),
        explanation: <RichTextStatic text={q.explanation} />,
        passage: q.passage ? (
          <>
            {q.passage.title && <RichTextStatic text={q.passage.title} className="font-semibold mb-2" />}
            <RichTextStatic text={q.passage.text} />
          </>
        ) : undefined,
      }
    : undefined;
}
