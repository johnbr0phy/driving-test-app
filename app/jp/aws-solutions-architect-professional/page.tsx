import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "AWS Solutions Architect Professional 日本語模擬試験 2027";
const topics = "複雑な組織のAWSアーキテクチャ設計、移行、既存環境の改善";
const description = `${topics}を日本語の解説付き練習問題と75問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/aws-solutions-architect-professional" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "awssap", code: "AWS Solutions Architect Professional", topics, count: 75, owner: "AWS",
    source: "https://aws.amazon.com/certification/certified-solutions-architect-professional/",
  });
}
