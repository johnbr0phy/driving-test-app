import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "اختبار Cisco CCST Networking (100-150) التجريبي بالعربية 2027";
const description = "تدرب على أساسيات الشبكات وعناوين IP وأجهزة الشبكة وتشخيص الأعطال بالعربية مع شرح الإجابات. ابدأ مجانا دون إنشاء حساب.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ar_SA" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ArabicLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("ccst"), "ar");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=ar";
  return (
    <div lang="ar" dir="rtl" data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="ccst" lang="ar" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
          <PracticeReview examId={exam.id} lang="ar" />
          <ExamLandingHeroClient lang="ar" dashboardHref={dashboardHref} shortName="Cisco CCST Networking (100-150)"
            subtitle={description}
            shots={{ mobile: "/landing/ccst-mobile.png", desktop: "/landing/ccst-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">كيف تستعد لاختبار <bdi>Cisco CCST Networking (100-150)</bdi> بالعربية؟</h2>
        <p>يضم كل اختبار تجريبي على Tigertest 45 سؤالا في 50 دقيقة. الاختبار الأول مجاني. أما الثاني فمتاح لمشتركي Premium وتبقى أسئلته خارج التمارين لتختبر مستواك بأسئلة جديدة.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>تتيح شركة Cisco اختبار <bdi>Cisco CCST Networking (100-150)</bdi> باللغة العربية. تأكد من اختيار العربية عند <a className="underline" href="https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-networking.html">التسجيل لدى Cisco</a>. لا يغير اختيارك هنا لغة الاختبار الرسمي.</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-6 text-2xl font-bold">نماذج أسئلة مع شرح الإجابات</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="الإجابة" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="ar" dashboardHref={dashboardHref} /></div>
    </div>
  );
}
