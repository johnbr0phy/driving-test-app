import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "CompTIA Project+ 日本語模擬試験 2027";
const topics = "プロジェクトの計画、実行、変更管理、終結";
const description = `${topics}を日本語の解説付き練習問題と90問の模擬試験で復習できます。`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + "/jp/comptia-project-plus" },
  openGraph: { title, description, locale: "ja_JP" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function Page() {
  return japaneseExamLanding({
    id: "projectplus", code: "CompTIA Project+", topics, count: 90, owner: "CompTIA",
    source: "https://www.comptia.org/en-us/certifications/project/",
  });
}
