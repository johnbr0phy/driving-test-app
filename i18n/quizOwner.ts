import type { Language } from "@/i18n";

// lib/server/quizzes.ts stores this English placeholder when no author name
// is available. Localize it on display, including in older recent-quiz entries.
const unnamedOwner: Record<Language, string> = {
  en: "A Tigertest member",
  es: "Un miembro de Tigertest",
  vi: "Thành viên Tigertest",
  ko: "Tigertest 회원",
  zh: "Tigertest 用户",
  de: "Ein Tigertest-Mitglied",
  fr: "Un membre de Tigertest",
  it: "Un membro di Tigertest",
  pl: "Użytkownik Tigertest",
  nl: "Een Tigertest-lid",
  pt: "Um membro do Tigertest",
  sv: "En Tigertest-medlem",
  da: "Et Tigertest-medlem",
  ja: "Tigertest メンバー",
  nb: "Et Tigertest-medlem",
  fi: "Tigertestin jäsen",
  hu: "Egy Tigertest-tag",
  ro: "Un membru Tigertest",
  el: "Μέλος του Tigertest",
};

export function quizOwnerName(name: string, language: Language): string {
  return name === unnamedOwner.en ? unnamedOwner[language] : name;
}
