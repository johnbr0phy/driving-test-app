import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 AIF-C01 한국어 모의고사";
const description = "머신 러닝, 생성형 AI, Amazon Bedrock, 책임 있는 AI 관련 AIF-C01 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("awsaif", "머신 러닝, 생성형 AI, Amazon Bedrock, 책임 있는 AI", "AWS", "https://aws.amazon.com/certification/certified-ai-practitioner/");
}
