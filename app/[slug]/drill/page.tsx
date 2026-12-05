import { notFound, permanentRedirect } from "next/navigation";
import { examForAppSlug } from "@/lib/examAppRoute";
import { ExamDrillRoute } from "@/components/exam/ExamDrillRoute";

// Every v1 exam's drill page (lib/examAppRoute.ts). v2 exams have none: their
// /drill goes to the dashboard, as the ones moved from v1 always did.
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const route = examForAppSlug((await params).slug);
  if (!route) notFound();
  if (route.kind === "v2") permanentRedirect(`${route.exam.slug}/dashboard`);
  return <ExamDrillRoute />;
}
