import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 CAPM 한국어 모의고사";
const description = "프로젝트 수명 주기, 예측형 방법론, 애자일과 비즈니스 분석 관련 CAPM 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("capm", "프로젝트 수명 주기, 예측형 방법론, 애자일과 비즈니스 분석", "PMI", "https://www.pmi.org/certifications/certified-associate-capm", "실제 CAPM 시험은 150문항에 180분입니다. 모의고사는 실제 시험과 같은 속도로 절반 분량을 풉니다.");
}
