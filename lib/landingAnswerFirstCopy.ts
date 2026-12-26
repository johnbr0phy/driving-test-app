import type { TestLanguage } from "@/i18n";
import { regionOfTest } from "@/lib/region";

// Keep the stored language and bank key as "pt". Only the landing copy
// needs to distinguish Brazilian Portuguese from European Portuguese.
export type LandingCopyLanguage = TestLanguage | "pt-BR";
export function landingCopyLanguage(lang: TestLanguage | undefined, examId: string): LandingCopyLanguage {
  return lang === "pt" && regionOfTest(examId) === "BR" ? "pt-BR" : lang ?? "en";
}

type AnswerFirstCopy = {
  instruction: string;
  question: string;
  explanation: string;
  explore: string;
};

const COPY: Record<LandingCopyLanguage, AnswerFirstCopy> = {
  en: {
    instruction: "Tap an answer to start. No sign-up.",
    question: "Question 1",
    explanation: "Get an explanation, right or wrong.",
    explore: "Explore the full test",
  },
  es: {
    instruction: "Toca una respuesta. Sin registro.",
    question: "Pregunta 1",
    explanation: "Aciertes o no, te explicamos por qué.",
    explore: "Ver el examen completo",
  },
  vi: {
    instruction: "Chọn đáp án để bắt đầu. Không cần đăng ký.",
    question: "Câu 1",
    explanation: "Đúng hay sai đều có lời giải.",
    explore: "Xem toàn bộ đề thi",
  },
  ko: {
    instruction: "답을 눌러 시작하세요. 가입은 필요 없어요.",
    question: "문제 1",
    explanation: "맞아도 틀려도 해설을 볼 수 있어요.",
    explore: "전체 시험 살펴보기",
  },
  ru: {
    instruction: "Выберите ответ, чтобы начать. Регистрация не нужна.",
    question: "Вопрос 1",
    explanation: "Объясним ответ, даже если вы ошиблись.",
    explore: "Узнать больше о тесте",
  },
  ar: { instruction: "اختر إجابة للبدء دون تسجيل.", question: "السؤال الأول", explanation: "سترى الشرح بعد الإجابة حتى لو أخطأت.", explore: "تعرف على الاختبار" },
  bn: {
    instruction: "শুরু করতে একটি উত্তর বেছে নিন। নিবন্ধন লাগবে না।",
    question: "প্রশ্ন ১",
    explanation: "উত্তর ঠিক বা ভুল হলে ব্যাখ্যা পাবেন।",
    explore: "পুরো পরীক্ষা সম্পর্কে জানুন",
  },
  zh: {
    instruction: "点选答案即可开始，无需注册。",
    question: "第 1 题",
    explanation: "无论答对答错，都有解析。",
    explore: "查看完整试卷",
  },
  de: {
    instruction: "Tippe auf eine Antwort. Ohne Anmeldung.",
    question: "Frage 1",
    explanation: "Du bekommst immer eine Erklärung.",
    explore: "Den ganzen Test ansehen",
  },
  fr: {
    instruction: "Choisissez une réponse. Sans inscription.",
    question: "Question 1",
    explanation: "Chaque réponse est suivie d'une explication.",
    explore: "Découvrir le test complet",
  },
  it: {
    instruction: "Tocca una risposta. Non serve registrarsi.",
    question: "Domanda 1",
    explanation: "Dopo ogni risposta trovi la spiegazione.",
    explore: "Vedi il test completo",
  },
  pl: {
    instruction: "Wybierz odpowiedź. Bez rejestracji.",
    question: "Pytanie 1",
    explanation: "Po każdej odpowiedzi zobaczysz wyjaśnienie.",
    explore: "Zobacz cały test",
  },
  nl: {
    instruction: "Kies een antwoord. Geen account nodig.",
    question: "Vraag 1",
    explanation: "Goed of fout, je krijgt altijd uitleg.",
    explore: "Bekijk de hele toets",
  },
  pt: {
    instruction: "Escolha uma resposta. Sem registo.",
    question: "Pergunta 1",
    explanation: "Acerte ou erre, recebe uma explicação.",
    explore: "Ver o teste completo",
  },
  "pt-BR": {
    instruction: "Escolha uma alternativa. Não precisa de cadastro.",
    question: "Questão 1",
    explanation: "Veja a explicação mesmo se errar.",
    explore: "Conheça o simulado",
  },
  sv: {
    instruction: "Välj ett svar. Inget konto behövs.",
    question: "Fråga 1",
    explanation: "Rätt eller fel, du får alltid en förklaring.",
    explore: "Se hela provet",
  },
  da: {
    instruction: "Vælg et svar. Ingen tilmelding.",
    question: "Spørgsmål 1",
    explanation: "Du får en forklaring, uanset hvad du svarer.",
    explore: "Se hele testen",
  },
  ja: {
    instruction: "答えを一つ選んでください。登録は不要です。",
    question: "第1問",
    explanation: "正解しても間違えても、解説を読めます。",
    explore: "試験の内容を見る",
  },
  nb: {
    instruction: "Velg et svar. Ingen registrering.",
    question: "Oppgave 1",
    explanation: "Du får en forklaring uansett hva du svarer.",
    explore: "Se hele prøven",
  },
  fi: {
    instruction: "Valitse vastaus. Et tarvitse tiliä.",
    question: "Kysymys 1",
    explanation: "Saat perustelun, vastasitpa oikein tai väärin.",
    explore: "Tutustu koko kokeeseen",
  },
  hu: {
    instruction: "Jelölj meg egy választ. Regisztráció nélkül.",
    question: "1. kérdés",
    explanation: "Akkor is kapsz magyarázatot, ha tévedsz.",
    explore: "A teljes teszt megtekintése",
  },
  ro: {
    instruction: "Alege un răspuns. Nu ai nevoie de cont.",
    question: "Întrebarea 1",
    explanation: "Primești o explicație chiar dacă greșești.",
    explore: "Vezi testul complet",
  },
  el: {
    instruction: "Διάλεξε μια απάντηση. Χωρίς εγγραφή.",
    question: "Ερώτηση 1",
    explanation: "Σωστό ή λάθος, θα μάθεις γιατί.",
    explore: "Δες όλο το τεστ",
  },
};

export function answerFirstCopy(lang?: LandingCopyLanguage): AnswerFirstCopy {
  return COPY[lang ?? "en"];
}
