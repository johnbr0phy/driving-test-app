import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "CAPM 助理项目管理专业人士 简体中文模拟考试 2027";
const description = "用简体中文备考 CAPM，练习项目管理基础、预测型方法、敏捷方法和业务分析等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("capm", "项目管理基础、预测型方法、敏捷方法和业务分析",
    "https://www.pmi.org/certifications/certified-associate-capm");
}
