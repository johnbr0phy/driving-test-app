import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "AWS 人工智能从业者 AIF-C01 简体中文模拟考试 2027";
const description = "用简体中文备考 AIF-C01，练习机器学习、生成式人工智能和负责任的人工智能等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("awsaif", "机器学习、生成式人工智能和负责任的人工智能",
    "https://aws.amazon.com/certification/certified-ai-practitioner/");
}
