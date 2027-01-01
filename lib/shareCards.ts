import { TEST_CATALOG } from "./testCatalog";
import { REGIONS } from "./region";
import { EXAMS_V2 } from "./v2/registry";
import { hasSpanishV2 } from "./v2/languages";
import { SPANISH_LANDING_CONTENT } from "./v2/spanishLandingContent";
import { states } from "@/data/states";
import { examBaseLanguage, examLanguage, getExamById, localizeExam } from "./exams";
import { isLanguage } from "@/i18n";
import { hasTigerSet } from "./tigerAssets";
import { EXAM_SHARE_COPY } from "./shareCardCopy";

export interface ShareCard {
  title: string;
  description: string;
  lines?: string[];
  descriptionLines?: string[];
  footer: string;
  color: string;
  tint: string;
  mascots: string[];
  /** "search": a homepage card drawn like the homepage (wordmark, search box,
   *  weekly answers). "teach": the class page card. Unset: the exam card. */
  kind?: "search" | "teach";
  /** The line under the wordmark on a search card. */
  tagline?: string;
}

const general = { footer: "Free practice. Every answer explained.", color: "#B84B05", tint: "#FFF0DF" };
const hubs: Record<string, ShareCard> = {
  home: { title: "Practice tests for any exam. Start free.", description: "Driving, school, healthcare and work. Learn with every answer.", footer: "tigertest.io", color: "#C34D07", tint: "#FFF0DE", mascots: [], kind: "search", tagline: "Any test, anywhere. Start free." },
  tests: { title: `${TEST_CATALOG.length} free practice tests`, lines: [`${TEST_CATALOG.length} free`, "practice tests"], description: `Driving, school, healthcare, IT and trades, in ${REGIONS.length} countries. Every answer explained.`, footer: "See them all at tigertest.io/tests", color: "#C34D07", tint: "#FFF0DE", mascots: ["sat", "nclex", "dmv"] },
  teach: { title: "Free practice tests for your whole class", lines: ["Free practice tests", "for your whole class"], description: "Post one link. See who practiced and what your class keeps getting wrong.", footer: "Make a class at tigertest.io/teach", color: "#C34D07", tint: "#FFF0DE", mascots: [], kind: "teach" },
  uk: { title: "Free UK practice tests", lines: ["Free UK", "practice tests"], description: "Driving theory, GCSEs, school entrance and workplace certificates.", footer: "Find your test at tigertest.io/uk", color: "#1E4F91", tint: "#EAF1FC", mascots: ["ks2", "uksia", "gcsemaths"] },
  ca: { title: "Free Canadian practice tests", lines: ["Free Canadian", "practice tests"], description: "Driving knowledge, school assessments, healthcare and Red Seal trades.", footer: "Find your test at tigertest.io/ca", color: "#B02D38", tint: "#FCEDEF", mascots: ["osslt", "rexpn", "caelec"] },
  au: { title: "Free Australian practice tests", lines: ["Free Australian", "practice tests"], description: "Learner licences, NAPLAN, selective entry and workplace certificates.", footer: "Find your test at tigertest.io/au", color: "#17644B", tint: "#E7F5ED", mascots: ["naplan", "auforklift", "auwhite"] },
  in: { title: "Free practice tests for India", lines: ["Free practice tests", "for India"], description: "Learner's licence, government jobs, JEE, NEET and teacher tests.", footer: "Find your test at tigertest.io/in", color: "#B35A00", tint: "#FFF3E0", mascots: ["dmv", "nclex", "aws"] },
  ie: { title: "Free practice tests for Ireland", lines: ["Free practice tests", "for Ireland"], description: "Car, truck and bus theory tests, Safe Pass, SPSV, QFA, PSA security and IT certifications.", footer: "Find your test at tigertest.io/ie", color: "#13704A", tint: "#E6F5EC", mascots: ["dmv", "sat", "aws"] },
  nz: { title: "Free practice tests for New Zealand", lines: ["Free practice tests", "for New Zealand"], description: "Car, motorcycle and Class 2 learner tests, firearms, the LCQ, nursing State Finals and IT certifications.", footer: "Find your test at tigertest.io/nz", color: "#1F2A44", tint: "#ECEFF6", mascots: ["dmv", "sat", "aws"] },
  ph: { title: "Free practice tests for the Philippines", lines: ["Free practice tests", "for the Philippines"], description: "LTO exam, Civil Service Exam, LET, PRC board exams and NAPOLCOM.", footer: "Find your test at tigertest.io/ph", color: "#1F3A5F", tint: "#EAF0F7", mascots: ["dmv", "sat", "aws"] },
  my: { title: "Free practice tests for Malaysia", lines: ["Free practice tests", "for Malaysia"], description: "KPP01 theory test, PCEIA insurance exam and IT certifications.", footer: "Find your test at tigertest.io/my", color: "#7A1FA2", tint: "#F5EAFA", mascots: ["dmv", "sat", "aws"] },
  sg: { title: "Free practice tests for Singapore", lines: ["Free practice tests", "for Singapore"], description: "Basic, Final and Riding Theory Tests, RES, RES5, TDVL and PDVL and IT certifications.", footer: "Find your test at tigertest.io/sg", color: "#A30000", tint: "#FCEBEB", mascots: ["dmv", "sat", "aws"] },
  hk: { title: "Free practice tests for Hong Kong", lines: ["Free practice tests", "for Hong Kong"], description: "Driving theory test, IIQE, LE Paper 1 and IT certifications.", footer: "Find your test at tigertest.io/hk", color: "#A3007A", tint: "#FBE9F5", mascots: ["dmv", "sat", "aws"] },
  ae: { title: "Free practice tests for the UAE", lines: ["Free practice tests", "for the UAE"], description: "Driving theory test, SIRA guard exam and IT certifications.", footer: "Find your test at tigertest.io/ae", color: "#0C6B52", tint: "#E6F5F0", mascots: ["dmv", "sat", "aws"] },
  za: { title: "Free practice tests for South Africa", lines: ["Free practice tests", "for South Africa"], description: "K53 learner's tests, RE5, SAPS and PSIRA security officer grades.", footer: "Find your test at tigertest.io/za", color: "#4F7408", tint: "#F0F6E3", mascots: ["dmv", "sat", "aws"] },
  ng: { title: "Free practice tests for Nigeria", lines: ["Free practice tests", "for Nigeria"], description: "JAMB UTME, recruitment tests, the TRCN PQE and the driving test.", footer: "Find your test at tigertest.io/ng", color: "#1B6B20", tint: "#E8F4E9", mascots: ["dmv", "sat", "aws"] },
  pk: { title: "Free practice tests for Pakistan", lines: ["Free practice tests", "for Pakistan"], description: "Driving licence, PPSC, police, Army, PAF, PMDC NRE and PNMC tests.", footer: "Find your test at tigertest.io/pk", color: "#0B5E3A", tint: "#E6F4EC", mascots: ["dmv", "sat", "aws"] },
  ke: { title: "Free practice tests for Kenya", lines: ["Free practice tests", "for Kenya"], description: "NTSA driving test, NCK nursing exam and IT certifications.", footer: "Find your test at tigertest.io/ke", color: "#066A6E", tint: "#E4F4F5", mascots: ["dmv", "sat", "aws"] },
  es: { title: "Free practice tests for Spain", lines: ["Free practice tests", "for Spain"], description: "DGT theory exam in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/es", color: "#970C1F", tint: "#FDEDEF", mascots: ["dmv", "sat", "aws"] },
  pt: { title: "Free practice tests for Portugal", lines: ["Free practice tests", "for Portugal"], description: "IMT theory exam in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/pt", color: "#0B8425", tint: "#EDFDF0", mascots: ["dmv", "sat", "aws"] },
  ro: { title: "Free practice tests for Romania", lines: ["Free practice tests", "for Romania"], description: "Category B theory exam in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/ro", color: "#041295", tint: "#EDEEFD", mascots: ["dmv", "sat", "aws"] },
  se: { title: "Free practice tests for Sweden", lines: ["Free practice tests", "for Sweden"], description: "Kunskapsprov B in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/se", color: "#0A4C76", tint: "#EDF7FD", mascots: ["dmv", "sat", "aws"] },
  gr: { title: "Free practice tests for Greece", lines: ["Free practice tests", "for Greece"], description: "Category B theory test in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/gr", color: "#3575B6", tint: "#EFF5FA", mascots: ["dmv", "sat", "aws"] },
  dk: { title: "Free practice tests for Denmark", lines: ["Free practice tests", "for Denmark"], description: "Teoriprøve in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/dk", color: "#82172C", tint: "#FCEEF1", mascots: ["dmv", "sat", "aws"] },
  hu: { title: "Free practice tests for Hungary", lines: ["Free practice tests", "for Hungary"], description: "KRESZ theory exam in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/hu", color: "#568159", tint: "#F3F7F3", mascots: ["dmv", "sat", "aws"] },
  be: { title: "Free practice tests for Belgium", lines: ["Free practice tests", "for Belgium"], description: "Category B theory exam in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/be", color: "#857300", tint: "#FDFBED", mascots: ["dmv", "sat", "aws"] },
  fi: { title: "Free practice tests for Finland", lines: ["Free practice tests", "for Finland"], description: "Teoriakoe in English, college entrance and IT certifications.", footer: "Find your test at tigertest.io/fi", color: "#002385", tint: "#EDF1FD", mascots: ["dmv", "sat", "aws"] },
  de: { title: "Kostenlose Übungstests für Deutschland", lines: ["Kostenlose", "Übungstests für", "Deutschland"], description: "Führerschein-Theorie und Zertifizierungen. Jede Antwort erklärt.", footer: "Finde deinen Test auf tigertest.io/de", color: "#1F1F1F", tint: "#F2F2F2", mascots: ["dmv", "sat", "aws"] },
  it: { title: "Test di pratica gratuiti per l'Italia", lines: ["Test di pratica", "gratuiti per", "l'Italia"], description: "Quiz patente B e certificazioni di italiano B1. Ogni risposta spiegata.", footer: "Trova il tuo test su tigertest.io/it", color: "#00703C", tint: "#EDF8F2", mascots: ["dmv", "sat", "aws"] },
  fr: { title: "Tests d'entraînement gratuits pour la France", lines: ["Tests d'entraînement", "gratuits pour", "la France"], description: "Le code de la route pour le permis B. Chaque réponse expliquée.", footer: "Trouve ton test sur tigertest.io/fr", color: "#00136F", tint: "#EDEFFD", mascots: ["dmv", "sat", "aws"] },
  ch: { title: "Free practice tests for Switzerland", lines: ["Free practice tests", "for Switzerland"], description: "The Swiss basic theory test for a car licence, in English.", footer: "Find your test at tigertest.io/ch", color: "#700006", tint: "#FDEDED", mascots: ["dmv", "sat", "aws"] },
  // Country homepages added after the first hub set (Nov 2026); without a card /og/<code> returned 404.
  sa: { title: "Saudi driving theory practice tests", lines: ["Saudi driving", "theory practice"], description: "The theory test at your driving school: Traffic Law, road signs and signals. Free to start.", footer: "Find your test at tigertest.io/sa", color: "#00573A", tint: "#E6F3EC", mascots: ["dmv", "sat", "aws"] },
  kr: { title: "Practice tests for South Korea", lines: ["Practice tests", "for South Korea"], description: "Study for the Basic Korean History Proficiency Test, AWS, Azure and PMP with questions and explanations in Korean.", footer: "Start free at tigertest.io/kr", color: "#174995", tint: "#EEF5FF", mascots: ["aws", "az900", "pmp"] },
  jp: { title: "Practice tests for Japan", lines: ["Practice tests", "for Japan"], description: "Practise in Japanese for the provisional driving licence, IT Passport and JDLA G exams.", footer: "Start free at tigertest.io/jp", color: "#AC173B", tint: "#FFF0F4", mascots: ["aws", "sat", "dmv"] },
  no: { title: "Øvingsprøver i Norge", lines: ["Øvingsprøver", "i Norge"], description: "Teoriprøve klasse B på bokmål. Start gratis, alle svar forklart.", footer: "Finn prøven din på tigertest.io/no", color: "#A50E2D", tint: "#FCECEF", mascots: ["dmv", "sat", "aws"] },
  pl: { title: "Testy próbne dla Polski", lines: ["Testy próbne", "dla Polski"], description: "Prawo jazdy kat. B i egzaminy zawodowe. Zacznij za darmo, każda odpowiedź wyjaśniona.", footer: "Znajdź swój test na tigertest.io/pl", color: "#B0102A", tint: "#FDEDEF", mascots: ["dmv", "sat", "aws"] },
  mx: { title: "Examen de manejo en México", lines: ["Examen de manejo", "en México"], description: "Practica para la licencia tipo A en Guanajuato con cuatro simulacros de 30 preguntas.", footer: "Empieza gratis en tigertest.io/mx", color: "#006847", tint: "#EBF8EF", mascots: ["dmv"] },
  br: { title: "Simulados para a 1ª fase da OAB", lines: ["Simulados para a", "1ª fase da OAB"], description: "Pratique com questões originais e respostas comentadas. Comece grátis.", footer: "Estude em tigertest.io/br", color: "#006447", tint: "#EBF8EF", mascots: ["lsat"] },
  at: { title: "Übungstests für Österreich", lines: ["Übungstests", "für Österreich"], description: "Führerschein-Theorie Klasse B auf Deutsch. Gratis starten, jede Antwort erklärt.", footer: "Finde deinen Test auf tigertest.io/at", color: "#A6192E", tint: "#FDEDEF", mascots: ["dmv", "sat", "aws"] },
  nl: { title: "Oefenexamens voor Nederland", lines: ["Oefenexamens", "voor Nederland"], description: "CBR theorie-examen auto, motor en bromfiets. Gratis beginnen, elk antwoord uitgelegd.", footer: "Vind je examen op tigertest.io/nl", color: "#1E4785", tint: "#ECF1FA", mascots: ["dmv", "sat", "aws"] },
  // Hub landing /concealed-carry-practice-test (lib/examHubs.ts).
  "concealed-carry": { title: "Free concealed carry practice tests", lines: ["Free concealed carry", "practice tests"], description: "Texas, California, Illinois, New Jersey, Massachusetts and New York. Every answer explained.", footer: "Pick your state at tigertest.io", color: "#3F2A22", tint: "#FAF1EE", mascots: ["security"] },
  mt: { title: "Free practice tests for Malta", lines: ["Free practice tests", "for Malta"], description: "Transport Malta theory test, college entrance and IT certifications.", footer: "Find your test at tigertest.io/mt", color: "#C00C0C", tint: "#FDEDED", mascots: ["dmv", "sat", "aws"] },
};

