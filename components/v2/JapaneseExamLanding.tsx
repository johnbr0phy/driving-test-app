import { PracticeReview } from "@/components/exam/PracticeReview";
import { SITE_URL } from "@/lib/siteUrl";
import { japaneseV2Path } from "@/lib/v2/japaneseLandings";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2, quizJsonLdV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

export async function japaneseExamLanding({ id, code, topics, source, owner, count }: {
  id: string; code: string; topics: string; source: string; owner: string; count: number;
}) {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2(id), "ja");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=ja";
  const native = getExamV2(id).language === "ja";
  const url = SITE_URL + (native ? exam.landingPath : japaneseV2Path(id));
  const quiz = {
    "@context": "https://schema.org",
    ...quizJsonLdV2(id, url, "sample-questions", code + "の例題", sample),
    about: exam.name,
    inLanguage: "ja-JP",
  };
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quiz).replace(/</g, "\\u003c") }} />
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        {!native && <LandingLanguageLink examId={id} lang="ja" />}
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="ja" />
          <ExamLandingHeroClient lang="ja" dashboardHref={dashboardHref} shortName={code}
            subtitle={`${topics}を日本語で練習しましょう。登録不要で無料で始められます。`}
            shots={{ mobile: `/landing/${id}-mobile.png`, desktop: `/landing/${id}-desktop.png` }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">{code}の模擬試験の進め方</h2>
        <p>Tigertestの模擬試験は1回{count}問で、制限時間は{exam.testLength}です。{native ? "第1回と第2回は無料です。Premiumの第3回と第4回には、分野別練習に出てこない問題を使っています。" : "第1回は無料です。Premiumで受けられる第2回には、分野別練習に出てこない問題を使っています。"}</p>
        <p>{exam.copy.scoreNote}</p>
        <p><a className="underline" href={source}>{owner}の試験案内</a>{native ? "で出題範囲と合格基準をご確認ください。普通仮免許の学科試験は文章の正誤を判断する形式で、本免許のようなイラスト問題はありません。" : `によると、${code}は日本語で受験できます。予約時に試験言語をご確認ください。`}</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 id="sample-questions" className="mb-6 text-2xl font-bold">解説付きの例題</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="正解" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="ja" dashboardHref={dashboardHref} /></div>
    </div>
  );
}
