import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CRISC 日本語模擬試験 2027";
const topics = "ITリスクの評価と対応、統制、ガバナンス";
const description = `${topics}を日本語の解説付き練習問題と75問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/crisc" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "crisc", code: "CRISC", topics, count: 75, owner: "ISACA",
    source: "https://www.isaca.org/credentialing/crisc",
  });
}