const dmvCopy: Record<string, { title: (state?: string) => string; description: string; footer: string }> = {
  en: { title: s => s ? `${s} DMV practice tests` : "DMV permit practice tests", description: "Get ready for your permit test with state-specific practice.", footer: general.footer },
  es: { title: s => s ? `DMV de ${s}` : "Exámenes de práctica del DMV", description: "Prepárate para el examen de manejo con preguntas de tu estado.", footer: "Práctica gratis. Cada respuesta explicada." },
  vi: { title: s => s ? `Thi thử DMV ${s}` : "Thi thử bằng lái DMV", description: "Ôn thi bằng lái với câu hỏi phù hợp cho từng tiểu bang.", footer: "Luyện tập miễn phí. Có giải thích đáp án." },
  ko: { title: s => s ? `${s} DMV 모의시험` : "DMV 운전면허 모의시험", description: "주별 문제로 운전면허 필기시험을 준비하세요.", footer: "무료 연습. 모든 정답에 해설 제공." },
  zh: { title: s => s ? `${s} DMV 模拟考试` : "DMV 驾照模拟考试", description: "通过各州的练习题，准备驾照笔试。", footer: "免费练习，每个答案都有解析。" },
};

// The footer line of an exam card in each language a card can be drawn in.
// Inter (the card font) has no CJK glyphs, so ja, ko and zh cards stay English.
const CARD_FOOTERS: Record<string, string> = {
  en: general.footer,
  es: "Práctica gratis. Cada respuesta explicada.",
  vi: "Luyện tập miễn phí. Có giải thích đáp án.",
  de: "Kostenlos üben. Jede Antwort erklärt.",
  fr: "Entraînement gratuit. Chaque réponse expliquée.",
  it: "Esercitazione gratuita. Ogni risposta spiegata.",
  pl: "Darmowe ćwiczenia. Każda odpowiedź wyjaśniona.",
  nl: "Gratis oefenen. Elk antwoord uitgelegd.",
  pt: "Treino gratuito. Cada resposta explicada.",
  sv: "Gratis övning. Varje svar förklaras.",
  da: "Gratis øvelse. Hvert svar forklaret.",
  nb: "Start gratis. Alle svar har en forklaring.",
  fi: "Ilmaista harjoittelua. Jokainen vastaus selitetään.",
  hu: "Ingyenes gyakorlás. Minden válasz elmagyarázva.",
  ro: "Exersare gratuită. Fiecare răspuns explicat.",
  el: "Δωρεάν εξάσκηση. Κάθε απάντηση εξηγείται.",
};

