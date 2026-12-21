// Built on the server, using the same free steps and routes as each dashboard.
// Only names, counts and links cross the client boundary. No bank or new fetch.
import type { Language } from "@/i18n";
import { examSteps, lockedTestIds, lockedTrainingParts } from "./examLocks";
import { getExamRoutes } from "./examRoutes";
import { examUi } from "./examUi";
import { examBaseLanguage, getExamById, isMockTest, localizeExam, trainingPartName } from "./exams";
import type { LandingTryQuestion } from "./landingTryQuestion";
import { getBank } from "./v2/bank";
import { isDrillLocked, isTestLocked } from "./v2/premium";
import { getExamV2, v2Routes } from "./v2/registry";
import { drillQuestions } from "./v2/training";

type Step = { name: string; href: string };
type SetStep = Step & { size: number; part?: number };
export type LandingPracticePlan = {
  current: SetStep;
  more: Step[];
  dashboard: string;
  language: Language;
};

export function landingPracticePlan(q: LandingTryQuestion, lang?: Language): LandingPracticePlan | undefined {
  const sets: SetStep[] = [];
  const tests: Step[] = [];
  let dashboard: string;
  let language: Language;
  if (q.v2) {
    const exam = getExamV2(q.examId);
    const routes = v2Routes(exam);
    dashboard = routes.dashboard;
    language = lang ?? exam.language ?? "en";
    const bank = getBank(exam.id).questions;
    for (const drill of exam.drills) {
      if (isDrillLocked(exam, drill.key, false)) continue;
      const size = drillQuestions(bank, drill, exam).length;
      if (size) sets.push({ name: drill.name, href: routes.drillQuestions(drill.key), size });
    }
    for (const test of exam.tests) {
      if (!isTestLocked(exam, test.number, false)) tests.push({ name: test.name, href: routes.test(test.number) });
    }
  } else {
    const base = getExamById(q.examId);
    if (!base) return;
    language = lang ?? examBaseLanguage(base);
    const exam = localizeExam(base, language);
    const ui = examUi(language, exam.locale === "pt-BR" ? "pt-BR" : exam.locale === "en-GB" ? "en-GB" : "en-US");
    const routes = getExamRoutes(base.id, language);
    dashboard = routes.dashboard;
    const locked = lockedTrainingParts(base);
    const paidTests = lockedTestIds(base);
    for (const step of examSteps(exam)) {
      if (step.kind === "part") {
        const p = step.part;
        if (locked.some(l => l.set.id === p.set.id && l.part === p.part)) continue;
        const part = p.partCount > 1 ? p.part : undefined;
        sets.push({ name: trainingPartName(p, language), href: routes.training(p.set.setNumber, part), size: p.size, part });
      } else if (!paidTests.includes(step.testId)) {
        const n = routes.displayTestNumber(step.testId);
        const name = routes.stateTestLabel?.(step.testId) ?? (isMockTest(exam, n)
          ? ui.mockN(n - exam.testCount) : exam.testCount === 1 ? ui.fullLengthExam : ui.testN(n));
        tests.push({ name, href: routes.test(step.testId) });
      }
    }
  }

  const current = sets.find(s => s.href === q.practiceHref);
  if (!current) return;
  // Leave room for a practice test even when there are dozens of drills.
  const others = sets.filter(s => s !== current);
  const more = [...others.slice(0, 2), ...tests, ...others.slice(2)].slice(0, 3).map(({ name, href }) => ({ name, href }));
  return { current, more, dashboard, language };
}
