import type { Metadata } from "next";
import { chineseFundamentalsLanding } from "../fundamentals";

const title = "PMP 项目管理专业人士 简体中文模拟考试 2027";
const description = "用简体中文备考 PMP，练习人员管理、过程和商业环境等考点。第一套模拟试卷免费，附答案解析。";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "zh_CN" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default async function ChineseLanding() {
  return chineseFundamentalsLanding("pmp", "人员管理、过程和商业环境",
    "https://www.pmi.org/certifications/project-management-pmp");
}
