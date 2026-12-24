import { notFound, redirect } from "next/navigation";
import { TranslatedExamLanding, translatedLandingMetadata } from "@/components/exam/TranslatedExamLanding";
import { EXAM_VARIANTS, examLandingPath, installedSpanishPath } from "@/lib/exams";
import { loadStateBank } from "@/lib/stateBankLoader";
import { stateSpanishLanding } from "@/lib/stateSpanishLanding";

type Params = { slug: string; state: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return EXAM_VARIANTS.flatMap(exam => {
    const path = installedSpanishPath(exam);
    if (!path) return [];
    const [, , slug, state] = path.split("/");
    return [{ slug, state }];
  });
}

function resolve({ slug, state }: Params) {
  const path = `/es/${slug}/${state}`;
  const exam = EXAM_VARIANTS.find(variant => installedSpanishPath(variant) === path);
  if (!exam) notFound();
  return exam;
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const exam = resolve(await params);
  if (!exam.translations?.es) return { robots: { index: false, follow: true } };
  return translatedLandingMetadata(exam.id, "es", stateSpanishLanding(exam));
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const exam = resolve(await params);
  // Hidden for repair (lib/hiddenSpanish.json): a temporary redirect (307), so the URL can come back.
  if (!exam.translations?.es) redirect(examLandingPath(exam));
  await loadStateBank(exam.id);
  return <TranslatedExamLanding examId={exam.id} lang="es" content={stateSpanishLanding(exam)} samples />;
}
