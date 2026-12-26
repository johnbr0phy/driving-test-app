/**
 * Route + ID configuration that lets the DMV test/results/drill flow serve
 * other exams. DMV_ROUTES reproduces the original behaviour exactly; HTL
 * maps the same flow onto its namespaced IDs (201-204) under /htl.
 */
import { ALL_EXAMS, ExamConfig, examBaseLanguage, examPracticeLanguages, examDashboardTestIds, examTestIds, getExamById, hasTestSets, localizeExam, statePaperAt } from "./exams";
import type { TestLanguage } from "@/i18n";
import { isDrillFree as isDmvDrillFree } from "./missedQuestions";

export interface PlanTrainingSet {
  setNumber: number;
  // Optional label override for the results "Your plan" step. When omitted
  // the i18n planStep2 string is used with {{n}} = setNumber.
  label?: string;
}

export interface ExamRoutes {
  id: string;
  dashboard: string;
  stats: string;
  test: (testId: number) => string;
  results: (testId: number) => string;
  /** A split set (see trainingParts) takes the part; without one the page picks the first unfinished part. */
  training: (setNumber: number, part?: number) => string;
  drill: (testId?: number) => string;
  /** Sign-up / sign-in links. Non-DMV exams pass ?redirect= so signup skips
   *  the DMV state picker and auth returns to the exam dashboard. */
  signup: string;
  login: string;
  /** Store IDs in URL order: element 0 is /test/1. */
  testIds: number[];
  /** Store IDs in the order learners encounter the tests on the dashboard. */
  dashboardTestIds: number[];
  /** Human-facing test number (DMV: the ID itself; HTL: ID - 200). */
  displayTestNumber: (testId: number) => number;
  /** State forms keep legacy URL numbers and have separate learner-facing titles. */
  stateTestLabel?: (testId: number) => string;
  isDrillFree: (testId: number) => boolean;
  /** Pseudo state code sessions are stored under. */
  stateFilter: (selectedState: string | null) => string;
  /** Label shown where the DMV flow shows the state name. */
  examLabel?: string;
  /** Pass line drawn on the attempt chart. */
  chartPassPct: number | null;
  /** Which training set the results plan should point at after a test. */
  planTrainingSet: (testId: number, weakCategories: { category: string }[]) => PlanTrainingSet;
}

export const DMV_ROUTES: ExamRoutes = {
  id: "dmv",
  dashboard: "/dmv/dashboard",
  stats: "/stats",
  test: (id) => `/test/${id}`,
  results: (id) => `/test/${id}/results`,
  training: (set) => `/practice/${set}`,
  drill: (id) => (id ? `/drill?test=${id}` : "/drill"),
  signup: "/signup",
  login: "/login",
  testIds: [1, 2, 3, 4],
  dashboardTestIds: [1, 2, 3, 4],
  displayTestNumber: (id) => id,
  isDrillFree: isDmvDrillFree,
  stateFilter: (selectedState) => selectedState || "CA",
  chartPassPct: 80,
  // DMV training sets mirror the tests one-to-one.
  planTrainingSet: (testId) => ({ setNumber: testId }),
};

