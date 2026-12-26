import { PracticeReview } from "@/components/exam/PracticeReview";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

export async function koreanCertificationLanding(id: string, topics: string, provider: "Microsoft" | "AWS" | "PMI" | "Snowflake", source: string, realExam?: string) {
  const original = getExamV2(id);
  const { questionCount, timeLimit } = original.sections[0].modules[0];
  const { exam, first, sample } = await translatedLandingQuestions(original, "ko");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=ko";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId={id} lang="ko" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="ko" />
          <ExamLandingHeroClient lang="ko" dashboardHref={dashboardHref} shortName={exam.shortName}
            subtitle={`${topics} 관련 문제를 한국어로 연습하세요. 회원 가입 없이 무료로 시작할 수 있습니다.`}
            shots={{ mobile: `/landing/${id}-mobile.png`, desktop: `/landing/${id}-desktop.png` }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">한국어로 {exam.shortName} 시험을 어떻게 준비하나요?</h2>
        <p>Tigertest 모의고사는 회당 {timeLimit / 60}분에 {questionCount}문항입니다. 제1회는 무료입니다. Premium 회원용 제2회에는 연습 세트에 나오지 않는 문제만 출제됩니다.</p>
        {realExam && <p>{realExam}</p>}
        <p>{exam.copy.scoreNote}</p>
        <p>{exam.shortName} 시험은 한국어로 응시할 수 있습니다. <a className="underline" href={source}>{provider}에서 시험을 예약할 때</a> 응시 언어를 확인하세요. Tigertest에서 선택한 언어는 실제 시험 예약에 영향을 주지 않습니다.</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-6 text-2xl font-bold">예시 문제와 해설</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="정답" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="ko" dashboardHref={dashboardHref} /></div>
    </div>
  );
}