// Versioned card copy is separate from longer search descriptions and bank counts.
export function getShareCard(id: string, language = "en"): ShareCard | undefined {
  if (Object.prototype.hasOwnProperty.call(hubs, id)) {
    const card = hubs[id];
    // English country homepages open on the search, so their cards are drawn like it too.
    const region = REGIONS.find((r) => r.code.toLowerCase() === id);
    if (region && region.code !== "US" && region.lang === "en") {
      return { ...card, kind: "search", tagline: card.title, footer: `tigertest.io/${id}` };
    }
    if (card.kind) return card;
    const split = card.description.indexOf(". ");
    return { ...card, descriptionLines: split >= 0 ? [card.description.slice(0, split + 1), card.description.slice(split + 2)] : undefined };
  }
  if (id === "dmv" || id.startsWith("dmv-")) {
    const state = id === "dmv" ? undefined : states.find(s => s.code.toLowerCase() === id.slice(4));
    if (id !== "dmv" && !state) return undefined;
    const copy = Object.prototype.hasOwnProperty.call(dmvCopy, language) ? dmvCopy[language] : dmvCopy.en;
    return { ...general, title: copy.title(state?.name), description: copy.description, footer: copy.footer, mascots: ["dmv"] };
  }
  const exam = TEST_CATALOG.find(e => e.id === id) ?? getExamById(id);
  if (!exam) return undefined;
  // A registry exam's card is in the asked language when the exam is offered
  // in it, else in its base language (a German exam's card is German), never
  // in a language the card font cannot draw.
  const spanishV2 = language === "es" && hasSpanishV2(id) ? SPANISH_LANDING_CONTENT[id] : undefined;
  const registered = getExamById(id);
  const wanted = registered && isLanguage(language) ? examLanguage(registered, language) : registered ? examBaseLanguage(registered) : "en";
  const cardLang = spanishV2 ? "es" : CARD_FOOTERS[wanted] ? wanted : "en";
  const localized = registered && cardLang !== "en" ? localizeExam(registered, cardLang) : null;
  const copy = spanishV2 ? { title: spanishV2.name, description: spanishV2.intro }
    : localized ? { title: localized.name, description: localized.fullName } : EXAM_SHARE_COPY[id];
  const theme = EXAMS_V2.find(e => e.id === id)?.theme;
  const color = theme ? `hsl(${theme.brand.replace(/ /g, ", ")})` : SHARE_COLORS[id]?.color ?? SHARE_COLORS[id.split("-")[0]]?.color ?? general.color;
  const tint = theme ? `hsl(${theme.brandLight.replace(/ /g, ", ")})` : SHARE_COLORS[id]?.tint ?? SHARE_COLORS[id.split("-")[0]]?.tint ?? general.tint;
  const ink = color.replace(/(hsl\([^,]+,[^,]+,)\s*([\d.]+)%\)/, (_, prefix, lightness) => `${prefix} ${Math.min(35, Number(lightness))}%)`);
  const footer = localized?.locale === "pt-BR" && cardLang === "pt" ? "Comece grátis. Cada resposta tem uma explicação." : CARD_FOOTERS[cardLang];
  return { ...general, footer, title: copy?.title ?? exam.name.replace(/ Practice Tests?$/i, ""), description: copy?.description ?? ("blurb" in exam ? exam.blurb : `Practise ${exam.fullName}. Review the topics to work on next.`), color: ink, tint, mascots: [hasTigerSet(id) ? id : hasTigerSet(id.split("-")[0]) ? id.split("-")[0] : id] };
}

