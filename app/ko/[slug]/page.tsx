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
import { getStateBySlug, getStateByCode, permitAgeText } from "@/data/states";
import { DMV_LANGUAGE_PAGES_UPDATED_AT } from "@/lib/seoDates";
import { getStateLandingInfoKo } from "@/data/stateLandingDataKo";
import { KO_STATE_CODES } from "@/data/koStates";
import { isZhState } from "@/data/zhStates";
import { isViState } from "@/data/viStates";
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
  const match = slug.match(/^(.+)-dmv-pilgi-siheom$/);
  return match ? match[1] : null;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return KO_STATE_CODES.map((code) => ({
    slug: `${getStateByCode(code)!.slug}-dmv-pilgi-siheom`,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return { title: "해당 주를 찾을 수 없습니다" };
  }

  const title = `${state.name} DMV 필기시험 연습문제 2027 - 무료 | Tigertest`;
  const description = dmvStateDescription("ko", state);
  const canonicalUrl = `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom`;
  const enUrl = `${siteUrl}/${state.slug}-dmv-practice-test`;
  const esUrl = `${siteUrl}/es/${state.slug}-examen-practica-dmv`;

  return {
    // The string already carries the brand; skip the root layout's "%s | Tigertest" template.
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en": enUrl,
        "es": esUrl,
        ...(isViState(state.code)
          ? { "vi": `${siteUrl}/vi/${state.slug}-thi-thu-dmv` }
          : {}),
        "ko": canonicalUrl,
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
      locale: "ko_KR",
      siteName: "Tigertest",
      images: [
        {
          url: shareImageUrl(`dmv-${state.code.toLowerCase()}`, "ko"),
          width: 1200,
          height: 630,
          alt: `${state.name} DMV 필기시험 연습문제 - Tigertest`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImageUrl(`dmv-${state.code.toLowerCase()}`, "ko")],
    },
  };
}

export default async function KoreanStateDMVPage({ params }: PageProps) {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    notFound();
  }

  const landingInfo = getStateLandingInfoKo(state.code);
  if (!landingInfo) {
    notFound();
  }

  const rawPassing = state.passCount;

  const neighboringStates = landingInfo.neighboringSlugs
    .map((s) => getStateBySlug(s))
    .filter(Boolean);

  // FAQ data in Korean
  const faqItems = [
    {
      question: `${state.name} 운전면허 필기시험은 몇 문제인가요?`,
      answer: `${state.name} ${state.dmvName}의 필기시험은 ${state.writtenTestQuestions}문제입니다. 합격하려면 최소 ${rawPassing}문제(${state.passingScore}%)를 맞혀야 합니다. Tigertest는 충분히 대비할 수 있도록 200개의 연습문제를 제공합니다.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `${state.name} DMV 시험은 몇 점을 받아야 합격인가요?`,
      answer: `${state.name} ${state.dmvName} 필기시험에 합격하려면 ${state.passingScore}% 이상을 받아야 합니다. 즉 ${state.writtenTestQuestions}문제 중 최소 ${rawPassing}문제를 맞혀야 합니다.${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `${state.name} 필기시험을 온라인으로 볼 수 있나요?`,
      answer: landingInfo.onlineTestInfo,
    },
    {
      question: `${state.name}에서 임시 면허는 몇 살부터 받을 수 있나요?`,
      answer: `${state.name}에서는 만 ${permitAgeText(state.minPermitAge, "ko")}부터 임시 면허를 신청할 수 있습니다. 면허를 받으려면 필기시험과 시력 검사를 모두 통과해야 합니다.`,
    },
    {
      question: `${state.name} 필기시험에 불합격하면 어떻게 되나요?`,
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
        name: "홈",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "주별 DMV 필기시험 연습문제",
        item: `${siteUrl}/ko/juibyeol-dmv-pilgi-siheom`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${state.name} DMV 필기시험 연습문제`,
        item: `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom`,
      },
    ],
  };

  // Hand-bumped in lib/seoDates.ts when the state pages change, so the
  // date does not move on every deploy.
  const lastModifiedIso = DMV_LANGUAGE_PAGES_UPDATED_AT;

  // JSON-LD: WebApplication / LearningResource: mirrors the English page so
  // Korean results are equally citable in AI answers.
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    name: `${state.name} DMV 필기시험 연습문제 - Tigertest`,
    description: `${state.name} ${state.dmvName}의 공식 운전자 교본을 바탕으로 만든 200개의 문제로 구성된 무료 ${state.name} DMV 필기시험 연습문제입니다.`,
    url: `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom`,
    inLanguage: "ko",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    educationalLevel: "Beginner",
    learningResourceType: "Practice test",
    teaches: `${state.name} DMV 필기시험 학습 내용`,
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
                홈
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li>
              <Link
                href="/ko/juibyeol-dmv-pilgi-siheom"
                className="hover:text-brand"
              >
                주별 연습문제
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
            {state.name} DMV 필기시험 무료 연습문제 2027
          </h1>
          <PracticeReview examId={`dmv-${state.code.toLowerCase()}`} lang="ko" />
          <DmvRuleChange code={state.code} lang="ko" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {dmvStateHeroText("ko", state, landingInfo)}
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              무료로 연습 시작하기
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
              <div className="text-sm text-gray-600 dark:text-gray-300">시험 문제 수</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Target className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.passingScore}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">합격 기준 점수</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {permitAgeText(state.minPermitAge, "ko")}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">임시 면허 최소 연령</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {rawPassing}/{state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">합격에 필요한 정답 수</div>
            </CardContent>
          </Card>
        </div>

        {/* The real test at a glance and what the practice holds for this state (shared by es, vi, ko, zh). */}
        <DmvStateLandingFacts lang="ko" state={state} landingInfo={landingInfo} />

        {/* CTA Banner */}
        <div className="text-center bg-gradient-to-br from-brand to-brand-hover rounded-2xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {state.name} DMV 시험, 합격할 준비 되셨나요?
          </h2>
          <p className="text-brand-light text-lg mb-6">
            연습문제 200개, 그중 40개는 {state.name} 법규 문제입니다. 계정 없이 무료로 시작하세요.
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-white dark:bg-gray-900 text-brand-dark hover:bg-gray-100 dark:hover:bg-gray-800 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              무료로 연습 시작하기
            </Link>
          </Button>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            {state.name} DMV 시험 자주 묻는 질문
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
              주변 주의 연습문제
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {neighboringStates.slice(0, 5).map(
                (neighbor) =>
                  neighbor && (
                    <Link
                      key={neighbor.slug}
                      href={
                        getStateLandingInfoKo(neighbor.code)
                          ? `/ko/${neighbor.slug}-dmv-pilgi-siheom`
                          : `/${neighbor.slug}-dmv-practice-test`
                      }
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
            {state.name} 운전면허 필기시험 공부, 지금 시작해 볼까요?
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              무료로 연습 시작하기
            </Link>
          </Button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            계정이 필요 없습니다. 무료로 시작하세요.
          </p>
        </div>
      </div>
    </div>
  );
}
