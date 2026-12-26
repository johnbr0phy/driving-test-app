import { PracticeReview } from "@/components/exam/PracticeReview";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const providers = {
  az900: "Microsoft", sc900: "Microsoft", ai901: "Microsoft",
  aws: "AWS", awsaif: "AWS", awssap: "AWS",
  capm: "PMI", pmp: "PMI", pmiacp: "PMI",
  cism: "ISACA",
  itil: "PeopleCert",
  prince2: "PeopleCert",
} as const;

// Each of these banks keeps its second mock out of drills and reserves it for Premium.
export async function chineseFundamentalsLanding(id: keyof typeof providers, topics: string, registration: string) {
  const provider = providers[id];
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2(id), "zh");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=zh";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId={id} lang="zh" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="zh" />
          <ExamLandingHeroClient lang="zh" dashboardHref={dashboardHref} shortName={exam.shortName}
            subtitle={`用简体中文练习${topics}。无需注册，即可免费参加第一套模拟考试。`}
            shots={{ mobile: `/landing/${id}-mobile.png`, desktop: `/landing/${id}-desktop.png` }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">如何用简体中文备考 {exam.shortName}？</h2>
        <p>Tigertest 每套模拟试卷有 {exam.sections[0].modules[0].questionCount} 道题，限时 {exam.testLength}。第一套免费。第二套仅供 Premium 会员使用，其中的题目不会出现在专项练习中。</p>
        <p>{exam.copy.scoreNote}</p>
        <p>{provider} 提供{provider === "PeopleCert" ? "中文版" : "简体中文版"} {exam.shortName} 考试。请在<a className="underline" href={registration}>官网报名</a>时确认考试语言。在 Tigertest 上选择练习语言不会更改报名信息。</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-6 text-2xl font-bold">例题与解析</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="答案" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="zh" dashboardHref={dashboardHref} /></div>
    </div>
  );
}
