import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "Examen blanc ITIL 4 Foundation en français 2027";
const description = "Préparez l’examen ITIL 4 Foundation en français avec des questions sur la gestion des services, les principes directeurs et les pratiques ITIL 4. Commencez gratuitement.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "fr_FR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ITILFrenchLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("itil"), "fr");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=fr";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="itil" lang="fr" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="fr" />
          <ExamLandingHeroClient lang="fr" dashboardHref={dashboardHref} shortName="ITIL 4 Foundation"
            subtitle="Entraînez-vous en français sur la gestion des services, les principes directeurs et les pratiques ITIL 4. Gratuit pour commencer, sans compte."
            shots={{ mobile: "/landing/itil-mobile.png", desktop: "/landing/itil-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Comment préparer l’examen ITIL 4 Foundation en français ?</h2>
        <p>Sur Tigertest, chaque examen blanc comporte 40 questions en 60 minutes. Le premier est gratuit. Le deuxième, réservé aux membres Premium, utilise des questions que vous ne verrez pas dans les exercices.</p>
        <p>Les exercices portent sur ITIL 4 Foundation. PeopleCert prévoit de retirer les modules ITIL 4 le 31 décembre 2027. Vérifiez la version de votre examen avant de réviser, car le programme ITIL (Version 5) est différent.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>PeopleCert propose l’examen ITIL 4 Foundation en français. Vérifiez la langue choisie lors de votre <a className="underline" href="https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565">inscription chez PeopleCert</a>. Le choix de langue sur Tigertest ne modifie pas votre inscription.</p>
        <p className="text-sm">{exam.copy.sourceLine}</p>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-6 text-2xl font-bold">Exemples de questions corrigées</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="Réponse" />
      </section>
      <div className="pb-16 text-center"><ExamLandingCTA lang="fr" dashboardHref={dashboardHref} /></div>
    </div>
  );
}
