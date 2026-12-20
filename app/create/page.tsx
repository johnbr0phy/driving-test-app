import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteUrl";
import { CreateContent } from "./CreateContent";

// /create: make a quiz. Quizzes are written by the person's own Claude or
// ChatGPT, so this is how to add the Tigertest MCP server (app/api/mcp) as a
// custom connector, what it can do and a short FAQ, with the account's own
// quizzes under the hero once signed in. /connect redirects here.

const siteUrl = SITE_URL;

const title = "Use Tigertest in ChatGPT and Claude";
const description =
  "Add Tigertest to Claude or ChatGPT: turn your notes into a shareable practice quiz, or keep practicing the tests you have in progress.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/create` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/create`,
    siteName: "Tigertest",
    type: "website",
    images: [{ url: `${siteUrl}/og/connect`, width: 1200, height: 630, alt: "Tigertest in ChatGPT and Claude: turn any chat into a practice test" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/og/connect`] },
};

export default function CreatePage() {
  return <CreateContent title={title} description={description} />;
}
