import type { Metadata } from "next";
import { japaneseExamLanding } from "@/components/v2/JapaneseExamLanding";
import { SITE_URL } from "@/lib/siteUrl";

const title = "普通仮免許学科試験の練習問題 2027";
const description = "仮免学科の正誤問題200問を全問解説付きで練習。模擬試験は1回50問、制限時間30分、45問正解で合格ラインです。";
const canonical = SITE_URL + "/jp/karimen";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical, languages: { "ja-JP": canonical } },
  openGraph: { title, description, locale: "ja_JP", url: canonical },
  twitter: { title, description },
};

export default function Page() {
  return japaneseExamLanding({
    id: "jpkarimen", code: "普通仮免許学科試験", topics: "信号や標識、交差点での優先関係、踏切の通り方",
    count: 50, owner: "広島県警察", source: "https://www.pref.hiroshima.lg.jp/site/police1/061-u-jyuken-309sikensyubetu2.html",
  });
}
