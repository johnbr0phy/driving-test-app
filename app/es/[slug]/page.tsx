import { DmvRuleChange } from "@/components/dmv/DmvRuleChange";
import { PracticeReview } from "@/components/exam/PracticeReview";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  FileText,
  Target,
  Clock,
  BookOpen,
  AlertCircle,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { states, getStateBySlug, permitAgeText } from "@/data/states";
import { DMV_LANGUAGE_PAGES_UPDATED_AT } from "@/lib/seoDates";
import { getStateLandingInfoEs } from "@/data/stateLandingDataEs";
import { isViState } from "@/data/viStates";
import { isZhState } from "@/data/zhStates";
import { isKoState } from "@/data/koStates";
import { SITE_URL } from "@/lib/siteUrl";
import { DmvStateLandingFacts, dmvStateDescription, dmvStateHeroText } from "@/components/dmv/DmvStateLandingFacts";
import { examOffers } from "@/lib/examSeo";

const siteUrl = SITE_URL;

// Mirrors the English state page so AI engines see a consistent publish date
// across language variants.
const STATE_PAGE_PUBLISHED_AT = "2026-03-13";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function parseStateSlug(slug: string): string | null {
  const match = slug.match(/^(.+)-examen-practica-dmv$/);
  return match ? match[1] : null;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return states.map((state) => ({
    slug: `${state.slug}-examen-practica-dmv`,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return { title: "Estado No Encontrado" };
  }

  const title = `Examen de Práctica DMV de ${state.name} 2027 - Gratis | Tigertest`;
  const description = dmvStateDescription("es", state);
  const canonicalUrl = `${siteUrl}/es/${state.slug}-examen-practica-dmv`;
  const enUrl = `${siteUrl}/${state.slug}-dmv-practice-test`;

  return {
    // The string already carries the brand; skip the root layout's "%s | Tigertest" template.
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en": enUrl,
        "es": canonicalUrl,
        ...(isViState(state.code)
          ? { "vi": `${siteUrl}/vi/${state.slug}-thi-thu-dmv` }
          : {}),
        ...(isKoState(state.code)
          ? { "ko": `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom` }
          : {}),
        ...(isZhState(state.code)
          ? { "zh-Hans": `${siteUrl}/zh/${state.slug}-dmv-bishi-lianxi` }
          : {}),
        "x-default": enUrl,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      locale: "es_US",
      siteName: "Tigertest",
      images: [
        {
          url: shareImageUrl(`dmv-${state.code.toLowerCase()}`, "es"),
          width: 1200,
          height: 630,
          alt: `Examen de Práctica DMV de ${state.name} - Tigertest`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImageUrl(`dmv-${state.code.toLowerCase()}`, "es")],
    },
  };
}

export default async function SpanishStateDMVPage({ params }: PageProps) {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    notFound();
  }

  const landingInfo = getStateLandingInfoEs(state.code);
  if (!landingInfo) {
    notFound();
  }

  const rawPassing = state.passCount;

  const neighboringStates = landingInfo.neighboringSlugs
    .map((s) => getStateBySlug(s))
    .filter(Boolean);

  // FAQ data in Spanish
  const faqItems = [
    {
      question: `¿Cuántas preguntas tiene el examen de permiso de ${state.name}?`,
      answer: `El examen escrito de conocimientos del ${state.dmvName} de ${state.name} tiene ${state.writtenTestQuestions} preguntas. Necesitas responder correctamente al menos ${rawPassing} (${state.passingScore}%) para aprobar. Tigertest ofrece 200 preguntas de práctica para prepararte a fondo.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `¿Qué calificación necesito para aprobar el examen del DMV de ${state.name}?`,
      answer: `Necesitas una calificación de ${state.passingScore}% o más para aprobar el examen escrito del ${state.dmvName} de ${state.name}. Eso significa responder correctamente al menos ${rawPassing} de ${state.writtenTestQuestions} preguntas.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `¿Puedo tomar el examen de permiso de ${state.name} en línea?`,
      answer: landingInfo.onlineTestInfo,
    },
    {
      question: `¿Qué edad debo tener para obtener un permiso de aprendiz en ${state.name}?`,
      answer: `En ${state.name}, puedes solicitar un permiso de aprendiz a los ${permitAgeText(state.minPermitAge, "es")}. Debes aprobar el examen escrito de conocimientos y un examen de visión para recibir tu permiso.`,
    },
    {
      question: `¿Qué pasa si repruebo el examen de permiso de ${state.name}?`,
      answer: landingInfo.retakeInfo,
    },
  // A line no official page confirmed is left empty in the data and not asked here.
  ].filter((item) => item.answer);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Exámenes de Práctica por Estado",
        item: `${siteUrl}/es/examenes-practica-por-estado`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Examen de Práctica DMV de ${state.name}`,
        item: `${siteUrl}/es/${state.slug}-examen-practica-dmv`,
      },
    ],
  };

  // Hand-bumped in lib/seoDates.ts when the state pages change, so the
  // date does not move on every deploy.
  const lastModifiedIso = DMV_LANGUAGE_PAGES_UPDATED_AT;

  // JSON-LD: WebApplication / LearningResource: mirrors the English page so
  // Spanish results are equally citable in AI answers.
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    name: `Examen de Práctica DMV de ${state.name} - Tigertest`,
    description: `Examen de práctica gratuito del DMV de ${state.name} con 200 preguntas basadas en el manual oficial de conducir del ${state.dmvName} de ${state.name}.`,
    url: `${siteUrl}/es/${state.slug}-examen-practica-dmv`,
    inLanguage: "es-US",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    educationalLevel: "Beginner",
    learningResourceType: "Practice test",
    teaches: `Material del examen escrito de conocimientos del DMV de ${state.name}`,
    datePublished: STATE_PAGE_PUBLISHED_AT,
    dateModified: lastModifiedIso,
    author: {
      "@type": "Organization",
      name: "Tigertest",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Tigertest",
      url: siteUrl,
      logo: `${siteUrl}/tiger.png`,
    },
    offers: examOffers("dmv"),
  };

  return (
    <div className="flex-1 bg-white dark:bg-gray-900 relative">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-light to-white dark:to-transparent pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <div className="relative container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 flex-wrap">
            <li>
              <Link href="/" className="hover:text-brand">
                Inicio
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li>
              <Link
                href="/es/examenes-practica-por-estado"
                className="hover:text-brand"
              >
                Exámenes por Estado
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li className="text-gray-900 dark:text-gray-50 font-medium">{state.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Examen de Práctica DMV Gratis de {state.name} 2027
          </h1>
          <PracticeReview examId={`dmv-${state.code.toLowerCase()}`} lang="es" />
          <DmvRuleChange code={state.code} lang="es" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {dmvStateHeroText("es", state, landingInfo)}
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Empezar a Practicar Gratis
            </Link>
          </Button>
        </div>

        {/* State Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <FileText className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Preguntas en el Examen</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Target className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.passingScore}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Calificación para Aprobar</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {permitAgeText(state.minPermitAge, "es")}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Edad Mín. para Permiso</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {rawPassing}/{state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Correctas para Aprobar</div>
            </CardContent>
          </Card>
        </div>

        {/* The real test at a glance and what the practice holds for this state (shared by es, vi, ko, zh). */}
        <DmvStateLandingFacts lang="es" state={state} landingInfo={landingInfo} />

        {/* CTA Banner */}
        <div className="text-center bg-gradient-to-br from-brand to-brand-hover rounded-2xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Listo para Aprobar tu Examen del DMV de {state.name}?
          </h2>
          <p className="text-brand-light text-lg mb-6">
            200 preguntas, 40 de ellas sobre las leyes de {state.name}. Empieza
            gratis, sin cuenta.
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-white dark:bg-gray-900 text-brand-dark hover:bg-gray-100 dark:hover:bg-gray-800 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Empezar a Practicar Gratis
            </Link>
          </Button>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Preguntas Frecuentes Sobre el Examen del DMV de {state.name}
          </h2>
          <div className="space-y-6">
            {faqItems.map((item, i) => (
              <div key={i}>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related State Pages */}
        {neighboringStates.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
              Exámenes de Práctica de Estados Cercanos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {neighboringStates.slice(0, 5).map(
                (neighbor) =>
                  neighbor && (
                    <Link
                      key={neighbor.slug}
                      href={`/es/${neighbor.slug}-examen-practica-dmv`}
                      className="flex items-center justify-between bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-brand-border hover:bg-brand-light transition-colors"
                    >
                      <span className="font-medium text-gray-900 dark:text-gray-50">
                        {neighbor.name}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    </Link>
                  )
              )}
            </div>
          </div>
        )}

        {/* Final CTA */}
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            ¿Listo para empezar a estudiar para tu examen de permiso de{" "}
            {state.name}?
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              Empezar a Practicar Gratis
            </Link>
          </Button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            No se requiere cuenta. Gratis para empezar.
          </p>
        </div>
      </div>
    </div>
  );
}
