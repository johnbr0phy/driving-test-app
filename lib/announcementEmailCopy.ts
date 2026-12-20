import type { Language } from "@/i18n";
import { quizCreate } from "@/i18n/quizCreate";
import { testRequest } from "@/i18n/testRequest";
import { EMAIL_INBOX, type InboxCopy } from "@/lib/email-inbox";

type Announcement = { tests: string; quizzes: string };
export const announcements: Record<Exclude<Language, "en">, Announcement> = {
  es: { tests: "Practica gratis con simulacros completos del SAT y del ACT", quizzes: "Conecta Tigertest a tu cuenta de ChatGPT o Claude y pídele que cree un cuestionario con tus apuntes." },
  vi: { tests: "Luyện thi SAT và ACT miễn phí với đề thi thử đầy đủ", quizzes: "Kết nối Tigertest với tài khoản ChatGPT hoặc Claude của bạn và yêu cầu tạo bài trắc nghiệm từ ghi chú của bạn." },
  ko: { tests: "SAT와 ACT 전체 모의고사를 무료로 풀어 보세요", quizzes: "Tigertest를 본인의 ChatGPT 또는 Claude 계정에 연결하고 필기 내용을 바탕으로 퀴즈를 만들어 달라고 하세요." },
  zh: { tests: "免费练习完整的 SAT 和 ACT 模拟试题", quizzes: "将 Tigertest 连接到你的 ChatGPT 或 Claude 账号，让它根据你的笔记生成测验。" },
  de: { tests: "Kostenlose vollständige Übungstests für SAT und ACT", quizzes: "Verbinde Tigertest mit deinem ChatGPT- oder Claude-Konto und lass dir aus deinen Notizen ein Quiz erstellen." },
  fr: { tests: "Entraîne-toi gratuitement avec des examens blancs complets du SAT et de l’ACT", quizzes: "Connecte Tigertest à ton compte ChatGPT ou Claude et demande un quiz à partir de tes notes." },
  it: { tests: "Simulazioni complete e gratuite del SAT e dell'ACT", quizzes: "Collega Tigertest al tuo account ChatGPT o Claude e chiedi di creare un quiz dai tuoi appunti." },
  pl: { tests: "Bezpłatne pełne egzaminy próbne SAT i ACT", quizzes: "Połącz Tigertest ze swoim kontem ChatGPT lub Claude i poproś o stworzenie quizu z notatek." },
  nl: { tests: "Gratis volledige oefenexamens voor de SAT en de ACT", quizzes: "Koppel Tigertest aan je ChatGPT- of Claude-account en vraag om een quiz van je aantekeningen te maken." },
  pt: { tests: "Simulações completas e gratuitas do SAT e do ACT", quizzes: "Liga o Tigertest à tua conta do ChatGPT ou do Claude e pede um questionário com base nos teus apontamentos." },
  sv: { tests: "Öva gratis med hela SAT- och ACT-prov", quizzes: "Anslut Tigertest till ditt konto hos ChatGPT eller Claude och be om ett quiz baserat på dina anteckningar." },
  da: { tests: "Øv dig gratis med komplette SAT- og ACT-prøver", quizzes: "Forbind Tigertest med din ChatGPT- eller Claude-konto, og bed om en quiz ud fra dine noter." },
  ja: { tests: "SAT と ACT の模擬試験を全問無料で練習できます", quizzes: "お使いの ChatGPT または Claude アカウントに Tigertest を接続し、ノートからクイズを作るように依頼してください。" },
  nb: { tests: "Øv gratis med fullstendige SAT- og ACT-prøver", quizzes: "Koble Tigertest til ChatGPT- eller Claude-kontoen din og be om en quiz basert på notatene dine." },
  fi: { tests: "Harjoittele maksutta kokonaisilla SAT- ja ACT-kokeilla", quizzes: "Yhdistä Tigertest omaan ChatGPT- tai Claude-tiliisi ja pyydä sitä tekemään muistiinpanoistasi tietovisa." },
  hu: { tests: "Ingyenes, teljes hosszúságú SAT- és ACT-próbavizsgák", quizzes: "Kapcsold össze a Tigertestet a saját ChatGPT- vagy Claude-fiókoddal, és kérj egy kvízt a jegyzeteidből." },
  ro: { tests: "Simulări complete și gratuite pentru SAT și ACT", quizzes: "Conectează Tigertest la contul tău ChatGPT sau Claude și cere un test bazat pe notițele tale." },
  el: { tests: "Δωρεάν πλήρεις προσομοιώσεις των εξετάσεων SAT και ACT", quizzes: "Σύνδεσε το Tigertest με τον λογαριασμό σου στο ChatGPT ή το Claude και ζήτησε ένα κουίζ με βάση τις σημειώσεις σου." },
};

export function announcementInbox(key: "newTests" | "quizzesLaunch", lang: Language): InboxCopy {
  if (lang === "en") return EMAIL_INBOX[key]();
  return key === "newTests"
    ? { subject: announcements[lang].tests, preheader: testRequest[lang].title }
    : { subject: quizCreate[lang].makeTitle, preheader: announcements[lang].quizzes };
}
