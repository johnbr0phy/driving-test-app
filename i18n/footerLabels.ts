import type { Language } from "@/i18n";

interface FooterLabels {
  country: (current: string) => string;
  language: (current: string, englishName: string) => string;
  heart: string;
}

export const footerLabels: Record<Language, FooterLabels> = {
  en: {
    country: (country) => `Change country, currently ${country}`,
    language: (label, name) => `Change language, current: ${label}${label === name ? "" : ` (${name})`}`,
    heart: "love",
  },
  es: {
    country: (country) => `Cambiar de país. País actual: ${country}`,
    language: (label) => `Cambiar de idioma. Idioma actual: ${label}`,
    heart: "amor",
  },
  vi: {
    country: (country) => `Đổi quốc gia. Hiện tại: ${country}`,
    language: (label) => `Đổi ngôn ngữ. Hiện tại: ${label}`,
    heart: "tình yêu",
  },
  ko: {
    country: (country) => `국가 변경. 현재 국가: ${country}`,
    language: (label) => `언어 변경. 현재 언어: ${label}`,
    heart: "사랑과 배려",
  },
  zh: {
    country: (country) => `切换国家，当前国家：${country}`,
    language: (label) => `切换语言，当前语言：${label}`,
    heart: "爱心",
  },
  de: {
    country: (country) => `Land ändern. Aktuelles Land: ${country}`,
    language: (label) => `Sprache ändern. Aktuelle Sprache: ${label}`,
    heart: "Liebe",
  },
  fr: {
    country: (country) => `Changer de pays. Pays actuel : ${country}`,
    language: (label) => `Changer de langue. Langue actuelle : ${label}`,
    heart: "amour",
  },
  it: {
    country: (country) => `Cambia paese. Paese attuale: ${country}`,
    language: (label) => `Cambia lingua. Lingua attuale: ${label}`,
    heart: "amore",
  },
  pl: {
    country: (country) => `Zmień kraj. Obecny kraj: ${country}`,
    language: (label) => `Zmień język. Obecny język: ${label}`,
    heart: "miłością",
  },
  nl: {
    country: (country) => `Land wijzigen. Huidig land: ${country}`,
    language: (label) => `Taal wijzigen. Huidige taal: ${label}`,
    heart: "liefde",
  },
  pt: {
    country: (country) => `Alterar país. País atual: ${country}`,
    language: (label) => `Alterar idioma. Idioma atual: ${label}`,
    heart: "amor",
  },
  sv: {
    country: (country) => `Byt land. Nuvarande land: ${country}`,
    language: (label) => `Byt språk. Nuvarande språk: ${label}`,
    heart: "kärlek",
  },
  da: {
    country: (country) => `Skift land. Nuværende land: ${country}`,
    language: (label) => `Skift sprog. Nuværende sprog: ${label}`,
    heart: "kærlighed",
  },
  ja: {
    country: (country) => `国を変更。現在の国：${country}`,
    language: (label) => `言語を変更。現在の言語：${label}`,
    heart: "愛",
  },
  nb: {
    country: (country) => `Bytt land. Nåværende land: ${country}`,
    language: (label) => `Bytt språk. Nåværende språk: ${label}`,
    heart: "kjærlighet",
  },
  fi: {
    country: (country) => `Vaihda maata. Nykyinen maa: ${country}`,
    language: (label) => `Vaihda kieltä. Nykyinen kieli: ${label}`,
    heart: "sydän",
  },
  hu: {
    country: (country) => `Országváltás, jelenlegi ország: ${country}`,
    language: (label) => `Nyelvváltás, jelenlegi nyelv: ${label}`,
    heart: "szeretettel",
  },
  ro: {
    country: (country) => `Schimbă țara. Țara actuală: ${country}`,
    language: (label) => `Schimbă limba. Limba actuală: ${label}`,
    heart: "dragoste",
  },
  el: {
    country: (country) => `Αλλαγή χώρας. Τρέχουσα χώρα: ${country}`,
    language: (label) => `Αλλαγή γλώσσας. Τρέχουσα γλώσσα: ${label}`,
    heart: "αγάπη",
  },
};
