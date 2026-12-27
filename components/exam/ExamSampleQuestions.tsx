import { freeQuestionIds } from "@/lib/server/v1BankAccess";
import { getExamQuestions } from "@/lib/examData";
import { examBaseLanguage, getExamById, localizeExam, type ExamId } from "@/lib/exams";
import { landingCopyLanguage, type LandingCopyLanguage } from "@/lib/landingAnswerFirstCopy";
import { examLandingLocale } from "@/lib/examSeo";
import type { TestLanguage } from "@/i18n";
import { getCatalogEntry } from "@/lib/testCatalog";
import { getSignIdForQuestion } from "@/lib/signImages";
import { hasPositionDependentAnswers } from "@/lib/shuffleOptions";
import type { Question } from "@/types";
import { SITE_URL } from "@/lib/siteUrl";

const siteUrl = SITE_URL;

const LETTERS = ["A", "B", "C", "D"] as const;

/**
 * A few real questions from the bank, prioritizing different topics, with the answer and the
 * explanation in plain text. Searches like "LTO exam questions and answers"
 * and assistants asked for example questions both want this text on the page,
 * not behind a tap. Picks the last question of each category in ID order, so
 * the sample is stable between builds (a state version prefers, and lists
 * first, its own state law questions over ones shared with the national bank); questions drawn as a sign image are
 * skipped (the stem alone would read "What does this sign mean?"), and so are
 * "A and B" / "all of the above" items, whose options cannot move. Banks often
 * store every key at one letter, so each sample's options are rotated (order
 * kept) to spread the keys over A to D.
 *
 * Server component: the page must import its bank module ("@/lib/banks/<id>")
 * first, which keeps the bank out of every other page.
 */
export function pickSampleQuestions(bank: Question[], count: number, statePage = false): Question[] {
  const byCategory = new Map<string, Question[]>();
  for (const q of [...bank].sort((a, b) => a.questionId.localeCompare(b.questionId))) {
    if (getSignIdForQuestion(q.questionId) || hasPositionDependentAnswers(q)) continue;
    const list = byCategory.get(q.category) ?? [];
    list.push(q);
    byCategory.set(q.category, list);
  }
  // A state version's bank mixes questions shared with the national bank
  // (sourceQuestionId names the national question) with its own state law
  // questions (no sourceQuestionId, or its own ID). Show the state's own
  // questions first so each state's page differs from the others; a bank with
  // no shared questions keeps the plain pick.
  const own = (q: Question) => !q.sourceQuestionId || q.sourceQuestionId === q.questionId;
  const picks = [...byCategory.values()].map((list) => [...list].reverse().find(own) ?? list[list.length - 1]);
  const mixed = picks.some(own) && picks.some((q) => !own(q));
  // Some state banks (notably CNA) concentrate local material in two
  // categories. Prefer another local example over a generic national one.
  if (mixed && statePage) {
    const local = picks.filter(own);
    const chosen = new Set(local.map(q => q.questionId));
    const more = [...byCategory.values()].flat().filter(q => own(q) && !chosen.has(q.questionId));
    return [...local, ...more, ...picks.filter(q => !own(q))]
      .slice(0, count)
      .map((q, n) => rotateKeyTo(q, KEY_SPREAD[n % KEY_SPREAD.length]));
  }
  return (mixed ? [...picks.filter(own), ...picks.filter((q) => !own(q))] : picks)
    .slice(0, count)
    .map((q, n) => rotateKeyTo(q, KEY_SPREAD[n % KEY_SPREAD.length]));
}

const KEY_SPREAD = [1, 3, 0, 2, 2, 0, 3, 1];

