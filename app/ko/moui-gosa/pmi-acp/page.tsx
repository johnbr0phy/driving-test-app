import type { Metadata } from "next";
import { koreanCertificationLanding } from "@/components/v2/KoreanCertificationLanding";

const title = "2027 PMI-ACP 한국어 모의고사";
const description = "애자일 사고방식, 팀 리더십, 백로그와 가치 전달 관련 PMI-ACP 문제를 한국어로 풀어 보세요. 첫 모의고사는 무료입니다.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ko_KR" },
  twitter: { title, description },
  robots: { index: false, follow: true },
};

export default function KoreanLanding() {
  return koreanCertificationLanding("pmiacp", "애자일 사고방식, 팀 리더십, 백로그와 가치 전달", "PMI", "https://www.pmi.org/certifications/agile-acp", "실제 PMI-ACP 시험은 120문항에 180분입니다. 모의고사는 실제 시험과 같은 속도로 절반 분량을 풉니다.");
}
