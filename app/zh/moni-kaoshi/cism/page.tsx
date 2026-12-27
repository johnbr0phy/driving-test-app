import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "CISM 信息安全经理 简体中文模拟考试 2027";
const description = "用简体中文备考 CISM，练习信息安全治理、风险管理、安全计划和事件管理等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("cism", "信息安全治理、风险管理、安全计划和事件管理",
    "https://www.isaca.org/credentialing/cism");
}
