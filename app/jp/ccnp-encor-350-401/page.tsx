import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "350-401 ENCOR 日本語模擬試験 2027";
const topics = "エンタープライズネットワークの設計や運用、仮想化、自動化";
const description = `${topics}を日本語の解説付き練習問題と100問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/ccnp-encor-350-401" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "ccnpencor", code: "350-401 ENCOR", topics, count: 100, owner: "Cisco",
    source: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html",
  });
}
