import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "AI-901 Azure AI 基础知识 简体中文模拟考试 2027";
const description = "用简体中文备考 AI-901，练习负责任的人工智能、生成式模型和智能体等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("ai901", "负责任的人工智能、生成式模型和智能体",
    "https://learn.microsoft.com/zh-cn/credentials/certifications/azure-ai-fundamentals/");
}
