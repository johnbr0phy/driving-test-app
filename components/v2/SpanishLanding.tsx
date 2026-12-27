import { PracticeReview } from "@/components/exam/PracticeReview";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ExamLandingCTA, tryRichNodes } from "@/components/exam/ExamLandingHero";
import { ExamLandingHeroClient } from "@/components/exam/ExamLandingHeroClient";
import { EXAM_FACTS } from "@/lib/examFacts";
import { examOffers } from "@/lib/examSeo";
import { isHeld } from "@/lib/indexHold";
import { landingUpdatedAt } from "@/lib/landingDates";
import { SITE_URL } from "@/lib/siteUrl";
import { landingIn, relatedTests } from "@/lib/testCatalog";
import { getTigerAsset } from "@/lib/tigerAssets";
import { hasSpanishV2 } from "@/lib/v2/languages";
import { v2Routes } from "@/lib/v2/registry";
import { SPANISH_LANDING_CONTENT } from "@/lib/v2/spanishLandingContent";
import { spanishLandingQuestions } from "@/lib/v2/spanishLandingQuestions";
import { spanishV2Path } from "@/lib/v2/spanishLandings";
import { studyLanguages } from "@/lib/v2/studyTranslations";
import type { ExamV2Config } from "@/lib/v2/types";
import { LandingLanguageLink } from "./LandingLanguageLink";
import { SampleCardsV2, quizJsonLdV2 } from "./SampleQuestionsV2";

export function spanishLandingInfo(exam: ExamV2Config) {
  const copy = SPANISH_LANDING_CONTENT[exam.id];
  const path = spanishV2Path(exam);
  if (!path || !copy) throw new Error("Missing Spanish landing for " + exam.id);
  const title = "Examen de práctica de " + copy.name + " en español 2027";
  const description = copy.intro + " Resuelve preguntas de " + copy.name + " con explicaciones en español. Empieza gratis, sin cuenta.";
  return { ...copy, title, description, path, url: SITE_URL + path };
}

function practiceFormat(exam: ExamV2Config) {
  const modules = exam.sections
    .filter(section => exam.id !== "mapgrowth" || section.key !== "language")
    .flatMap(section => section.modules);
  const count = modules.reduce((sum, m) => sum + m.questionCount, 0);
  const minutes = Math.round(modules.reduce((sum, m) => sum + m.timeLimit, 0) / 60);
  if (exam.id === "mapgrowth") {
    return "Cada simulacro incluye " + count + " preguntas en español de matemáticas y lectura, sin límite de tiempo. La sección adicional de uso del idioma está en inglés.";
  }
  return "Cada simulacro tiene " + count + " preguntas y " + minutes + " minutos para responderlas. Al terminar, revisa tus respuestas y lee las explicaciones.";
}

function spanishOffers(id: string, free: string) {
  const offers = examOffers(id);
  const translateFree = { name: "Práctica gratuita", description: free };
  if (!Array.isArray(offers)) return { ...offers, ...translateFree };
  return [
    { ...offers[0], ...translateFree },
    { ...offers[1], description: "Un solo pago, sin suscripción. Incluye los demás ejercicios, simulacros y estadísticas completas." },
  ];
}

