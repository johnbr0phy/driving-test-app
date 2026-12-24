import type { Language } from "@/i18n";
import spanishIds from "./spanishIds.json";
import { isSpanishHidden } from "../hiddenSpanish";
import type { ExamV2Config, SpanishV2Copy } from "./types";

/** A complete Spanish bank and exam copy are in the repo, offered or not. Generated list, no question data here. */
export function installedSpanishV2(id: string): boolean {
  return (spanishIds as string[]).includes(id);
}

/** Spanish is offered: installed and not switched off in lib/hiddenSpanish.json. */
export function hasSpanishV2(id: string): boolean {
  return installedSpanishV2(id) && !isSpanishHidden(id);
}

export function v2Languages(exam: Pick<ExamV2Config, "id" | "language">): Language[] {
  return hasSpanishV2(exam.id) ? ["en", "es"] : [exam.language ?? "en"];
}

/** Practice stays in the original language until a learner selects a translation. */
export function v2Language(exam: Pick<ExamV2Config, "id" | "language">, pick?: string | null): Language {
  return v2Languages(exam).find(lang => lang === pick) ?? exam.language ?? "en";
}

/** Apply display copy to the registry config without replacing its scoring,
 * progression or access rules. The browser receives just this exam's copy. */
export function localizeV2(exam: ExamV2Config, es?: SpanishV2Copy): ExamV2Config {
  if (!es) return exam;
  return {
    ...exam,
    language: "es",
    name: es.name,
    shortName: es.shortName,
    fullName: es.fullName,
    tagline: es.tagline,
    domainLabels: es.domainLabels,
    goalNotes: es.goalNotes,
    testLength: es.testLength,
    copy: es.copy,
    breakNote: es.breakNote,
    composite: { ...exam.composite, name: es.compositeName },
    sections: exam.sections.map((section, i) => {
      const { name, shortName, directions, reference } = es.sections[i];
      // HiSET Reading allows 80 minutes for 50 questions in Spanish (65 in English).
      const modules = exam.id === "hiset" && section.key === "read"
        ? section.modules.map(m => ({ ...m, timeLimit: Math.round(80 * 60 * m.questionCount / 50) }))
        : section.modules;
      return { ...section, name, shortName, directions, reference, modules };
    }),
    tests: exam.tests.map((test, i) => ({ ...test, name: es.tests[i].name })),
    drills: exam.drills.map((drill, i) => ({ ...drill, name: es.drills[i].name, blurb: es.drills[i].blurb })),
    premium: exam.premium && { ...exam.premium, benefits: es.benefits ?? exam.premium.benefits },
  };
}
