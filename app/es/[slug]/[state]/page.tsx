import { notFound } from "next/navigation";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";
import { EXAM_VARIANTS, getExamByPath } from "@/lib/exams";
import { loadStateBank } from "@/lib/stateBankLoader";
import { stateSpanishLanding } from "@/lib/stateSpanishLanding";

type Params = { slug: string; state: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return EXAM_VARIANTS.flatMap(exam => {
    const path = exam.translations?.es?.landingPath;
    if (!path) return [];
    const [, , slug, state] = path.split("/");
    return [{ slug, state }];
  });
}

function resolve({ slug, state }: Params) {
  const path = `/es/${slug}/${state}`;
  const exam = getExamByPath(path);
  if (!exam?.variantOf || exam.translations?.es?.landingPath !== path) notFound();
  return exam;
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const exam = resolve(await params);
  return translatedLandingMetadata(exam.id, "es", stateSpanishLanding(exam));
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const exam = resolve(await params);
  await loadStateBank(exam.id);
  return <TranslatedExamLanding examId={exam.id} lang="es" content={stateSpanishLanding(exam)} samples />;
}
