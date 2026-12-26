import { PracticeReview } from "@/components/exam/PracticeReview";
import type { Metadata } from "next";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { LandingLanguageLink } from "@/components/v2/LandingLanguageLink";
import { SampleCardsV2 } from "@/components/v2/SampleQuestionsV2";
import { getTigerAsset } from "@/lib/tigerAssets";
import { getExamV2, v2Routes } from "@/lib/v2/registry";
import { translatedLandingQuestions } from "@/lib/v2/spanishLandingQuestions";

const title = "OQRE – Test de mathématiques de 9e année en français 2027";
const description = "Prépare le test de mathématiques de 9e année de l’OQRE en français avec deux tests adaptatifs gratuits et des exercices corrigés.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "fr_CA" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function EqaoFrenchLanding() {
  const { exam, first, sample } = await translatedLandingQuestions(getExamV2("eqao9"), "fr");
  const dashboardHref = v2Routes(exam).dashboard + "?lang=fr";
  return (
    <div data-theme={exam.id} className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50">
      <div className="bg-gradient-to-b from-brand-light to-white dark:to-transparent">
        <LandingLanguageLink examId="eqao9" lang="fr" />
        <div className="mx-auto max-w-4xl px-6 py-12 text-center md:py-20">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{exam.name} 2027</h1>
          <PracticeReview examId={exam.id} lang="fr" />
          <ExamLandingHeroClient lang="fr" dashboardHref={dashboardHref} shortName={exam.shortName}
            subtitle="Deux tests gratuits en français et des exercices corrigés pour les cinq domaines du cours de mathématiques de 9e année en Ontario."
            shots={{ mobile: "/landing/eqao9-mobile.png", desktop: "/landing/eqao9-desktop.png" }}
            tryQuestion={first} tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic: exam.domainLabels[first.category], facts: "#exam-facts" }}
          />
        </div>
      </div>
      <section id="exam-facts" className="mx-auto max-w-3xl space-y-4 px-6 pb-12 leading-relaxed">
        <h2 className="text-2xl font-bold">Comment te préparer au test de l’OQRE ?</h2>
        <p>Chaque test préparatoire comprend deux séances de 25 questions. Au début de chaque séance, réponds à 13 questions de difficulté moyenne. Tes réponses déterminent la difficulté des 12 suivantes.</p>
        <p>Tu peux utiliser la calculatrice et la feuille de formules pendant les deux séances. Pour garder un test inédit, les exercices ne reprennent aucune question du deuxième test.</p>
        <p>{exam.copy.scoreNote}</p>
        <p>Consulte la <a className="underline" href="https://www.eqao.com/foire-aux-questions/faq-test-de-mathematiques-9e-annee/?lang=fr">foire aux questions de l’OQRE</a> pour connaître le déroulement du test officiel.</p>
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
