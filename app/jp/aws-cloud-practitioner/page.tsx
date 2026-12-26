import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "AWS Certified Cloud Practitioner 日本語模擬試験 2027";
const topics = "クラウドの概念、セキュリティ、AWSの主要サービスと料金";
const description = `${topics}を日本語の解説付き練習問題と65問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/aws-cloud-practitioner" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "aws", code: "AWS Certified Cloud Practitioner", topics, count: 65, owner: "AWS",
    source: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  });
}
