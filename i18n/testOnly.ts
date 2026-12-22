import { createT, interfaceForTest, type Language, type TestLanguage } from "@/i18n";
import type { ExamUi } from "@/lib/examUi";
import { bn, bnUi } from "./nycfood/bn";
import { ru, ruUi } from "./nycfood/ru";

type TestOnlyCopy = { labels: Record<string, string>; ui: ExamUi };

// Only NYC Food Protection currently offers these languages. Its category
// labels stay here, outside the site dictionaries and account preferences.
const copy = {
  bn: { labels: bn, ui: bnUi },
  ru: { labels: ru, ui: ruUi },
} satisfies Record<Exclude<TestLanguage, Language>, TestOnlyCopy>;

/** Call only with the language resolved against this exam's available banks. */
export function testOnlyCopy(lang: TestLanguage | null): TestOnlyCopy | undefined {
  if (!lang || !Object.hasOwn(copy, lang)) return undefined;
  return copy[lang as keyof typeof copy];
}

/** Test-only languages override shared controls where localized labels exist. */
export function createTestT(lang: TestLanguage, locale?: Parameters<typeof createT>[1]) {
  const fallback = createT(interfaceForTest(lang), locale);
  const labels = testOnlyCopy(lang)?.labels;
  if (!labels) return fallback;
  return (key: string) => Object.hasOwn(labels, key) ? labels[key] : fallback(key);
}