/** Routes for a registry exam. Personal access is decided by useExamLocks. */
export function routesForExam(exam: ExamConfig, lang: TestLanguage = examBaseLanguage(exam)): ExamRoutes {
  const base = exam.slug;
  return {
    id: exam.id,
    dashboard: `${base}/dashboard`,
    stats: `${base}/stats`,
    // URLs carry the human test number (/cdl/test/1); the store keeps the
    // namespaced ID (101). testIdFromParam() maps back, old ID URLs included.
    test: (id) => `${base}/test/${id - exam.idBase}`,
    results: (id) => `${base}/test/${id - exam.idBase}/results`,
    training: (set, part) => `${base}/practice/${set}${part ? `?part=${part}` : ""}`,
    drill: (id) => (id ? `${base}/drill?test=${id - exam.idBase}` : `${base}/drill`),
    signup: `/signup?redirect=${base}/dashboard`,
    login: `/login?redirect=${base}/dashboard`,
    testIds: examTestIds(exam),
    dashboardTestIds: examDashboardTestIds(exam),
    displayTestNumber: (id) => id - exam.idBase,
    stateTestLabel: exam.statePracticeCount
      ? (id) => {
          const n = id - exam.idBase;
          if (lang === "zh") {
            return n === 1 ? "完整模拟试卷" : `短卷 ${n - 1}`;
          }
          if (lang === "ko") {
            return n === 1 ? "전체 모의고사" : `단축 모의고사 ${n - 1}회`;
          }
          if (lang === "es") {
            if (n === 1) return exam.statePapers ? "Simulacro combinado" : "Examen completo";
            return statePaperAt(exam, n)?.label ?? `Examen de práctica ${n - 1}`;
          }
          if (n === 1) return exam.statePapers ? "Combined practice" : "Full-length exam";
          return statePaperAt(exam, n)?.label ?? `Practice test ${n - 1}`;
        }
      : undefined,
    isDrillFree: () => true,
    stateFilter: () => exam.stateCode,
    examLabel: exam.examLabel,
    chartPassPct: exam.passPct,
    // DMV-style test sets mirror the tests one-to-one. Content-area sets:
    // point at the weakest area from this attempt (falls back to the largest set).
    planTrainingSet: (testId, weakCategories) => {
      if (hasTestSets(exam)) return { setNumber: testId - exam.idBase };
      const weakest = weakCategories[0]?.category;
      const set =
        exam.trainingSets.find((s) => weakest !== undefined && s.categories.includes(weakest)) ??
        [...exam.trainingSets].sort((a, b) => b.size - a.size)[0];
      return {
        setNumber: set.setNumber,
        label:
          lang === "ja"
            ? `練習セット「${set.name}」で復習する`
            : lang === "ko" ? `‘${set.name}’ 연습 세트로 복습하기`
            : lang === "zh" ? `复习「${set.name}」`
            : lang === "ru" ? `Повторить тему «${set.name}»`
            : lang === "ar" ? `راجع ${set.name}`
            : lang === "bn" ? `আবার অনুশীলন করুন: ${set.name}`
            : lang === "es"
            ? `Practica el grupo ${set.name}: el mismo material, hasta dominarlo`
            : `Train the ${set.name} set — same material, mastery-style`,
      };
    },
  };
}

/**
 * The store ID for a /test/[n] or ?test=n URL value. Every exam's URLs number
 * tests from 1; links from before that carried the store ID (/cdl/test/101),
 * so a value that already is one of the exam's IDs passes through.
 */
export function testIdFromParam(routes: ExamRoutes, raw: string | number | null | undefined): number | null {
  const n = typeof raw === "number" ? raw : parseInt(String(raw ?? ""), 10);
  if (!Number.isFinite(n)) return null;
  if (routes.testIds.includes(n)) return n;
  return routes.testIds[n - 1] ?? null;
}

const EXAM_ROUTES: Record<string, ExamRoutes> = Object.fromEntries(
  ALL_EXAMS.map((e) => [e.id, routesForExam(e)])
);

const LOCALIZED_ROUTES = new Map<string, ExamRoutes>();

/** `lang` only changes labels (examLabel, the plan step), never routes or IDs;
 *  pass the exam's content language from examLanguage(). */
export function getExamRoutes(examId: string, lang?: TestLanguage): ExamRoutes {
  const routes = EXAM_ROUTES[examId];
  if (!routes) throw new Error(`Unknown exam: ${examId}`);
  if (!lang) return routes;
  const exam = getExamById(examId)!;
  if (lang === examBaseLanguage(exam) || !examPracticeLanguages(exam).includes(lang)) return routes;
  const key = `${examId}:${lang}`;
  let localized = LOCALIZED_ROUTES.get(key);
  if (!localized) {
    localized = routesForExam(localizeExam(exam, lang), lang);
    LOCALIZED_ROUTES.set(key, localized);
  }
  return localized;
}

export const HTL_ROUTES: ExamRoutes = getExamRoutes(getExamById("htl")!.id);