// Light-mode exam brand colours, matching globals.css.
const SHARE_COLORS: Record<string, { color: string; tint: string }> = {
  mxgto: { color: "hsl(97, 5%, 8%)", tint: "hsl(97, 40%, 96%)" },
  ukwolvph: { color: "hsl(3, 87%, 48%)", tint: "hsl(3, 40%, 96%)" },
  "schoolbus": { color: "hsl(12, 14%, 46%)", tint: "hsl(12, 14%, 95%)" },
  "sgpgi": { color: "hsl(248, 86%, 57%)", tint: "hsl(248, 60%, 96%)" },
  "sgm8": { color: "hsl(290, 44%, 51%)", tint: "hsl(290, 44%, 96%)" },
  "nyctlc": { color: "hsl(27, 5%, 30%)", tint: "hsl(27, 5%, 96%)" },
  "flhealth": { color: "hsl(161, 10%, 40%)", tint: "hsl(161, 10%, 96%)" },
  "mtlptv": { color: "hsl(359, 10%, 48%)", tint: "hsl(359, 10%, 95%)" },
  "txlifeonly": { color: "hsl(238, 6%, 40%)", tint: "hsl(238, 6%, 95%)" },
  "ccht": { color: "hsl(280, 24%, 46%)", tint: "hsl(280, 24%, 95%)" },
  "txpersonal": { color: "hsl(174, 8%, 30%)", tint: "hsl(174, 8%, 95%)" },
  "faaama": { color: "hsl(38, 10%, 40%)", tint: "hsl(38, 10%, 95%)" },
  "hklesfi8": { color: "hsl(218, 10%, 42%)", tint: "hsl(218, 10%, 95%)" },
  "hklesfi7": { color: "hsl(122, 6%, 32%)", tint: "hsl(122, 6%, 95%)" },
  "ukif1": { color: "hsl(354, 10%, 34%)", tint: "hsl(354, 10%, 95%)" },
  "ukr01": { color: "hsl(60, 4%, 38%)", tint: "hsl(60, 4%, 95%)" },
  "cloudplus": {
    "color": "hsl(262, 40%, 46%)",
    "tint": "hsl(262, 40%, 96%)"
  },
  "ukgas": {
    "color": "hsl(285, 70%, 26%)",
    "tint": "hsl(285, 70%, 95%)"
  },
  "ukplumb": {
    "color": "hsl(125, 40%, 22%)",
    "tint": "hsl(125, 40%, 95%)"
  },
  "ukwater": {
    "color": "hsl(155, 40%, 22%)",
    "tint": "hsl(155, 40%, 95%)"
  },
  "ukdsc1": {
    "color": "hsl(118, 85%, 18%)",
    "tint": "hsl(118, 85%, 95%)"
  },
  "ukbregs": {
    "color": "hsl(260, 20%, 30%)",
    "tint": "hsl(260, 20%, 95%)"
  },
  "ukrbi": {
    "color": "hsl(310, 40%, 30%)",
    "tint": "hsl(310, 40%, 95%)"
  },
  "ukg3": {
    "color": "hsl(70, 60%, 30%)",
    "tint": "hsl(70, 60%, 95%)"
  },
  "cdl": {
    "color": "hsl(217, 91%, 52.2%)",
    "tint": "hsl(214, 100%, 97%)"
  },
  "htl": {
    "color": "hsl(271, 70%, 50%)",
    "tint": "hsl(270, 100%, 97%)"
  },
  "cst": {
    "color": "hsl(172, 66%, 30.6%)",
    "tint": "hsl(170, 70%, 95%)"
  },
  "cdlx": {
    "color": "hsl(205, 70%, 38%)",
    "tint": "hsl(205, 80%, 95%)"
  },
  "part107": {
    "color": "hsl(199, 89%, 36.3%)",
    "tint": "hsl(199, 95%, 95%)"
  },
  "ham": {
    "color": "hsl(32, 90%, 35.6%)",
    "tint": "hsl(36, 100%, 95%)"
  },
  "epa608": {
    "color": "hsl(150, 60%, 32.2%)",
    "tint": "hsl(150, 60%, 95%)"
  },
  "cna": {
    "color": "hsl(340, 65%, 46%)",
    "tint": "hsl(340, 80%, 96%)"
  },
  "ptcb": {
    "color": "hsl(292, 60%, 50%)",
    "tint": "hsl(292, 80%, 96%)"
  },
  "phleb": {
    "color": "hsl(120, 40%, 36%)",
    "tint": "hsl(120, 55%, 95%)"
  },
  "ccma": {
    "color": "hsl(188, 70%, 32.8%)",
    "tint": "hsl(188, 70%, 95%)"
  },
  "cet": {
    "color": "hsl(8, 72%, 48%)",
    "tint": "hsl(8, 85%, 96%)"
  },
  "danb": {
    "color": "hsl(165, 60%, 31.8%)",
    "tint": "hsl(165, 60%, 95%)"
  },
  "emt": {
    "color": "hsl(240, 55%, 48%)",
    "tint": "hsl(240, 65%, 95%)"
  },
  "foodmgr": {
    "color": "hsl(42, 90%, 31.1%)",
    "tint": "hsl(42, 90%, 95%)"
  },
  "realestate": {
    "color": "hsl(200, 45%, 36%)",
    "tint": "hsl(200, 55%, 95%)"
  },
  "insurance": {
    "color": "hsl(330, 55%, 42%)",
    "tint": "hsl(330, 65%, 95%)"
  },
  "notary": {
    "color": "hsl(35, 45%, 36%)",
    "tint": "hsl(35, 55%, 95%)"
  },
  "teas": {
    "color": "hsl(95, 50%, 33.5%)",
    "tint": "hsl(95, 60%, 95%)"
  },
  "aws": {
    "color": "hsl(20, 90%, 41.4%)",
    "tint": "hsl(20, 90%, 95%)"
  },
  "aplus": {
    "color": "hsl(350, 75%, 44%)",
    "tint": "hsl(350, 85%, 95%)"
  },
  "foodhandler": {
    "color": "hsl(135, 55%, 33.4%)",
    "tint": "hsl(135, 65%, 95%)"
  },
  "boating": {
    "color": "hsl(215, 65%, 32%)",
    "tint": "hsl(215, 75%, 95%)"
  },
  "hunter": {
    "color": "hsl(70, 45%, 32.9%)",
    "tint": "hsl(70, 55%, 95%)"
  },
  "secplus": {
    "color": "hsl(260, 55%, 48%)",
    "tint": "hsl(260, 65%, 95%)"
  },
  "hesi": {
    "color": "hsl(310, 60%, 45%)",
    "tint": "hsl(310, 70%, 95%)"
  },
  "nclex": {
    "color": "hsl(200, 80%, 36%)",
    "tint": "hsl(200, 80%, 95%)"
  },
  "asvab": {
    "color": "hsl(95, 30%, 34%)",
    "tint": "hsl(95, 40%, 95%)"
  },
  "cpr": {
    "color": "hsl(355, 70%, 44%)",
    "tint": "hsl(355, 80%, 95%)"
  },
  "osha": {
    "color": "hsl(205, 55%, 38%)",
    "tint": "hsl(205, 65%, 95%)"
  },
  "forklift": {
    "color": "hsl(42, 80%, 32.3%)",
    "tint": "hsl(42, 80%, 95%)"
  },
  "alcohol": {
    "color": "hsl(345, 55%, 36%)",
    "tint": "hsl(345, 65%, 95%)"
  },
  "sat": {
    "color": "hsl(221, 83%, 45%)",
    "tint": "hsl(221, 100%, 96%)"
  },
  "act": {
    "color": "hsl(350, 70%, 42%)",
    "tint": "hsl(350, 100%, 96%)"
  },
  "accuplacer": {
    "color": "hsl(175, 55%, 32%)",
    "tint": "hsl(175, 65%, 95%)"
  },
  "security": {
    "color": "hsl(222, 35%, 36%)",
    "tint": "hsl(222, 45%, 95%)"
  },
  "lifeguard": {
    "color": "hsl(190, 75%, 33.0%)",
    "tint": "hsl(190, 80%, 95%)"
  },
  "pnc": {
    "color": "hsl(160, 50%, 30%)",
    "tint": "hsl(160, 60%, 95%)"
  },
  "moto": {
    "color": "hsl(355, 72%, 44%)",
    "tint": "hsl(355, 85%, 96%)"
  },
  "civics": {
    "color": "hsl(222, 68%, 42%)",
    "tint": "hsl(222, 85%, 96%)"
  },
  "crcst": {
    "color": "hsl(195, 85%, 34.3%)",
    "tint": "hsl(195, 100%, 95%)"
  },
  "cosmetology": {
    "color": "hsl(320, 60%, 40%)",
    "tint": "hsl(320, 75%, 96%)"
  },
  "vtne": {
    "color": "hsl(158, 60%, 34%)",
    "tint": "hsl(158, 65%, 95%)"
  },
  "auwa": {
    "color": "hsl(150, 60%, 28%)",
    "tint": "hsl(150, 65%, 95%)"
  },
  "camb": {
    "color": "hsl(356, 68%, 40%)",
    "tint": "hsl(356, 65%, 95%)"
  },
  "caon": {
    "color": "hsl(356, 68%, 40%)",
    "tint": "hsl(356, 65%, 95%)"
  },
  "caab": {
    "color": "hsl(356, 68%, 40%)",
    "tint": "hsl(356, 65%, 95%)"
  },
  "ukmoto": {
    "color": "hsl(222, 62%, 38%)",
    "tint": "hsl(222, 65%, 95%)"
  },
  "aunsw": {
    "color": "hsl(150, 60%, 28%)",
    "tint": "hsl(150, 65%, 95%)"
  },
  "cabc": {
    "color": "hsl(356, 68%, 40%)",
    "tint": "hsl(356, 65%, 95%)"
  },
  "ukpcv": {
    "color": "hsl(222, 62%, 38%)",
    "tint": "hsl(222, 65%, 95%)"
  },
  "ukcar": {
    "color": "hsl(222, 62%, 38%)",
    "tint": "hsl(222, 65%, 95%)"
  },
  "ukadi": {
    "color": "hsl(222, 62%, 38%)",
    "tint": "hsl(222, 65%, 95%)"
  },
  "auvic": {
    "color": "hsl(150, 60%, 28%)",
    "tint": "hsl(150, 65%, 95%)"
  },
  "ausa": {
    "color": "hsl(150, 60%, 28%)",
    "tint": "hsl(150, 65%, 95%)"
  },
  "auqld": {
    "color": "hsl(150, 60%, 28%)",
    "tint": "hsl(150, 65%, 95%)"
  },
  "uklgv": {
    "color": "hsl(222, 62%, 38%)",
    "tint": "hsl(222, 65%, 95%)"
  },
  "caqc": {
    "color": "hsl(356, 68%, 40%)",
    "tint": "hsl(356, 65%, 95%)"
  },
  "nclexpn": {
    "color": "hsl(185, 70%, 34%)",
    "tint": "hsl(185, 70%, 95%)"
  },
  "paramedic": {
    "color": "hsl(10, 65%, 42%)",
    "tint": "hsl(10, 75%, 95%)"
  },
  "ged": {
    "color": "hsl(265, 55%, 44%)",
    "tint": "hsl(265, 100%, 96%)"
  },
  "timestables": {
    "color": "hsl(300, 60%, 42%)",
    "tint": "hsl(300, 100%, 96%)"
  },
  "nswsel": {
    "color": "hsl(250, 50%, 42%)",
    "tint": "hsl(250, 100%, 96%)"
  },
  "ks2": {
    "color": "hsl(280, 55%, 44%)",
    "tint": "hsl(280, 100%, 96%)"
  },
  "gcsemaths": {
    "color": "hsl(82, 65%, 28%)",
    "tint": "hsl(82, 70%, 95%)"
  },
  "uksia": {
    "color": "hsl(128, 45%, 30%)",
    "tint": "hsl(128, 45%, 95%)"
  },
  "uk18ed": {
    "color": "hsl(50, 80%, 30%)",
    "tint": "hsl(50, 80%, 95%)"
  },
  "osslt": {
    "color": "hsl(232, 52%, 42%)",
    "tint": "hsl(232, 100%, 96%)"
  },
  "capal": {
    "color": "hsl(110, 38%, 30%)",
    "tint": "hsl(110, 40%, 95%)"
  },
  "caelec": {
    "color": "hsl(60, 70%, 26%)",
    "tint": "hsl(60, 70%, 94%)"
  },
  "rexpn": {
    "color": "hsl(276, 60%, 32%)",
    "tint": "hsl(276, 60%, 95%)"
  },
  "eqao9": {
    "color": "hsl(255, 70%, 32%)",
    "tint": "hsl(255, 70%, 95%)"
  },
  "capsw": {
    "color": "hsl(325, 50%, 30%)",
    "tint": "hsl(325, 50%, 95%)"
  },
  "casfa": {
    "color": "hsl(2, 78%, 31%)",
    "tint": "hsl(2, 75%, 95%)"
  },
  "cawhmis": {
    "color": "hsl(37, 62%, 30%)",
    "tint": "hsl(37, 62%, 95%)"
  },
  "caguard": {
    "color": "hsl(228, 80%, 30%)",
    "tint": "hsl(228, 75%, 95%)"
  },
  "caauto": {
    "color": "hsl(205, 22%, 34%)",
    "tint": "hsl(205, 30%, 95%)"
  },
  "caplumb": {
    "color": "hsl(212, 88%, 30%)",
    "tint": "hsl(212, 75%, 95%)"
  },
  "cacarp": {
    "color": "hsl(24, 50%, 30%)",
    "tint": "hsl(24, 50%, 95%)"
  },
  "caweld": {
    "color": "hsl(16, 85%, 32%)",
    "tint": "hsl(16, 75%, 95%)"
  },
  "naplan": {
    "color": "hsl(142, 64%, 30%)",
    "tint": "hsl(142, 60%, 95%)"
  },
  "auwhite": {
    "color": "hsl(28, 85%, 40%)",
    "tint": "hsl(28, 90%, 95%)"
  },
  "gcsehigher": {
    "color": "hsl(286, 60%, 36%)",
    "tint": "hsl(286, 80%, 96%)"
  },
  "gcsescience": {
    "color": "hsl(103, 58%, 30%)",
    "tint": "hsl(103, 78%, 96%)"
  },
  "gcsecs": {
    "color": "hsl(180, 35%, 34%)",
    "tint": "hsl(180, 55%, 96%)"
  },
  "elevenplus": {
    "color": "hsl(245, 70%, 36%)",
    "tint": "hsl(245, 90%, 96%)"
  },
  "fsmaths": {
    "color": "hsl(15, 45%, 34%)",
    "tint": "hsl(15, 65%, 96%)"
  },
  "cscs": {
    "color": "hsl(46, 50%, 34%)",
    "tint": "hsl(46, 70%, 96%)"
  },
  "ukfood": {
    "color": "hsl(305, 70%, 34%)",
    "tint": "hsl(305, 90%, 96%)"
  },
  "ukaplh": {
    "color": "hsl(335, 70%, 30%)",
    "tint": "hsl(335, 90%, 96%)"
  },
  "ukfaw": {
    "color": "hsl(124, 72%, 30%)",
    "tint": "hsl(124, 92%, 96%)"
  },
  "ukcare": {
    "color": "hsl(315, 35%, 40%)",
    "tint": "hsl(315, 55%, 96%)"
  },
  "naplan7": {
    "color": "hsl(240, 90%, 44%)",
    "tint": "hsl(240, 70%, 96%)"
  },
  "ocnsw": {
    "color": "hsl(325, 90%, 44%)",
    "tint": "hsl(325, 70%, 96%)"
  },
  "vicsel": {
    "color": "hsl(256, 90%, 37%)",
    "tint": "hsl(256, 70%, 96%)"
  },
  "hscmaths": {
    "color": "hsl(168, 38%, 30%)",
    "tint": "hsl(168, 48%, 96%)"
  },
  "aursa": {
    "color": "hsl(352, 40%, 30%)",
    "tint": "hsl(352, 50%, 96%)"
  },
  "aurcg": {
    "color": "hsl(269, 40%, 30%)",
    "tint": "hsl(269, 50%, 96%)"
  },
  "aufss": {
    "color": "hsl(95, 75%, 29%)",
    "tint": "hsl(95, 70%, 96%)"
  },
  "aufirstaid": {
    "color": "hsl(3, 45%, 44%)",
    "tint": "hsl(3, 55%, 96%)"
  },
  "auforklift": {
    "color": "hsl(21, 55%, 42%)",
    "tint": "hsl(21, 65%, 96%)"
  },
  "auwah": {
    "color": "hsl(208, 90%, 43%)",
    "tint": "hsl(208, 70%, 96%)"
  },
  "uklitu": {
    "color": "hsl(229, 100%, 42%)",
    "tint": "hsl(229, 70%, 96%)"
  },
  "cacit": {
    "color": "hsl(340, 90%, 32%)",
    "tint": "hsl(340, 70%, 96%)"
  },
  "aucit": {
    "color": "hsl(144, 90%, 30%)",
    "tint": "hsl(144, 70%, 96%)"
  },
  "gulfrn": {
    "color": "hsl(69, 75%, 30%)",
    "tint": "hsl(69, 70%, 96%)"
  },
  "inrto": {
    "color": "hsl(116, 85%, 30%)",
    "tint": "hsl(116, 70%, 96%)"
  },
  "awssaa": {
    "color": "hsl(235, 30%, 32%)",
    "tint": "hsl(235, 70%, 96%)"
  },
  "awssap": {
    "color": "hsl(230, 70%, 54%)",
    "tint": "hsl(230, 60%, 96%)"
  },
  "az900": {
    "color": "hsl(248, 90%, 32%)",
    "tint": "hsl(248, 70%, 96%)"
  },
  "sc900": {
    "color": "hsl(241, 15%, 26%)",
    "tint": "hsl(241, 15%, 96%)"
  },
  "safe": {
    "color": "hsl(290, 15%, 32%)",
    "tint": "hsl(290, 15%, 96%)"
  },
  "ccst": {
    "color": "hsl(264, 65%, 14%)",
    "tint": "hsl(264, 65%, 96%)"
  },
  "faacax": {
    "color": "hsl(208, 10%, 42%)",
    "tint": "hsl(208, 10%, 96%)"
  },
  "serverplus": {
    "color": "hsl(225, 20%, 14%)",
    "tint": "hsl(225, 20%, 96%)"
  },
  "techplus": {
    "color": "hsl(350, 60%, 14%)",
    "tint": "hsl(350, 60%, 96%)"
  },
  "crisc": {
    "color": "hsl(8, 35%, 14%)",
    "tint": "hsl(8, 35%, 96%)"
  },
  "cism": {
    "color": "hsl(274, 70%, 14%)",
    "tint": "hsl(274, 70%, 96%)"
  },
  "projectplus": {
    "color": "hsl(250, 45%, 14%)",
    "tint": "hsl(250, 45%, 96%)"
  },
  "dataplus": {
    "color": "hsl(152, 75%, 14%)",
    "tint": "hsl(152, 75%, 96%)"
  },
  "dp900": {
    "color": "hsl(156, 55%, 14%)",
    "tint": "hsl(156, 55%, 96%)"
  },
  "az104": {
    "color": "hsl(221, 85%, 14%)",
    "tint": "hsl(221, 85%, 96%)"
  },
  "sc200": {
    "color": "hsl(249, 45%, 22%)",
    "tint": "hsl(249, 45%, 96%)"
  },
  "prince2": {
    "color": "hsl(262, 35%, 20%)",
    "tint": "hsl(262, 35%, 96%)"
  },
  "isc2cc": {
    "color": "hsl(203, 85%, 16%)",
    "tint": "hsl(203, 85%, 96%)"
  },
  "ccna": {
    "color": "hsl(191, 45%, 30%)",
    "tint": "hsl(191, 70%, 96%)"
  },
  "uknmc": {
    "color": "hsl(289, 90%, 44%)",
    "tint": "hsl(289, 70%, 96%)"
  },
  "pmp": {
    "color": "hsl(305, 90%, 44%)",
    "tint": "hsl(305, 70%, 96%)"
  },
  "nasm": {
    "color": "hsl(12, 90%, 46%)",
    "tint": "hsl(12, 80%, 96%)"
  },
  "rbt": {
    "color": "hsl(318, 80%, 40%)",
    "tint": "hsl(318, 80%, 96%)"
  },
  "cpc": {
    "color": "hsl(280, 40%, 43%)",
    "tint": "hsl(280, 40%, 96%)"
  },
  "cca": {
    "color": "hsl(188, 62%, 40%)",
    "tint": "hsl(188, 62%, 96%)"
  },
  "jelec": {
    "color": "hsl(36, 90%, 28%)",
    "tint": "hsl(36, 80%, 96%)"
  },
  "barber": {
    "color": "hsl(4, 60%, 31%)",
    "tint": "hsl(4, 60%, 96%)"
  },
  "ffi": {
    "color": "hsl(22, 40%, 43%)",
    "tint": "hsl(22, 40%, 96%)"
  },
  "police": {
    "color": "hsl(226, 70%, 28%)",
    "tint": "hsl(226, 70%, 96%)"
  },
  "sie": {
    "color": "hsl(204, 60%, 28%)",
    "tint": "hsl(204, 60%, 96%)"
  },
  "series7": {
    "color": "hsl(212, 90%, 43%)",
    "tint": "hsl(212, 80%, 96%)"
  },
  "cpafar": {
    "color": "hsl(147, 35%, 38%)",
    "tint": "hsl(147, 35%, 96%)"
  },
  "cpareg": {
    "color": "hsl(170, 23%, 30%)",
    "tint": "hsl(170, 25%, 96%)"
  },
  "nmls": {
    "color": "hsl(48, 35%, 36%)",
    "tint": "hsl(48, 35%, 96%)"
  },
  "series65": {
    "color": "hsl(161, 15%, 32%)",
    "tint": "hsl(161, 25%, 96%)"
  },
  "series63": {
    "color": "hsl(203, 25%, 42%)",
    "tint": "hsl(203, 25%, 96%)"
  },
  "aswb": {
    "color": "hsl(290, 35%, 42%)",
    "tint": "hsl(290, 50%, 96%)"
  },
  "arrt": {
    "color": "hsl(191, 100%, 28%)",
    "tint": "hsl(191, 60%, 96%)"
  },
  "nce": {
    "color": "hsl(265, 20%, 40%)",
    "tint": "hsl(265, 30%, 96%)"
  },
  "texesppr": {
    "color": "hsl(352, 40%, 38%)",
    "tint": "hsl(352, 45%, 96%)"
  },
  "praxisplt": {
    "color": "hsl(57, 50%, 29%)",
    "tint": "hsl(57, 50%, 96%)"
  },
  "cma": {
    "color": "hsl(330, 35%, 32%)",
    "tint": "hsl(330, 35%, 96%)"
  },
  "rma": {
    "color": "hsl(72, 85%, 26%)",
    "tint": "hsl(72, 50%, 95%)"
  },
  "nhie": {
    "color": "hsl(30, 35%, 28%)",
    "tint": "hsl(30, 35%, 96%)"
  },
  "txadjuster": {
    "color": "hsl(343, 35%, 32%)",
    "tint": "hsl(343, 35%, 96%)"
  },
  "ccaf": {
    "color": "hsl(12, 60%, 38%)",
    "tint": "hsl(12, 50%, 96%)"
  },
  "sfadmin": {
    "color": "hsl(238, 80%, 28%)",
    "tint": "hsl(238, 50%, 96%)"
  },
  "cfal1": {
    "color": "hsl(220, 25%, 26%)",
    "tint": "hsl(220, 25%, 96%)"
  },
  "cpaaud": {
    "color": "hsl(152, 15%, 30%)",
    "tint": "hsl(152, 15%, 96%)"
  },
  "accafa": {
    "color": "hsl(341, 70%, 38%)",
    "tint": "hsl(341, 50%, 96%)"
  },
  "aatl2": {
    "color": "hsl(270, 25%, 32%)",
    "tint": "hsl(270, 25%, 96%)"
  },
  "nbdhe": {
    "color": "hsl(180, 40%, 26%)",
    "tint": "hsl(180, 40%, 96%)"
  },
  "nptepta": {
    "color": "hsl(100, 30%, 26%)",
    "tint": "hsl(100, 30%, 96%)"
  },
  "aswbclin": {
    "color": "hsl(300, 20%, 34%)",
    "tint": "hsl(300, 20%, 96%)"
  },
  "phr": {
    "color": "hsl(200, 45%, 28%)",
    "tint": "hsl(200, 45%, 96%)"
  },
  "cisa": {
    "color": "hsl(250, 20%, 32%)",
    "tint": "hsl(250, 20%, 96%)"
  },
  "fortigate": {
    "color": "hsl(355, 25%, 28%)",
    "tint": "hsl(355, 25%, 96%)"
  },
  "cssgb": {
    "color": "hsl(14, 50%, 26%)",
    "tint": "hsl(14, 50%, 96%)"
  },
  "ccs": {
    "color": "hsl(193, 30%, 26%)",
    "tint": "hsl(193, 30%, 96%)"
  },
  "rdexam": {
    "color": "hsl(91, 20%, 26%)",
    "tint": "hsl(91, 20%, 96%)"
  },
  "ccrn": {
    "color": "hsl(252, 25%, 46%)",
    "tint": "hsl(252, 25%, 96%)"
  },
  "praxis5001": {
    "color": "hsl(39, 40%, 26%)",
    "tint": "hsl(39, 40%, 96%)"
  },
  "fladjuster": {
    "color": "hsl(320, 30%, 30%)",
    "tint": "hsl(320, 30%, 96%)"
  },
  "llqp": {
    "color": "hsl(5, 45%, 28%)",
    "tint": "hsl(5, 45%, 96%)"
  },
  "cemap": {
    "color": "hsl(203, 30%, 26%)",
    "tint": "hsl(203, 30%, 96%)"
  },
  "ukcemap2": {
    "color": "hsl(295, 30%, 18%)",
    "tint": "hsl(295, 30%, 96%)"
  },
  "sgftt": {
    "color": "hsl(0, 70%, 22%)",
    "tint": "hsl(0, 50%, 95%)"
  },
  "sgres": {
    "color": "hsl(350, 70%, 22%)",
    "tint": "hsl(350, 70%, 96%)"
  },
  "hkiiqe1": {
    "color": "hsl(215, 70%, 22%)",
    "tint": "hsl(215, 70%, 96%)"
  },
  "hklesfi1": {
    "color": "hsl(275, 70%, 22%)",
    "tint": "hsl(275, 70%, 96%)"
  },
  "nzfirearms": {
    "color": "hsl(30, 55%, 22%)",
    "tint": "hsl(30, 55%, 96%)"
  },
  "nzlcq": {
    "color": "hsl(340, 70%, 22%)",
    "tint": "hsl(340, 70%, 96%)"
  },
  "aerera": {
    "color": "hsl(94, 60%, 26%)",
    "tint": "hsl(94, 60%, 96%)"
  },
  "aesira": {
    "color": "hsl(220, 55%, 22%)",
    "tint": "hsl(220, 55%, 96%)"
  },
  "mypce": {
    "color": "hsl(230, 25%, 22%)",
    "tint": "hsl(230, 25%, 96%)"
  },
  "kenck": {
    "color": "hsl(160, 55%, 22%)",
    "tint": "hsl(160, 55%, 96%)"
  },
  "iedttcv": {
    "color": "hsl(140, 70%, 22%)",
    "tint": "hsl(140, 70%, 96%)"
  },
  "pcoc": {
    "color": "hsl(220, 50%, 46%)",
    "tint": "hsl(220, 50%, 96%)"
  },
  "cask": {
    "color": "hsl(84, 50%, 28%)",
    "tint": "hsl(84, 50%, 96%)"
  },
  "cans": {
    "color": "hsl(222, 90%, 46%)",
    "tint": "hsl(222, 80%, 96%)"
  },
  "ukcabseru": {
    "color": "hsl(214, 9%, 17%)",
    "tint": "hsl(214, 9%, 96%)"
  },
  "ukseru": {
    "color": "hsl(232, 80%, 43%)",
    "tint": "hsl(232, 80%, 96%)"
  },
  "nzroad": {
    "color": "hsl(204, 90%, 40%)",
    "tint": "hsl(204, 80%, 96%)"
  },
  "iedtt": {
    "color": "hsl(142, 40%, 28%)",
    "tint": "hsl(142, 40%, 96%)"
  },
  "phlto": {
    "color": "hsl(212, 40%, 26%)",
    "tint": "hsl(212, 40%, 95%)"
  },
  "zak53": {
    "color": "hsl(81, 90%, 30%)",
    "tint": "hsl(81, 60%, 95%)"
  },
  "zak53c3": {
    "color": "hsl(38, 70%, 22%)",
    "tint": "hsl(38, 50%, 95%)"
  },
  "sgbtt": {
    "color": "hsl(0, 100%, 32%)",
    "tint": "hsl(0, 70%, 96%)"
  },
  "aerta": {
    "color": "hsl(162, 80%, 26%)",
    "tint": "hsl(162, 55%, 95%)"
  },
  "ngfrsc": {
    "color": "hsl(123, 60%, 26%)",
    "tint": "hsl(123, 45%, 95%)"
  },
  "kentsa": {
    "color": "hsl(182, 90%, 26%)",
    "tint": "hsl(182, 60%, 95%)"
  },
  "mykpp": {
    "color": "hsl(280, 100%, 48%)",
    "tint": "hsl(280, 80%, 96%)"
  },
  "hkdrive": {
    "color": "hsl(314, 100%, 42%)",
    "tint": "hsl(314, 80%, 96%)"
  },
  "pkdrive": {
    "color": "hsl(152, 75%, 30%)",
    "tint": "hsl(152, 75%, 96%)"
  },
  "esdgt": {
    "color": "hsl(352, 85%, 32%)",
    "tint": "hsl(352, 80%, 96%)"
  },
  "ptimt": {
    "color": "hsl(133, 85%, 28%)",
    "tint": "hsl(133, 80%, 96%)"
  },
  "ptmoto": {
    "color": "hsl(14, 100%, 30%)",
    "tint": "hsl(14, 80%, 96%)"
  },
  "bedriving": {
    "color": "hsl(52, 100%, 26%)",
    "tint": "hsl(52, 80%, 96%)"
  },
  "dkteori": {
    "color": "hsl(348, 70%, 30%)",
    "tint": "hsl(348, 70%, 96%)"
  },
  "dkmoto": {
    "color": "hsl(12, 85%, 24%)",
    "tint": "hsl(12, 85%, 96%)"
  },
  "dktruck": {
    "color": "hsl(331, 85%, 30%)",
    "tint": "hsl(331, 70%, 96%)"
  },
  "setrafik": {
    "color": "hsl(203, 85%, 25%)",
    "tint": "hsl(203, 80%, 96%)"
  },
  "fitheory": {
    "color": "hsl(224, 100%, 26%)",
    "tint": "hsl(224, 80%, 96%)"
  },
  "fimoto": {
    "color": "hsl(12, 70%, 22%)",
    "tint": "hsl(12, 80%, 96%)"
  },
  "fitruck": {
    "color": "hsl(35, 40%, 18%)",
    "tint": "hsl(35, 80%, 96%)"
  },
  "fihygiene": {
    "color": "hsl(172, 90%, 22%)",
    "tint": "hsl(172, 80%, 96%)"
  },
  "grdriving": {
    "color": "hsl(210, 55%, 46%)",
    "tint": "hsl(210, 55%, 96%)"
  },
  "grmoto": {
    "color": "hsl(16, 35%, 22%)",
    "tint": "hsl(16, 40%, 96%)"
  },
  "bemoto": {
    "color": "hsl(21, 65%, 22%)",
    "tint": "hsl(21, 60%, 95%)"
  },
  "bevracht": {
    "color": "hsl(214, 25%, 18%)",
    "tint": "hsl(214, 30%, 96%)"
  },
  "betoelating": {
    "color": "hsl(202, 100%, 18%)",
    "tint": "hsl(202, 80%, 96%)"
  },
  "befsmavz": {
    "color": "hsl(345, 90%, 20%)",
    "tint": "hsl(345, 70%, 96%)"
  },
  "grcitizen": {
    "color": "hsl(222, 100%, 18%)",
    "tint": "hsl(222, 80%, 96%)"
  },
  "grsecurity": {
    "color": "hsl(240, 50%, 18%)",
    "tint": "hsl(240, 60%, 96%)"
  },
  "grinsure": {
    "color": "hsl(170, 25%, 22%)",
    "tint": "hsl(170, 35%, 95%)"
  },
  "rodrpciv": {
    "color": "hsl(234, 95%, 30%)",
    "tint": "hsl(234, 80%, 96%)"
  },
  "hukresz": {
    "color": "hsl(125, 20%, 42%)",
    "tint": "hsl(125, 20%, 96%)"
  },
  "hukreszmoto": {
    "color": "hsl(160, 25%, 22%)",
    "tint": "hsl(160, 25%, 96%)"
  },
  "hugki": {
    "color": "hsl(40, 25%, 22%)",
    "tint": "hsl(40, 25%, 96%)"
  },
  "huelsoseg": {
    "color": "hsl(345, 20%, 34%)",
    "tint": "hsl(345, 30%, 96%)"
  },
  "hubizt": {
    "color": "hsl(232, 15%, 32%)",
    "tint": "hsl(232, 25%, 96%)"
  },
  "rocpi": {
    "color": "hsl(210, 55%, 20%)",
    "tint": "hsl(210, 50%, 96%)"
  },
  "rotaxi": {
    "color": "hsl(60, 85%, 26%)",
    "tint": "hsl(60, 70%, 95%)"
  },
  "roadmed": {
    "color": "hsl(340, 45%, 24%)",
    "tint": "hsl(340, 40%, 96%)"
  },
  "rorezid": {
    "color": "hsl(194, 75%, 24%)",
    "tint": "hsl(194, 60%, 96%)"
  },
  "mttheory": {
    "color": "hsl(0, 88%, 40%)",
    "tint": "hsl(0, 80%, 96%)"
  },
  "mtmoto": {
    "color": "hsl(5, 50%, 20%)",
    "tint": "hsl(5, 80%, 96%)"
  },
  "detheorie": {
    "color": "hsl(0, 0%, 24%)",
    "tint": "hsl(45, 60%, 96%)"
  },
  "phlet": {
    "color": "hsl(160, 25%, 40%)",
    "tint": "hsl(160, 35%, 95%)"
  },
  "phnle": {
    "color": "hsl(185, 70%, 22%)",
    "tint": "hsl(185, 70%, 96%)"
  },
  "phmedtech": {
    "color": "hsl(170, 70%, 22%)",
    "tint": "hsl(170, 70%, 96%)"
  },
  "phpharm": {
    "color": "hsl(140, 20%, 22%)",
    "tint": "hsl(140, 20%, 96%)"
  },
  "phmidwife": {
    "color": "hsl(330, 70%, 22%)",
    "tint": "hsl(330, 70%, 96%)"
  },
  "phpsychom": {
    "color": "hsl(265, 70%, 22%)",
    "tint": "hsl(265, 70%, 96%)"
  },
  "phnapolcom": {
    "color": "hsl(225, 70%, 20%)",
    "tint": "hsl(225, 70%, 96%)"
  },
  "phnat": {
    "color": "hsl(310, 55%, 32%)",
    "tint": "hsl(310, 55%, 96%)"
  },
  "afpsat": {
    "color": "hsl(85, 70%, 20%)",
    "tint": "hsl(85, 70%, 96%)"
  },
  "phcle": {
    "color": "hsl(350, 50%, 22%)",
    "tint": "hsl(350, 50%, 96%)"
  },
  "phinsurance": {
    "color": "hsl(200, 15%, 22%)",
    "tint": "hsl(200, 15%, 96%)"
  },
  "phrebroker": {
    "color": "hsl(30, 70%, 22%)",
    "tint": "hsl(30, 70%, 96%)"
  },
  "ppsc": {
    "color": "hsl(145, 55%, 18%)",
    "tint": "hsl(145, 55%, 96%)"
  },
  "punjabpolice": {
    "color": "hsl(215, 40%, 18%)",
    "tint": "hsl(215, 40%, 96%)"
  },
  "pakarmy": {
    "color": "hsl(95, 70%, 18%)",
    "tint": "hsl(95, 70%, 96%)"
  },
  "pknle": {
    "color": "hsl(175, 55%, 22%)",
    "tint": "hsl(175, 55%, 96%)"
  },
  "pkpnmc": {
    "color": "hsl(320, 70%, 22%)",
    "tint": "hsl(320, 70%, 96%)"
  },
  "pkpaf": {
    "color": "hsl(205, 70%, 18%)",
    "tint": "hsl(205, 70%, 96%)"
  },
  "zare5": {
    "color": "hsl(40, 55%, 22%)",
    "tint": "hsl(40, 55%, 96%)"
  },
  "zasaps": {
    "color": "hsl(230, 55%, 18%)",
    "tint": "hsl(230, 55%, 96%)"
  },
  "zak53moto": {
    "color": "hsl(25, 40%, 18%)",
    "tint": "hsl(25, 40%, 96%)"
  },
  "zapsira": {
    "color": "hsl(270, 55%, 22%)",
    "tint": "hsl(270, 55%, 96%)"
  },
  "iesafepass": {
    "color": "hsl(50, 85%, 18%)",
    "tint": "hsl(50, 85%, 95%)"
  },
  "iespsv": {
    "color": "hsl(262, 85%, 20%)",
    "tint": "hsl(262, 60%, 96%)"
  },
  "ieqfa": {
    "color": "hsl(165, 40%, 20%)",
    "tint": "hsl(165, 40%, 96%)"
  },
  "iepsa": {
    "color": "hsl(245, 30%, 22%)",
    "tint": "hsl(245, 30%, 96%)"
  },
  "nzmoto": {
    "color": "hsl(12, 85%, 16%)",
    "tint": "hsl(12, 60%, 95%)"
  },
  "nzheavy": {
    "color": "hsl(80, 40%, 20%)",
    "tint": "hsl(80, 40%, 95%)"
  },
  "inbde": {
    "color": "hsl(194, 75%, 16%)",
    "tint": "hsl(194, 45%, 95%)"
  },
  "sgsnb": {
    "color": "hsl(320, 55%, 20%)",
    "tint": "hsl(320, 40%, 95%)"
  },
  "nzsfe": {
    "color": "hsl(305, 30%, 22%)",
    "tint": "hsl(305, 25%, 95%)"
  },
  "nziqn": {
    "color": "hsl(180, 85%, 34%)",
    "tint": "hsl(180, 60%, 95%)"
  },
  "nzensf": {
    "color": "hsl(331, 70%, 38%)",
    "tint": "hsl(331, 60%, 96%)"
  },
  "sgrtt": {
    "color": "hsl(105, 60%, 22%)",
    "tint": "hsl(105, 40%, 95%)"
  },
  "sgm5": {
    "color": "hsl(195, 60%, 18%)",
    "tint": "hsl(195, 60%, 96%)"
  },
  "sgvl": {
    "color": "hsl(290, 55%, 22%)",
    "tint": "hsl(290, 55%, 96%)"
  },
  "ngpolice": {
    "color": "hsl(235, 65%, 30%)",
    "tint": "hsl(235, 75%, 95%)"
  },
  "cdcfib": {
    "color": "hsl(10, 30%, 40%)",
    "tint": "hsl(10, 40%, 95%)"
  },
  "ngarmy": {
    "color": "hsl(80, 18%, 30%)",
    "tint": "hsl(80, 28%, 95%)"
  },
  "ngcustoms": {
    "color": "hsl(184, 20%, 33%)",
    "tint": "hsl(184, 30%, 95%)"
  },
  "trcnpqe": {
    "color": "hsl(170, 20%, 38%)",
    "tint": "hsl(170, 30%, 95%)"
  },
  "nzsecurity": {
    "color": "hsl(250, 65%, 16%)",
    "tint": "hsl(250, 80%, 96%)"
  },
  "caairbrake": {
    "color": "hsl(48, 15%, 38%)",
    "tint": "hsl(48, 15%, 95%)"
  },
  "iehcap": {
    "color": "hsl(148, 90%, 32%)",
    "tint": "hsl(148, 70%, 96%)"
  },
  "cahunteron": {
    "color": "hsl(21, 85%, 20%)",
    "tint": "hsl(21, 60%, 96%)"
  },
  "chtheory": {
    "color": "hsl(357, 100%, 22%)",
    "tint": "hsl(357, 80%, 96%)"
  },
  "smartserve": {
    "color": "hsl(340, 55%, 16%)",
    "tint": "hsl(340, 40%, 95%)"
  },
  "cabcguard": {
    "color": "hsl(239, 15%, 18%)",
    "tint": "hsl(239, 20%, 96%)"
  }
};
