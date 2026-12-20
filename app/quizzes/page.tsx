import type { Metadata } from "next";
import { shareImageUrl } from "@/lib/shareImageUrl";
import { listPublicQuizzes } from "@/lib/server/quizzes";
import type { QuizSummary } from "@/lib/quizzes";
import { QuizLibrary } from "@/components/quiz/create/QuizLibrary";
import { SITE_URL } from "@/lib/siteUrl";

// The public quiz library: every quiz a member set to Public, featured first,
// then most played. Rebuilt every five minutes. (The sitemap and the quiz
// page's index tag still wait for QUIZ_PUBLIC_MIN_PLAYS plays.)

export const revalidate = 300;

const siteUrl = SITE_URL;
const title = "Practice tests made by Tigertest members";
const description =
  "Browse practice tests other Tigertest members made from their own notes and study sets, play any in Practice, Test or Flashcards mode, or make your own.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/quizzes` },
  openGraph: { title, description, url: `${siteUrl}/quizzes`, siteName: "Tigertest", type: "website", images: [{ url: shareImageUrl("home"), width: 1200, height: 630, alt: "Tigertest quizzes" }] },
  twitter: { card: "summary_large_image", title, description, images: [shareImageUrl("home")] },
};

export default async function QuizzesPage() {
  let quizzes: QuizSummary[] = [];
  try {
    quizzes = await listPublicQuizzes(500, 0);
  } catch (e) {
    // No Firestore (a build without credentials) or a read error: show the empty library rather than fail the page.
    console.error("[quizzes] could not list public quizzes", e);
  }

  return <QuizLibrary quizzes={quizzes} />;
}
