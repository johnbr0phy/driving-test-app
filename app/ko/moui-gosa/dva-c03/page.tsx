import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 DVA-C03 한국어 모의고사";
const description = "AWS Lambda, 데이터 저장소, 배포와 모니터링 관련 DVA-C03 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("awsdva", "AWS Lambda, 데이터 저장소, 배포와 모니터링", "AWS", "https://aws.amazon.com/certification/certified-developer-associate/");
}