/** The same options in the same cyclic order, turned so the key sits at `target`. */
function rotateKeyTo(q: Question, target: number): Question {
  const opts = [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  const r = (key - target + 4) % 4;
  const turned = opts.map((_, i) => opts[(i + r) % 4]);
  return {
    ...q,
    optionA: turned[0],
    optionB: turned[1],
    optionC: turned[2],
    optionD: turned[3],
    correctAnswer: LETTERS[target],
    correctIndex: target,
  };
}

// Headings in each language a landing is written in; English otherwise.
export const SAMPLE_COPY: Partial<Record<LandingCopyLanguage, { title: (name: string) => string; sub: (n: number, total: string) => string; answer: string; quiz: (name: string) => string }>> = {
  en: {
    title: (name) => `${name} sample questions and answers`,
    sub: (n, total) => `${n} of the ${total} practice questions, with the answer explained.`,
    answer: "Answer",
    quiz: (name) => `${name} sample questions`,
  },
  es: {
    title: (name) => `Preguntas de ejemplo del ${name} con respuestas`,
    sub: (n, total) => `${n} de las ${total} preguntas de práctica, con la respuesta explicada.`,
    answer: "Respuesta",
    quiz: (name) => `Preguntas de ejemplo: ${name}`,
  },
  vi: {
    title: (name) => `Câu hỏi mẫu và đáp án cho kỳ thi ${name}`,
    sub: (n, total) => `Dưới đây là ${n} trong số ${total} câu hỏi luyện tập, kèm lời giải thích cho từng đáp án.`,
    answer: "Đáp án",
    quiz: (name) => `Câu hỏi mẫu cho kỳ thi ${name}`,
  },
  ko: {
    title: (name) => `${name} 예시 문제와 정답`,
    sub: (n, total) => `전체 연습 문제 ${total}개 중 ${n}개를 정답과 해설과 함께 확인하세요.`,
    answer: "정답",
    quiz: (name) => `${name} 예시 문제`,
  },
  zh: {
    title: (name) => `${name}模拟题及答案`,
    sub: (n, total) => `以下是 ${total} 道练习题中的 ${n} 道，每题均附答案解析。`,
    answer: "答案",
    quiz: (name) => `${name}模拟题`,
  },
  ru: {
    title: (name) => `${name}. Примеры вопросов с ответами`,
    sub: (n, total) => `Вопросы из тренировочного банка (${n} из ${total}) с объяснениями ответов.`,
    answer: "Ответ",
    quiz: (name) => `${name}. Примеры вопросов`,
  },
  ar: { title: (name) => `نماذج أسئلة ${name} وإجاباتها`, sub: (n, total) => `إليك ${n} من أصل ${total} من أسئلة التدريب مع شرح الإجابات.`, answer: "الإجابة", quiz: (name) => `نماذج أسئلة ${name}` },
  bn: {
    title: (name) => `${name} পরীক্ষার নমুনা প্রশ্ন ও উত্তর`,
    sub: (n, total) => `মোট ${total}টি অনুশীলন প্রশ্নের মধ্যে ${n}টি প্রশ্ন ও উত্তরের ব্যাখ্যা।`,
    answer: "উত্তর",
    quiz: (name) => `${name} পরীক্ষার নমুনা প্রশ্ন`,
  },
  de: {
    title: (name) => `${name}: Beispielfragen mit Antworten`,
    sub: (n, total) => `${n} der ${total} Übungsfragen, mit erklärter Antwort.`,
    answer: "Antwort",
    quiz: (name) => `${name}: Beispielfragen`,
  },
  fr: {
    title: (name) => `${name}\u00a0: exemples de questions et réponses`,
    sub: (n, total) => `${n} des ${total} questions d'entraînement, avec la réponse expliquée.`,
    answer: "Réponse",
    quiz: (name) => `${name}\u00a0: exemples de questions`,
  },
  it: {
    title: (name) => `${name}: domande di esempio con risposte`,
    sub: (n, total) => `${n} delle ${total} domande di esercitazione, con la risposta spiegata.`,
    answer: "Risposta",
    quiz: (name) => `${name}: domande di esempio`,
  },
  pl: {
    title: (name) => `${name}: przykładowe pytania z odpowiedziami`,
    sub: (n, total) => `${n} z ${total} pytań treningowych, z wyjaśnioną odpowiedzią.`,
    answer: "Odpowiedź",
    quiz: (name) => `${name}: przykładowe pytania`,
  },
  nl: {
    title: (name) => `${name}: voorbeeldvragen met antwoorden`,
    sub: (n, total) => `${n} van de ${total} oefenvragen, met uitleg bij het antwoord.`,
    answer: "Antwoord",
    quiz: (name) => `${name}: voorbeeldvragen`,
  },
  pt: {
    title: (name) => `${name}: perguntas de exemplo com respostas`,
    sub: (n, total) => `${n} das ${total} perguntas de treino, com a resposta explicada.`,
    answer: "Resposta",
    quiz: (name) => `${name}: perguntas de exemplo`,
  },
  "pt-BR": {
    title: (name) => `Questões comentadas de ${name}`,
    sub: (n, total) => `Confira ${n} das ${total} questões e entenda cada resposta.`,
    answer: "Resposta",
    quiz: (name) => `Questões de ${name}`,
  },
  sv: {
    title: (name) => `${name}: exempelfrågor med svar`,
    sub: (n, total) => `${n} av de ${total} övningsfrågorna, med förklarat svar.`,
    answer: "Svar",
    quiz: (name) => `${name}: exempelfrågor`,
  },
  ja: {
    title: (name) => `${name}の例題と解説`,
    sub: (n, total) => `全${total}問から${n}問を解説付きで紹介します。`,
    answer: "正解",
    quiz: (name) => `${name}の例題`,
  },
  nb: {
    title: (name) => `${name}: eksempeloppgaver med svar`,
    sub: (n, total) => `${n} av ${total} øvingsoppgaver med forklaring.`,
    answer: "Svar",
    quiz: (name) => `${name}: eksempeloppgaver`,
  },
  da: {
    title: (name) => `${name}: eksempler på spørgsmål med svar`,
    sub: (n, total) => `${n} af de ${total} øvelsesspørgsmål, med svaret forklaret.`,
    answer: "Svar",
    quiz: (name) => `${name}: eksempler på spørgsmål`,
  },
  fi: {
    title: (name) => `${name}: esimerkkikysymykset vastauksineen`,
    sub: (n, total) => `${n}/${total} harjoituskysymyksestä, vastaus selitettynä.`,
    answer: "Vastaus",
    quiz: (name) => `${name}: esimerkkikysymykset`,
  },
  hu: {
    title: (name) => `${name}: mintakérdések válaszokkal`,
    sub: (n, total) => `${n} a(z) ${total} gyakorlókérdésből, elmagyarázott válasszal.`,
    answer: "Válasz",
    quiz: (name) => `${name}: mintakérdések`,
  },
  ro: {
    title: (name) => `${name}: exemple de întrebări cu răspunsuri`,
    sub: (n, total) => `${n} din cele ${Number(total.replace(/\D/g, "")) % 100 >= 20 || (Number(total.replace(/\D/g, "")) % 100 === 0 && total !== "0") ? `${total} de` : total} întrebări de exersare, cu răspunsul explicat.`,
    answer: "Răspuns",
    quiz: (name) => `${name}: exemple de întrebări`,
  },
  el: {
    title: (name) => `${name}: δείγμα ερωτήσεων με απαντήσεις`,
    sub: (n, total) => `${n} από τις ${total} ερωτήσεις εξάσκησης, με εξήγηση της απάντησης.`,
    answer: "Απάντηση",
    quiz: (name) => `${name}: δείγμα ερωτήσεων`,
  },
};

/**
 * `lang` picks the bank (a translated one when registered, else the base
 * bank) and the headings; it defaults to the exam's base language, so a
 * native exam's landing shows its own questions with no prop.
 */
export function ExamSampleQuestions({
  examId,
  count = 6,
  guestOnly = false,
  lang,
  page,
}: {
  examId: ExamId;
  count?: number;
  guestOnly?: boolean;
  lang?: TestLanguage;
  /** A page that is not the exam's catalog landing (a state version): its own name, question total and URL path. */
  page?: { shortName: string; name: string; questions: number; path: string; tryId?: string };
}) {
  const exam = getExamById(examId);
  const entry = getCatalogEntry(examId);
  const test = page
    ? { shortName: page.shortName, name: page.name, questions: page.questions, href: page.path }
    : entry;
  if (!exam || !test) return null;
  const language = lang ?? examBaseLanguage(exam);
  const bank = getExamQuestions(examId, language);
  const allowed = guestOnly ? freeQuestionIds(exam) : null;
  const eligible = allowed || page?.tryId
    ? bank.filter(q => q.questionId !== page?.tryId && (!allowed || allowed.has(q.questionId)))
    : bank;
  const sample = pickSampleQuestions(eligible, count, !!page);
  if (sample.length === 0) return null;
  const copy = SAMPLE_COPY[landingCopyLanguage(language, examId)] ?? SAMPLE_COPY.en!;
  // English pages keep the catalog's English name; other languages use the exam's own.
  const shortName = language === "en" ? test.shortName : localizeExam(exam, language).shortName;
  const locale = examLandingLocale(examId, language);
  const total = test.questions.toLocaleString(locale);
  const landing = page ? page.path : language === examBaseLanguage(exam) ? exam.landingPath ?? test.href : exam.translations?.[language]?.landingPath ?? test.href;

  const options = (q: Question) => [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = (q: Question) => Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  const url = `${siteUrl}${landing}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "@id": `${url}#sample-questions`,
    name: copy.quiz(shortName),
    about: language === "en" ? test.name : localizeExam(exam, language).name,
    inLanguage: locale,
    isAccessibleForFree: true,
    isPartOf: { "@id": `${url}#webpage` },
    hasPart: sample.map((q) => {
      const opts = options(q);
      return {
        "@type": "Question",
        eduQuestionType: "Multiple choice",
        text: q.question,
        acceptedAnswer: { "@type": "Answer", text: opts[key(q)] },
        suggestedAnswer: opts.filter((_, i) => i !== key(q)).map((text) => ({ "@type": "Answer", text })),
        comment: { "@type": "Comment", text: q.explanation },
      };
    }),
  };

  return (
    <section aria-labelledby="sample-questions" className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 id="sample-questions" className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 text-center mb-4">
        {copy.title(shortName)}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-10">
        {copy.sub(sample.length, total)}
      </p>
      <ol className="space-y-6">
        {sample.map((q, n) => (
          <li key={q.questionId} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-4">
              {n + 1}. {q.question}
            </h3>
            <ul className="space-y-2 mb-4">
              {options(q).map((opt, i) => (
                <li
                  key={i}
                  className={
                    i === key(q)
                      ? "rounded-lg border border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950 px-3 py-2 text-green-900 dark:text-green-100"
                      : "rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-2 text-gray-700 dark:text-gray-200"
                  }
                >
                  <span className="font-semibold mr-2">{LETTERS[i]}.</span>
                  {opt}
                </li>
              ))}
            </ul>
            <p className="text-gray-700 dark:text-gray-200">
              <strong className="text-gray-900 dark:text-gray-50">{copy.answer}: {LETTERS[key(q)]}.</strong>{" "}
              {q.explanation}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * The same block for a DMV state page: six of that state's own questions
 * (state law, one per topic) from data/questions.json. English only; the
 * page passes the state's rows so this file never imports the DMV bank.
 * With `missed` (lib/server/stateMostMissed.ts), it shows the state questions
 * real test-takers miss most instead, each with its miss rate: data only
 * Tigertest has, which makes each state page its own.
 */
export function DmvSampleQuestions({
  questions,
  stateName,
  path,
  missed,
}: {
  questions: Question[];
  stateName: string;
  path: string;
  missed?: { questionId: string; errorRate: number; total: number }[];
}) {
  const byId = new Map(questions.map((q) => [q.questionId, q]));
  const missedRows = (missed ?? []).filter((m) => {
    const q = byId.get(m.questionId);
    return q && !getSignIdForQuestion(q.questionId) && !hasPositionDependentAnswers(q);
  });
  const useMissed = missedRows.length >= 3;
  const rate = new Map(missedRows.map((m) => [m.questionId, m]));
  const sample = useMissed ? spreadSampleKeys(missedRows.map((m) => byId.get(m.questionId)!)) : pickSampleQuestions(questions, 6);
  if (sample.length === 0) return null;
  const options = (q: Question) => [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = (q: Question) => Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  const url = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    "@id": `${url}#sample-questions`,
    name: `${stateName} DMV permit test sample questions`,
    about: `${stateName} DMV written knowledge test`,
    inLanguage: "en-US",
    educationalLevel: "beginner",
    isAccessibleForFree: true,
    hasPart: sample.map((q) => {
      const opts = options(q);
      return {
        "@type": "Question",
        eduQuestionType: "Multiple choice",
        text: q.question,
        acceptedAnswer: { "@type": "Answer", text: opts[key(q)] },
        suggestedAnswer: opts.filter((_, i) => i !== key(q)).map((text) => ({ "@type": "Answer", text })),
        comment: { "@type": "Comment", text: q.explanation },
      };
    }),
  };
  return (
    <section aria-labelledby="sample-questions" className="mb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 id="sample-questions" className="text-3xl font-bold text-gray-900 dark:text-gray-50 text-center mb-3">
        {useMissed ? `The ${stateName} permit test questions people miss most` : `${stateName} permit test questions and answers`}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-8">
        {useMissed ? (
          <>
            The {sample.length} questions on {stateName}&apos;s own laws that Tigertest users get wrong most often, with the
            answer explained.
          </>
        ) : (
          <>{sample.length} of the questions on {stateName}&apos;s own laws, with the answer explained.</>
        )}
      </p>
      <ol className="space-y-5">
        {sample.map((q, n) => (
          <li key={q.questionId} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            {rate.get(q.questionId) && (
              <p className="mb-2 text-sm font-semibold text-brand-dark">
                {rate.get(q.questionId)!.errorRate}% of people missed this ({rate.get(q.questionId)!.total.toLocaleString("en-US")} answers)
              </p>
            )}
            <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-4">
              {n + 1}. {q.question}
            </h3>
            <ul className="space-y-2 mb-4">
              {options(q).map((opt, i) => (
                <li
                  key={i}
                  className={
                    i === key(q)
                      ? "rounded-lg border border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950 px-3 py-2 text-green-900 dark:text-green-100"
                      : "rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-2 text-gray-700 dark:text-gray-200"
                  }
                >
                  <span className="font-semibold mr-2">{LETTERS[i]}.</span>
                  {opt}
                </li>
              ))}
            </ul>
            <p className="text-gray-700 dark:text-gray-200">
              <strong className="text-gray-900 dark:text-gray-50">Answer: {LETTERS[key(q)]}.</strong> {q.explanation}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Keys spread over A to D (options turned, order kept), for any list shown in full. */
export function spreadSampleKeys(list: Question[]): Question[] {
  return list.map((q, n) => (hasPositionDependentAnswers(q) ? q : rotateKeyTo(q, KEY_SPREAD[n % KEY_SPREAD.length])));
}

/** Question cards with the answer marked and explained; `note` adds a line per question (a miss rate). */
export function SampleQuestionCards({
  sample,
  note,
  headingLevel = 2,
  answerLabel = "Answer",
}: {
  sample: Question[];
  answerLabel?: React.ReactNode;
  note?: (q: Question) => string | undefined;
  /** 3 when the cards sit under a section heading of their own (teacher pages). */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const options = (q: Question) => [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = (q: Question) => Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  return (
    <ol className="space-y-6">
      {sample.map((q, n) => (
        <li key={q.questionId} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          {note?.(q) && <p className="mb-2 text-sm font-semibold text-brand-dark">{note(q)}</p>}
          <Heading className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-4">
            {n + 1}. {q.question}
          </Heading>
          <ul className="space-y-2 mb-4">
            {options(q).map((opt, i) => (
              <li
                key={i}
                className={
                  i === key(q)
                    ? "rounded-lg border border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950 px-3 py-2 text-green-900 dark:text-green-100"
                    : "rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-2 text-gray-700 dark:text-gray-200"
                }
              >
                <span className="font-semibold mr-2">{LETTERS[i]}.</span>
                {opt}
              </li>
            ))}
          </ul>
          <p className="text-gray-700 dark:text-gray-200">
            <strong className="text-gray-900 dark:text-gray-50">{answerLabel}: {LETTERS[key(q)]}.</strong> {q.explanation}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** A Quiz node for any list of questions shown with answers. */
export function quizJsonLd(url: string, name: string, about: string, sample: Question[]) {
  const options = (q: Question) => [q.optionA, q.optionB, q.optionC, q.optionD];
  const key = (q: Question) => Math.max(0, LETTERS.indexOf(q.correctAnswer as (typeof LETTERS)[number]));
  return {
    "@type": "Quiz",
    "@id": `${url}#questions`,
    name,
    about,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    hasPart: sample.map((q) => ({
      "@type": "Question",
      eduQuestionType: "Multiple choice",
      text: q.question,
      acceptedAnswer: { "@type": "Answer", text: options(q)[key(q)] },
      suggestedAnswer: options(q).filter((_, i) => i !== key(q)).map((text) => ({ "@type": "Answer", text })),
      comment: { "@type": "Comment", text: q.explanation },
    })),
  };
}