export async function SpanishLanding({ original }: { original: ExamV2Config }) {
  const { exam, first, sample } = await spanishLandingQuestions(original);
  const { name, title, url, intro, description, format, example, source } = spanishLandingInfo(exam);
  const routes = v2Routes(exam);
  const dashboardHref = routes.dashboard + "?lang=es";
  const freeDrills = exam.drills.filter(d => !exam.premium?.lockedDrills.includes(d.key) && !(exam.id === "mapgrowth" && d.section === "language"));
  const free = exam.premium
    ? "El primer simulacro y " + freeDrills.length + " series de ejercicios son gratis y no requieren cuenta. El segundo simulacro y las demás series se desbloquean con Tigertest Premium."
    : "Los dos simulacros y todos los ejercicios son gratis. Puedes empezar sin crear una cuenta.";
  const faq = [
    { q: "¿Qué puedo practicar gratis?", a: free },
    { q: "¿Cuánto dura un simulacro de " + name + " en Tigertest?", a: practiceFormat(exam) },
    ...(studyLanguages(exam.id).includes("es") ? [{
      q: "¿Puedo consultar las preguntas en ambos idiomas?",
      a: "Desde esta página, tanto los ejercicios como los simulacros se abren en español. Para estudiar en inglés con ayuda en español, abre la página en inglés y activa la traducción en los ejercicios por tema.",
    }] : []),
    {
      q: "¿Son preguntas oficiales de " + name + "?",
      a: "Son preguntas originales de Tigertest para practicar. El resultado sirve para identificar temas que conviene repasar y no equivale a una calificación oficial.",
    },
  ];
  const related = relatedTests(exam.id, 32)
    .filter(t => hasSpanishV2(t.id) && !isHeld(landingIn(t, "es")))
    .slice(0, 3);
  const sourceUrl = source ?? EXAM_FACTS[exam.id].source?.url;
  const sampleTitle = "Preguntas de " + name + " con respuestas explicadas";
  const badge = exam.domainLabels[first.category];
  const topic = badge?.length <= 26 && !first.options.some(o => o.toLowerCase() === badge.toLowerCase()) ? badge : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, inLanguage: "es",
        dateModified: landingUpdatedAt(exam.id), isPartOf: { "@id": SITE_URL + "/#website" },
        mainEntity: { "@id": url + "#app" },
      },
      {
        "@type": "WebApplication", "@id": url + "#app", url, name: title, description, inLanguage: "es",
        applicationCategory: "EducationalApplication", operatingSystem: "Any", offers: spanishOffers(exam.id, free),
        publisher: { "@id": SITE_URL + "/#organization" },
      },
      {
        "@type": "FAQPage", inLanguage: "es",
        mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      { ...quizJsonLdV2(exam.id, url, "sample-questions", sampleTitle, sample), inLanguage: "es", about: name },
    ],
  };

  return (
    <div data-theme={exam.id} lang="es" className="flex-1 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-50 [overflow-wrap:anywhere]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />
        <LandingLanguageLink examId={exam.id} lang="es" />
        <div className="relative max-w-4xl mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-balance">{title}</h1>
          <PracticeReview examId={exam.id} lang="es" />
          <ExamLandingHeroClient
            key={exam.id}
            lang="es"
            dashboardHref={dashboardHref}
            shortName={name}
            subtitle={intro + " Empieza gratis, sin cuenta."}
            shots={{ mobile: "/landing/" + exam.id + "-mobile.png", desktop: "/landing/" + exam.id + "-desktop.png" }}
            tryQuestion={first}
            tryRich={tryRichNodes(first)}
            first={{ mascot: getTigerAsset(exam.id, 3), topic, facts: "#exam-facts" }}
          />
        </div>
      </div>

      <section id="exam-facts" aria-labelledby="format" className="max-w-3xl mx-auto px-6 pb-12 scroll-mt-24">
        <h2 id="format" className="text-3xl font-bold mb-4">¿Cómo es el examen de {name}?</h2>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-200">{format}</p>
        {sourceUrl && (
          <a className="inline-flex items-center gap-2 mt-4 text-sm font-semibold underline underline-offset-4" href={sourceUrl}>
            Consulta la guía oficial de {name}<ExternalLink size={15} aria-hidden />
          </a>
        )}
      </section>

      <section id="how-it-works" aria-labelledby="practice" className="bg-gray-50 dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
          <h2 id="practice" className="text-3xl font-bold mb-4">Practica por tema</h2>
          <p className="text-gray-700 dark:text-gray-200">{free}</p>
          <div className="grid gap-3 sm:grid-cols-2 my-6">
            {freeDrills.map(drill => (
              <Link key={drill.key} href={routes.drillQuestions(drill.key) + "&lang=es"} prefetch={false}
                className="flex items-center justify-between gap-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-5 py-4 font-semibold hover:underline">
                {drill.name}<ArrowRight className="shrink-0" size={18} aria-hidden />
              </Link>
            ))}
          </div>
          <h3 className="text-xl font-bold mb-2 mt-8">Un ejemplo para repasar</h3>
          <p className="text-gray-700 dark:text-gray-200 leading-relaxed">{example}</p>
        </div>
      </section>

      <section aria-labelledby="sample-questions" className="max-w-3xl mx-auto px-6 py-14 md:py-20">
        <h2 id="sample-questions" className="text-3xl font-bold mb-8">{sampleTitle}</h2>
        <SampleCardsV2 examId={exam.id} sample={sample} answerLabel="Respuesta" />
      </section>

      <section aria-labelledby="faq" className="max-w-3xl mx-auto px-6 pb-16">
        <h2 id="faq" className="text-3xl font-bold mb-6">Preguntas frecuentes</h2>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {faq.map(({ q, a }) => (
            <details key={q} className="py-4">
              <summary className="cursor-pointer font-semibold text-lg">{q}</summary>
              <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-200">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <nav aria-labelledby="related-tests" className="max-w-3xl mx-auto px-6 pb-14 text-center">
          <h2 id="related-tests" className="text-2xl font-bold mb-6">Otros exámenes de práctica en español</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {related.map(test => (
              <li key={test.id}>
                <Link prefetch={false} href={landingIn(test, "es")}
                  className="inline-flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 font-semibold hover:underline">
                  {SPANISH_LANDING_CONTENT[test.id].name}<ArrowRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="bg-gradient-to-t from-brand-light to-white dark:to-transparent text-center px-6 py-14 md:py-20">
        <h2 className="text-3xl font-bold mb-4">Practica para el examen de {name}</h2>
        <p className="mb-7 text-gray-700 dark:text-gray-200">Empieza gratis, sin crear una cuenta.</p>
        <ExamLandingCTA lang="es" dashboardHref={dashboardHref} />
      </div>
    </div>
  );
}
