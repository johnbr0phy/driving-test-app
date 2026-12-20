import { emailText, inboxLabel } from "@/lib/email-inbox";
import type { Language } from "@/i18n";
import { emailGreeting, emailLanguage } from "@/lib/emailLanguage";
import { WELCOME_COPY } from "@/lib/welcomeEmailCopy";

// John's personal hello to a teacher who made their first class
// (/api/cron/teacher-hello, docs/claude/email.md). Reads like a note he typed:
// no logo, no button, no links. The wording is John's; keep it.

export const TEACHER_HELLO_KEY = "teacherHello";

const HOUR = 60 * 60 * 1000;
/** Classes made before this were greeted by John by hand, or not at all. */
export const TEACHER_HELLO_SINCE = Date.parse("2026-12-08T00:00:00Z");
/** Time to finish setting up, and to correct the class's name or school. */
export const TEACHER_HELLO_MIN_AGE_MS = HOUR;
/** A hello later than this (failed sends, an outage) is dropped. */
export const TEACHER_HELLO_MAX_AGE_MS = 48 * HOUR;

export interface HelloClass {
  teacherUid: string;
  createdAt: string;
  examId: string;
  state?: string | null;
  teacherName?: string;
  /** Who made the class, when someone else teaches it. */
  ownerName?: string;
  school?: string;
}

/** The class to write about: the teacher's first, if it is new enough. Null means no hello. */
export function helloClass<T extends HelloClass>(owned: T[], now: number): T | null {
  const first = [...owned].sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
  if (!first) return null;
  const at = Date.parse(first.createdAt);
  const age = now - at;
  return at >= TEACHER_HELLO_SINCE && age >= TEACHER_HELLO_MIN_AGE_MS && age <= TEACHER_HELLO_MAX_AGE_MS ? first : null;
}

const TITLE = /^(mr|mrs|ms|miss|mx|dr|prof|professor|sir|madam|coach|instructor|teacher|officer|sgt|sergeant|capt|captain|chief|rev|father|sister|brother)\b\.?/i;
const letters = (s: string) => s.match(/\p{L}/gu)?.length ?? 0;

/** "Doug Jones" is Doug, "Mrs.McDonald" is Mrs. McDonald, "C. Jones" stays whole, "ll" is there. */
export function helloName(raw: string | undefined): string {
  const name = inboxLabel(raw, "").replace(/^(\p{L}+\.)(?=\p{L}{2})/u, "$1 ");
  // Too short, or Latin letters with no vowel: typed to get past the form.
  if (letters(name) < 2 || (/^[\x00-\x7f]+$/.test(name) && !/[aeiouy]/i.test(name))) return "there";
  const first = name.split(" ")[0];
  const shown = TITLE.test(name) || letters(first) < 2 ? name : first.replace(/,$/, "");
  return shown.charAt(0).toUpperCase() + shown.slice(1);
}

// Acronyms said as a word, so "a SAT class" but "an SQE class".
const SAID_AS_WORD = new Set(
  "FAST HAZWOPER HESI LEAP LSAT MAP MCAT NALA NAPLAN NAPLEX NAPOLCOM NASM NATA NATE NEET REET RERA RICA SAPS SAT SERU SHRM SIRA STAAR".split(" "),
);

/** "a CompTIA Tech+", "an NCLEX-RN", "a GED": by sound, for names that start with initials. */
export function withArticle(name: string): string {
  const word = name.split(/[\s(-]/)[0];
  const spelledOut = (/^[A-Z][A-Z0-9+&/]+$/.test(word) || word === "MBLEx") && !SAID_AS_WORD.has(word);
  const an = spelledOut
    ? /^[AEFHILMNORSX]/.test(word)
    : /^(8|11|18)/.test(word) || (/^[aeio]/i.test(word) && !/^eu/i.test(word)) || /^un(?!i)/i.test(word);
  return `${an ? "an" : "a"} ${name}`;
}

export interface TeacherHelloContent {
  name: string | undefined;
  examName: string;
  school: string | undefined;
  lang?: Language;
}

export function teacherHelloSubject(c: TeacherHelloContent): string {
  const lang = emailLanguage(c.lang);
  if (lang !== "en") {
    const title = WELCOME_COPY[lang].helloSubject;
    return `${title} · ${inboxLabel(c.examName, "Tigertest", 67 - [...title].length)}`;
  }
  return `Your ${inboxLabel(c.examName, "new")} class on Tigertest`;
}

export function teacherHelloEmail(c: TeacherHelloContent): string {
  const lang = emailLanguage(c.lang);
  const copy = lang === "en" ? undefined : WELCOME_COPY[lang];
  const name = helloName(c.name);
  const school = inboxLabel(c.school, "");
  const forSchool = letters(school) >= 3 ? school : "";
  const greeting = emailGreeting(lang, name === "there" ? undefined : name);
  const paragraphs = copy ? [copy.hello(c.examName, forSchool), copy.help, copy.feedback] : [
    `I'm John, and I built Tigertest. I saw you set up ${withArticle(c.examName)} class${forSchool ? ` for ${forSchool}` : ""}. Thank you for giving it a try!`,
    "Just a quick courtesy hello. If you'd like a hand getting set up, I'm happy to help. That could be getting the class link out to your students, walking through what the class page shows you, or adding more practice on a topic your students find hard.",
    "I'd also love to hear how it goes, and if anything feels confusing or missing.",
  ];
  const language = lang === "en" ? "" : ` lang="${lang}"`;
  return `<div dir="ltr"${language}>${[greeting, ...paragraphs.map(emailText)].map((t) => `<p style="margin: 0 0 16px;">${t}</p>`).join("\n")}
<p style="margin: 0;">${emailText(copy?.thanks ?? "Thanks,")}<br>John</p></div>`;
}
