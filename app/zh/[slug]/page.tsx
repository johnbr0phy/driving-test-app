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
import { getStateLandingInfoZh } from "@/data/stateLandingDataZh";
import { ZH_STATE_CODES } from "@/data/zhStates";
import { isViState } from "@/data/viStates";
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
  const match = slug.match(/^(.+)-dmv-bishi-lianxi$/);
  return match ? match[1] : null;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return ZH_STATE_CODES.map((code) => ({
    slug: `${getStateByCode(code)!.slug}-dmv-bishi-lianxi`,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return { title: "找不到该州" };
  }

  const title = `${state.name} DMV 笔试模拟考试 2027 - 免费 | Tigertest`;
  const description = dmvStateDescription("zh", state);
  const canonicalUrl = `${siteUrl}/zh/${state.slug}-dmv-bishi-lianxi`;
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
        ...(isKoState(state.code)
          ? { "ko": `${siteUrl}/ko/${state.slug}-dmv-pilgi-siheom` }
          : {}),
        "zh-Hans": canonicalUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      locale: "zh_CN",
      siteName: "Tigertest",
      images: [
        {
          url: shareImageUrl(`dmv-${state.code.toLowerCase()}`, "zh"),
          width: 1200,
          height: 630,
          alt: `${state.name} DMV 笔试模拟考试 - Tigertest`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImageUrl(`dmv-${state.code.toLowerCase()}`, "zh")],
    },
  };
}

export default async function ChineseStateDMVPage({ params }: PageProps) {
  const { slug } = await params;
  const stateSlug = parseStateSlug(slug);
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    notFound();
  }

  const landingInfo = getStateLandingInfoZh(state.code);
  if (!landingInfo) {
    notFound();
  }

  const rawPassing = state.passCount;

  const neighboringStates = landingInfo.neighboringSlugs
    .map((s) => getStateBySlug(s))
    .filter(Boolean);

  // FAQ data in Simplified Chinese
  const faqItems = [
    {
      question: `${state.name}驾照笔试有多少道题？`,
      answer: `${state.name} ${state.dmvName}的笔试共有${state.writtenTestQuestions}道题。至少答对${rawPassing}道题（${state.passingScore}%）才能通过。Tigertest提供200道模拟题，帮助你充分准备。${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `${state.name} DMV笔试要考多少分才能通过？`,
      answer: `${state.name} ${state.dmvName}笔试需要达到${state.passingScore}%或以上才能通过，也就是${state.writtenTestQuestions}道题中至少答对${rawPassing}道。${landingInfo.passRule ? ` ${landingInfo.passRule}` : ""}`,
    },
    {
      question: `${state.name}的笔试可以在网上考吗？`,
      answer: landingInfo.onlineTestInfo,
    },
    {
      question: `在${state.name}几岁可以申请学习驾照？`,
      answer: `在${state.name}，年满${permitAgeText(state.minPermitAge, "zh")}即可申请学习驾照。申请时必须通过笔试和视力检查。`,
    },
    {
      question: `${state.name}笔试没通过怎么办？`,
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
        name: "首页",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "各州DMV笔试模拟考试",
        item: `${siteUrl}/zh/gezhou-dmv-bishi-lianxi`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${state.name} DMV 笔试模拟考试`,
        item: `${siteUrl}/zh/${state.slug}-dmv-bishi-lianxi`,
      },
    ],
  };

  // Hand-bumped in lib/seoDates.ts when the state pages change, so the
  // date does not move on every deploy.
  const lastModifiedIso = DMV_LANGUAGE_PAGES_UPDATED_AT;

  // JSON-LD: WebApplication / LearningResource. Mirrors the English page so
  // Chinese results are equally citable in AI answers.
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    name: `${state.name} DMV 笔试模拟考试 - Tigertest`,
    description: `免费的${state.name} DMV笔试模拟考试，共200道题，根据${state.name} ${state.dmvName}官方驾驶手册编写。`,
    url: `${siteUrl}/zh/${state.slug}-dmv-bishi-lianxi`,
    inLanguage: "zh-Hans",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    educationalLevel: "Beginner",
    learningResourceType: "Practice test",
    teaches: `${state.name} DMV笔试学习内容`,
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
                首页
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3 w-3 inline" />
            </li>
            <li>
              <Link
                href="/zh/gezhou-dmv-bishi-lianxi"
                className="hover:text-brand"
              >
                各州模拟考试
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
            {state.name} DMV 笔试免费模拟考试 2027
          </h1>
          <PracticeReview examId={`dmv-${state.code.toLowerCase()}`} lang="zh" />
          <DmvRuleChange code={state.code} lang="zh" />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {dmvStateHeroText("zh", state, landingInfo)}
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              免费开始练习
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
              <div className="text-sm text-gray-600 dark:text-gray-300">考试题数</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Target className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {state.passingScore}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">及格分数线</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <Clock className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {permitAgeText(state.minPermitAge, "zh")}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">学习驾照最低年龄</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-brand-light to-brand-gradient-to border-brand-border-light">
            <CardContent className="p-4 md:p-6 text-center">
              <AlertCircle className="h-6 w-6 md:h-8 md:w-8 text-brand-dark mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
                {rawPassing}/{state.writtenTestQuestions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">及格所需答对题数</div>
            </CardContent>
          </Card>
        </div>

        {/* The real test at a glance and what the practice holds for this state (shared by es, vi, ko, zh). */}
        <DmvStateLandingFacts lang="zh" state={state} landingInfo={landingInfo} />

        {/* CTA Banner */}
        <div className="text-center bg-gradient-to-br from-brand to-brand-hover rounded-2xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            准备好通过{state.name} DMV笔试了吗？
          </h2>
          <p className="text-brand-light text-lg mb-6">
            200道练习题，其中40道针对{state.name}法规。免费开始，无需注册。
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-white dark:bg-gray-900 text-brand-dark hover:bg-gray-100 dark:hover:bg-gray-800 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              免费开始练习
            </Link>
          </Button>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            {state.name} DMV笔试常见问题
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
              邻近各州的模拟考试
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {neighboringStates.slice(0, 5).map(
                (neighbor) =>
                  neighbor && (
                    <Link
                      key={neighbor.slug}
                      href={
                        getStateLandingInfoZh(neighbor.code)
                          ? `/zh/${neighbor.slug}-dmv-bishi-lianxi`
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
            准备好开始复习{state.name}驾照笔试了吗？
          </p>
          <Button asChild
              size="lg"
              className="h-auto max-w-full whitespace-normal text-center text-lg px-8 py-3 sm:h-11 sm:py-6 sm:whitespace-nowrap bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 font-bold rounded-xl"
            >
            <Link href={`/dmv/dashboard?state=${state.code}`}>
              免费开始练习
            </Link>
          </Button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            无需注册账户，免费开始。
          </p>
        </div>
      </div>
    </div>
  );
}
