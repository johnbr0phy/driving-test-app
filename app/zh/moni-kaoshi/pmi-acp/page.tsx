import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "PMI-ACP 敏捷管理专业人士 简体中文模拟考试 2027";
const description = "用简体中文备考 PMI-ACP，练习敏捷思维、领导力、产品管理和交付等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("pmiacp", "敏捷思维、领导力、产品管理和交付",
    "https://www.pmi.org/certifications/agile-acp");
}
