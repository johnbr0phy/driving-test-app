import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 AI-901 한국어 모의고사";
const description = "Azure AI 모델, Foundry 에이전트, 텍스트와 이미지 처리 관련 AI-901 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("ai901", "Azure AI 모델, Foundry 에이전트, 텍스트와 이미지 처리", "Microsoft", "https://learn.microsoft.com/ko-kr/credentials/certifications/exams/ai-901/");
}
