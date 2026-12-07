// The two fact blocks of a translated DMV state landing (es, vi, ko, zh): the
// real test "at a glance" and what the practice holds for that state. The
// English page (app/[slug]/page.tsx) has the same blocks inline. Every value is
// the state's own: data/states.ts, the language's stateLandingData file and
// the state's questions in data/questions.json. A rule no official page has
// confirmed is "" in the data and its row is left out (docs/dmv-state-sources).
import { BookOpen, CheckCircle2, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { State } from "@/types";
import { permitAgeText } from "@/data/states";
import type { StateLandingInfo } from "@/data/stateLandingData";
import DMV_STATE_SOURCES from "@/data/dmvStateSources.json";
import dmvQuestions from "@/data/questions.json";
import { DMV_FREE_COUNTS } from "@/lib/examFreeCounts";

export type DmvLandingLang = "es" | "vi" | "ko" | "zh";

type TopicKey = "gdlLicensing" | "cellPhone" | "duiStateLaws" | "speedLimits" | "stateUnique" | "other";

interface Copy {
  locale: string;
  factsHeading: (name: string, dmv: string) => string;
  labels: { who: string; questions: string; toPass: string; minAge: string; ifFail: string; online: string; manual: string };
  who: (name: string, dmv: string) => string;
  questions: (n: number) => string;
  pass: (n: number, pct: number) => string;
  confirm: [string, string, string];
  pagesRead: (date: string) => string;
  rulesHeading: (name: string) => string;
  manualHeading: string;
  manualBody: (name: string) => [string, string];
  download: (handbook: string) => string;
  includedHeading: (name: string) => string;
  bankBullet: (total: number, general: number, own: number, name: string) => [string, string];
  topicsBullet: (name: string) => string;
  topics: Record<TopicKey, string>;
  topicItem: (label: string, n: number) => string;
  topicJoin: string;
  colon: string;
  testsBullet: (tests: number, real: number, dmv: string, shorter: boolean) => [string, string];
  trainingBullet: [string, string];
  freeBullet: (freeQuestions: number, freeTests: number) => [string, string];
  hero: (total: number, own: number, name: string, handbook: string) => string;
  description: (total: number, own: number, name: string, real: number) => string;
}

const COPY: Record<DmvLandingLang, Copy> = {
  es: {
    locale: "es-US",
    factsHeading: (name, dmv) => `Examen Escrito del ${dmv} de ${name}: Lo Que Necesitas Saber`,
    labels: { who: "Quién da el examen", questions: "Preguntas", toPass: "Para aprobar", minAge: "Edad mínima para el permiso", ifFail: "Si repruebas", online: "Examen en línea", manual: "Manual oficial" },
    who: (name, dmv) => `${dmv} de ${name}`,
    questions: (n) => `${n} preguntas de opción múltiple`,
    pass: (n, pct) => `${n} correctas (${pct}%)`,
    confirm: ["Las reglas cambian, así que confírmalas en el ", "manual oficial", " antes de tu examen."],
    pagesRead: (date) => `Páginas oficiales consultadas el ${date}: `,
    rulesHeading: (name) => `Reglas de ${name} que debes conocer`,
    manualHeading: "Manual Oficial del Conductor",
    manualBody: (name) => [`El examen de permiso de ${name} se basa en el `, `, igual que las preguntas de ${name} de Tigertest. Léelo primero.`],
    download: (handbook) => `Descargar el ${handbook}`,
    includedHeading: (name) => `Qué Incluye Nuestro Examen de Práctica de ${name}`,
    bankBullet: (total, general, own, name) => [`${total} preguntas de práctica`, `${general} sobre las señales, los semáforos y las reglas de tránsito que evalúan todos los estados, y ${own} sobre las leyes propias de ${name}`],
    topicsBullet: (name) => `Leyes de ${name} por tema`,
    topics: { gdlLicensing: "permisos y licencia gradual", cellPhone: "leyes sobre celular y mensajes de texto", duiStateLaws: "leyes sobre alcohol y DUI", speedLimits: "límites de velocidad", stateUnique: "reglas propias del estado", other: "otras leyes estatales" },
    topicItem: (label, n) => `${label} (${n})`,
    topicJoin: ", ",
    colon: ": ",
    testsBullet: (tests, real, dmv, shorter) => [`${tests} exámenes de práctica`, ` de 50 preguntas cada uno. El examen real del ${dmv} tiene ${real}${shorter ? ", así que cada examen de práctica cubre más que el real" : ""}`],
    trainingBullet: ["Series de entrenamiento", " que explican cada respuesta y repiten las preguntas que fallas hasta que las aciertas"],
    freeBullet: (q, t) => ["Gratis para empezar", `: ${q} preguntas y ${t} exámenes de práctica sin cuenta. Premium abre el resto con un solo pago`],
    hero: (total, own, name, handbook) => `${total} preguntas de práctica escritas a partir del ${handbook}, ${own} de ellas sobre las leyes de ${name}. Empieza gratis, sin cuenta.`,
    description: (total, own, name, real) => `Examen de práctica del permiso de ${name}: ${total} preguntas, ${own} sobre las leyes de ${name}. El examen real tiene ${real} preguntas. Empieza gratis, sin cuenta.`,
  },
  vi: {
    locale: "vi-VN",
    factsHeading: (name, dmv) => `Bài thi viết của ${dmv} ${name}: Những điều cần biết`,
    labels: { who: "Cơ quan tổ chức thi", questions: "Số câu hỏi", toPass: "Để đậu", minAge: "Tuổi tối thiểu xin giấy phép", ifFail: "Nếu thi rớt", online: "Thi trực tuyến", manual: "Cẩm nang chính thức" },
    who: (name, dmv) => `${dmv} ${name}`,
    questions: (n) => `${n} câu hỏi trắc nghiệm`,
    pass: (n, pct) => `Đúng ${n} câu (${pct}%)`,
    confirm: ["Quy định có thể thay đổi, vì vậy hãy kiểm tra lại trong ", "cẩm nang chính thức", " trước khi đi thi."],
    pagesRead: (date) => `Các trang chính thức đã đọc ngày ${date}: `,
    rulesHeading: (name) => `Quy định của ${name} cần biết`,
    manualHeading: "Cẩm nang lái xe chính thức",
    manualBody: (name) => [`Bài thi giấy phép của ${name} được soạn từ `, `, và các câu hỏi về ${name} của Tigertest cũng vậy. Hãy đọc cẩm nang trước.`],
    download: (handbook) => `Tải ${handbook}`,
    includedHeading: (name) => `Bài thi thử ${name} của chúng tôi gồm những gì`,
    bankBullet: (total, general, own, name) => [`${total} câu hỏi luyện thi`, `${general} câu về biển báo, tín hiệu và luật giao thông mà tiểu bang nào cũng thi, và ${own} câu về luật riêng của ${name}`],
    topicsBullet: (name) => `Luật ${name} theo chủ đề`,
    topics: { gdlLicensing: "giấy phép và bằng lái theo giai đoạn", cellPhone: "luật về điện thoại và nhắn tin", duiStateLaws: "luật về rượu bia và DUI", speedLimits: "giới hạn tốc độ", stateUnique: "quy định riêng của tiểu bang", other: "luật tiểu bang khác" },
    topicItem: (label, n) => `${label} (${n})`,
    topicJoin: ", ",
    colon: ": ",
    testsBullet: (tests, real, dmv, shorter) => [`${tests} bài thi thử`, `, mỗi bài 50 câu. Bài thi thật của ${dmv} có ${real} câu${shorter ? ", nên mỗi bài thi thử bao quát nhiều hơn bài thi thật" : ""}`],
    trainingBullet: ["Các bộ luyện tập", " giải thích từng đáp án và hỏi lại những câu bạn làm sai cho đến khi bạn làm đúng"],
    freeBullet: (q, t) => ["Bắt đầu miễn phí", `: ${q} câu hỏi và ${t} bài thi thử không cần tài khoản. Premium mở phần còn lại với một lần thanh toán`],
    hero: (total, own, name, handbook) => `${total} câu hỏi luyện thi tiếng Việt soạn từ ${handbook}, trong đó ${own} câu về luật của ${name}. Bắt đầu miễn phí, không cần tài khoản.`,
    description: (total, own, name, real) => `Thi thử bằng lái ${name} bằng tiếng Việt: ${total} câu hỏi, ${own} câu về luật của ${name}. Bài thi thật có ${real} câu. Bắt đầu miễn phí, không cần tài khoản.`,
  },
  ko: {
    locale: "ko-KR",
    factsHeading: (name, dmv) => `${name} ${dmv} 필기시험: 꼭 알아야 할 내용`,
    labels: { who: "시험 주관 기관", questions: "문제 수", toPass: "합격 기준", minAge: "임시 면허 최소 연령", ifFail: "불합격 시", online: "온라인 시험", manual: "공식 교본" },
    who: (name, dmv) => `${name} ${dmv}`,
    questions: (n) => `객관식 ${n}문제`,
    pass: (n, pct) => `${n}문제 정답 (${pct}%)`,
    confirm: ["규정은 바뀔 수 있으니 시험 전에 ", "공식 교본", "에서 다시 확인하세요."],
    pagesRead: (date) => `${date}에 확인한 공식 페이지: `,
    rulesHeading: (name) => `꼭 알아야 할 ${name} 규정`,
    manualHeading: "공식 운전자 교본",
    manualBody: (name) => [`${name} 필기시험은 `, `에서 출제되며, Tigertest의 ${name} 문제도 이 교본을 바탕으로 만들었습니다. 먼저 교본을 읽어 보세요.`],
    download: (handbook) => `${handbook} 내려받기`,
    includedHeading: (name) => `${name} 연습 시험 구성`,
    bankBullet: (total, general, own, name) => [`연습문제 ${total}개`, `모든 주에서 출제되는 표지판, 신호, 도로 규칙 문제 ${general}개와 ${name} 고유 법규 문제 ${own}개`],
    topicsBullet: (name) => `주제별 ${name} 법규`,
    topics: { gdlLicensing: "임시 면허와 단계별 면허 제도", cellPhone: "휴대전화 및 문자 관련 법규", duiStateLaws: "음주운전(DUI) 법규", speedLimits: "제한 속도", stateUnique: "주 고유 규정", other: "기타 주 법규" },
    topicItem: (label, n) => `${label} (${n})`,
    topicJoin: ", ",
    colon: ": ",
    testsBullet: (tests, real, dmv, shorter) => [`모의고사 ${tests}회`, shorter ? `, 회당 50문제. 실제 ${dmv} 시험은 ${real}문제이므로 모의고사 한 회가 실제 시험보다 더 넓은 범위를 다룹니다` : `, 회당 50문제. 실제 ${dmv} 시험은 ${real}문제입니다`],
    trainingBullet: ["훈련 세트", ": 모든 답을 해설하고, 틀린 문제는 맞힐 때까지 다시 출제합니다"],
    freeBullet: (q, t) => ["무료로 시작", `: 계정 없이 ${q}문제와 모의고사 ${t}회를 이용할 수 있습니다. Premium은 한 번 결제로 나머지를 모두 엽니다`],
    hero: (total, own, name, handbook) => `공식 교본(${handbook})을 바탕으로 만든 연습문제 ${total}개, 그중 ${own}개는 ${name} 법규 문제입니다. 계정 없이 무료로 시작하세요.`,
    description: (total, own, name, real) => `${name} 운전면허 필기시험 연습: 연습문제 ${total}개, 그중 ${own}개는 ${name} 법규 문제입니다. 실제 시험은 ${real}문제입니다. 계정 없이 무료로 시작하세요.`,
  },
  zh: {
    locale: "zh-CN",
    factsHeading: (name, dmv) => `${name} ${dmv}笔试须知`,
    labels: { who: "考试机构", questions: "题目数量", toPass: "通过标准", minAge: "学习驾照最低年龄", ifFail: "未通过时", online: "在线考试", manual: "官方手册" },
    who: (name, dmv) => `${name} ${dmv}`,
    questions: (n) => `${n}道选择题`,
    pass: (n, pct) => `答对${n}道（${pct}%）`,
    confirm: ["规定可能变动，考试前请在", "官方手册", "中再次确认。"],
    pagesRead: (date) => `${date}查阅的官方页面：`,
    rulesHeading: (name) => `需要了解的${name}规定`,
    manualHeading: "官方驾驶手册",
    manualBody: (name) => [`${name}的笔试根据`, `出题，Tigertest的${name}题目也是根据这本手册编写的。请先阅读手册。`],
    download: (handbook) => `下载${handbook}`,
    includedHeading: (name) => `${name}模拟考试包含的内容`,
    bankBullet: (total, general, own, name) => [`${total}道练习题`, `其中${general}道是各州都会考的标志、信号和道路规则，${own}道针对${name}本州法规`],
    topicsBullet: (name) => `按主题划分的${name}法规`,
    topics: { gdlLicensing: "学习驾照与分级驾照制度", cellPhone: "手机与发短信法规", duiStateLaws: "酒驾（DUI）法规", speedLimits: "限速", stateUnique: "本州特有规定", other: "其他州法规" },
    topicItem: (label, n) => `${label}（${n}）`,
    topicJoin: "、",
    colon: "：",
    testsBullet: (tests, real, dmv, shorter) => [`${tests}套模拟考试`, `，每套50道题。${dmv}真实考试为${real}道题${shorter ? "，因此每套模拟考试的覆盖面比真实考试更广" : ""}`],
    trainingBullet: ["训练题组", "：每道题都有解析，做错的题会反复出现，直到你答对为止"],
    freeBullet: (q, t) => ["免费开始", `：无需注册即可使用${q}道题和${t}套模拟考试。Premium一次付款即可解锁其余全部内容`],
    hero: (total, own, name, handbook) => `根据${handbook}编写的${total}道练习题，其中${own}道针对${name}法规。免费开始，无需注册。`,
    description: (total, own, name, real) => `${name}驾照笔试练习：${total}道练习题，其中${own}道针对${name}法规。真实考试共${real}道题。免费开始，无需注册。`,
  },
};

const TOPIC_KEYS = new Set(["gdlLicensing", "cellPhone", "duiStateLaws", "speedLimits", "stateUnique"]);

/** How many of the bank's questions are on this state's own law, and their topics by count. */
export function dmvStateQuestionStats(code: string): { count: number; topics: { key: TopicKey; n: number }[] } {
  const counts = new Map<TopicKey, number>();
  let count = 0;
  for (const q of dmvQuestions as { state?: string; category: string }[]) {
    if (q.state !== code) continue;
    count += 1;
    const key = (TOPIC_KEYS.has(q.category) ? q.category : "other") as TopicKey;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return { count, topics: [...counts.entries()].map(([key, n]) => ({ key, n })).sort((a, b) => b.n - a.n) };
}

/** Hero subtitle: the state's own numbers, and "free to start". */
export function dmvStateHeroText(lang: DmvLandingLang, state: State, landingInfo: StateLandingInfo): string {
  return COPY[lang].hero(DMV_FREE_COUNTS.questions, dmvStateQuestionStats(state.code).count, state.name, landingInfo.handbookName);
}

/** Meta description: the same numbers plus the real test's size. */
export function dmvStateDescription(lang: DmvLandingLang, state: State): string {
  return COPY[lang].description(DMV_FREE_COUNTS.questions, dmvStateQuestionStats(state.code).count, state.name, state.writtenTestQuestions);
}

const checkClass = "h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5";

export function DmvStateLandingFacts({ lang, state, landingInfo }: { lang: DmvLandingLang; state: State; landingInfo: StateLandingInfo }) {
  const c = COPY[lang];
  const stats = dmvStateQuestionStats(state.code);
  const total = DMV_FREE_COUNTS.questions;
  const facts = [
    { label: c.labels.who, value: landingInfo.testGivenBy ?? c.who(state.name, state.dmvName) },
    { label: c.labels.questions, value: c.questions(state.writtenTestQuestions) },
    { label: c.labels.toPass, value: landingInfo.passRule ?? c.pass(state.passCount, state.passingScore) },
    { label: c.labels.minAge, value: permitAgeText(state.minPermitAge, lang) },
    { label: c.labels.ifFail, value: landingInfo.retakeInfo },
    { label: c.labels.online, value: landingInfo.onlineTestInfo },
    { label: c.labels.manual, value: landingInfo.handbookName },
  ].filter((fact) => fact.value);
  const sourceCheck = (DMV_STATE_SOURCES as Record<string, { checked: string; sources: { title: string; url: string }[] }>)[state.code];
  const [bankStrong, bankRest] = c.bankBullet(total, total - stats.count, stats.count, state.name);
  const [testsStrong, testsRest] = c.testsBullet(DMV_FREE_COUNTS.tests, state.writtenTestQuestions, state.dmvName, state.writtenTestQuestions < 50);
  const [freeStrong, freeRest] = c.freeBullet(DMV_FREE_COUNTS.freeQuestions, DMV_FREE_COUNTS.freeTests);
  const [manualBefore, manualAfter] = c.manualBody(state.name);
  const bullets: [string, string][] = [
    [bankStrong, `${c.colon}${bankRest}`],
    ...(stats.topics.length > 0
      ? [[c.topicsBullet(state.name), `${c.colon}${stats.topics.map((t) => c.topicItem(c.topics[t.key], t.n)).join(c.topicJoin)}`] as [string, string]]
      : []),
    [testsStrong, testsRest],
    c.trainingBullet,
    [freeStrong, freeRest],
  ];

  return (
    <>
      <Card className="mb-12">
        <CardContent className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">{c.factsHeading(state.name, state.dmvName)}</h2>
          <dl className="divide-y divide-gray-100 dark:divide-gray-800 mb-4">
            {facts.map((fact) => (
              <div key={fact.label} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{fact.label}</dt>
                <dd className="mt-1 sm:mt-0 sm:col-span-2 text-gray-800 dark:text-gray-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
            {c.confirm[0]}
            <a
              href={landingInfo.handbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand-dark hover:text-brand-darker font-medium underline underline-offset-2"
            >
              {c.confirm[1]}
              <ExternalLink className="h-3 w-3" />
            </a>
            {c.confirm[2]}
          </p>
          {sourceCheck && (
            <p className="text-sm text-gray-500 dark:text-gray-400 -mt-4 mb-8">
              {c.pagesRead(new Date(`${sourceCheck.checked}T12:00:00Z`).toLocaleDateString(c.locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }))}
              {sourceCheck.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && ", "}
                  <a href={source.url} target="_blank" rel="noopener noreferrer" lang="en" className="underline underline-offset-2 hover:text-brand-dark">
                    {source.title}
                  </a>
                </span>
              ))}
            </p>
          )}

          <div className="space-y-6">
            {landingInfo.notableRules.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{c.rulesHeading(state.name)}</h3>
                <ul className="space-y-2">
                  {landingInfo.notableRules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-300">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{c.manualHeading}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {manualBefore}
                <strong>{landingInfo.handbookName}</strong>
                {manualAfter}
              </p>
              <a
                href={landingInfo.handbookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-dark hover:text-brand-darker font-medium"
              >
                <BookOpen className="h-4 w-4" />
                {c.download(landingInfo.handbookName)}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-12">
        <CardContent className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">{c.includedHeading(state.name)}</h2>
          <ul className="space-y-4">
            {bullets.map(([strong, rest]) => (
              <li key={strong} className="flex items-start gap-3">
                <CheckCircle2 className={checkClass} />
                <span className="text-gray-700 dark:text-gray-200">
                  <strong>{strong}</strong>
                  {rest}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
