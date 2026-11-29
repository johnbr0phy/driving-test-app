import { ExamV2Config } from "../types";

// Standard TOEIC Listening & Reading, Reading only: IIBC Test Format and
// Content, fetched 2026-11-29. Parts 5/6/7: 30/16/54 questions in 75 minutes.
// Part 7 has 29 single-passage and 25 multiple-passage items. The six drill
// subdivisions are editorial, not official subweights. One freely navigable
// module, no adaptive routing. Sources: tools/toeicread/sources.md.
export const TOEICREAD: ExamV2Config = {
  id: "toeicread",
  slug: "/toeic-reading",
  landingPath: "/toeic-reading-practice-test",
  icon: "book",
  name: "TOEIC Reading Practice Test",
  shortName: "TOEIC Reading",
  fullName: "TOEIC Listening & Reading: Reading Section",
  tagline: "Practise Reading Parts 5 to 7: incomplete sentences, text completion and reading comprehension. Two original 100-question forms, 75 minutes each.",
  theme: { brand: "183 10% 24%", brandDark: "183 10% 17%", brandLight: "183 10% 95%" },
  breakSeconds: 0,
  sections: [{
    key: "read",
    name: "Reading",
    shortName: "Reading",
    modules: [{ module: 1, questionCount: 100, timeLimit: 75 * 60 }],
    directions: "Work through 100 questions in 75 minutes. Choose one answer for each question. **Part 5:** complete each sentence using its grammar and meaning. **Part 6:** read the whole text and choose the word, phrase or sentence that fits each numbered gap. **Part 7:** read each document or group of documents, then answer using the information they provide. For an insertion question, choose the marked location where the sentence fits. You can revisit questions before submitting. These are original practice texts and directions. Drills reuse Practice Test 1; Practice Test 2 contains separate questions. This practice covers Reading only.",
    scale: { min: 0, max: 100, band: 0, table: Array.from({ length: 101 }, (_, raw) => raw) },
    domains: ["toeicGrammar", "toeicVocabulary", "toeicCompletion", "toeicShortTexts", "toeicLongTexts", "toeicMultipleTexts"],
  }],
  tests: [
    { number: 1, name: "Practice Test 1" },
    { number: 2, name: "Practice Test 2", heldOut: true },
  ],
  domainLabels: {
    toeicGrammar: "Incomplete sentences: grammar",
    toeicVocabulary: "Incomplete sentences: vocabulary",
    toeicCompletion: "Text completion",
    toeicShortTexts: "Short single texts",
    toeicLongTexts: "Longer single texts",
    toeicMultipleTexts: "Multiple texts",
  },
  drills: [
    { key: "grammar", name: "Incomplete sentences: grammar", section: "read", domains: ["toeicGrammar"], size: 15, blurb: "Use sentence structure, agreement and verb forms to complete workplace sentences." },
    { key: "vocabulary", name: "Incomplete sentences: vocabulary", section: "read", domains: ["toeicVocabulary"], size: 15, blurb: "Choose words and phrases that fit the meaning and wording of each sentence." },
    { key: "completion", name: "Text completion", section: "read", domains: ["toeicCompletion"], size: 16, blurb: "Follow ideas across a text to complete its words, phrases and sentences." },
    { key: "shortTexts", name: "Short single texts", section: "read", domains: ["toeicShortTexts"], size: 14, blurb: "Read notices, messages and other short documents for details, purpose and implied meaning." },
    { key: "longTexts", name: "Longer single texts", section: "read", domains: ["toeicLongTexts"], size: 15, blurb: "Connect details and ideas within longer workplace documents." },
    { key: "multipleTexts", name: "Multiple texts", section: "read", domains: ["toeicMultipleTexts"], size: 25, blurb: "Compare two or three related documents and use their combined information." },
  ],
  composite: { name: "Practice percent correct", min: 0, max: 100, combine: (sections) => sections[0]?.scaled ?? 0 },
  defaultGoal: 75,
  goalChoices: [50, 60, 70, 75, 80, 85, 90, 95],
  goalNotes: {
    50: "Personal practice goal: 50 of 100 correct",
    60: "Personal practice goal: 60 of 100 correct",
    70: "Personal practice goal: 70 of 100 correct",
    75: "Personal practice goal: 75 of 100 correct",
    80: "Personal practice goal: 80 of 100 correct",
    85: "Personal practice goal: 85 of 100 correct",
    90: "Personal practice goal: 90 of 100 correct",
    95: "Personal practice goal: 95 of 100 correct",
  },
  testLength: "75 min",
  copy: {
    completedTitle: "Practice goal reached",
    progressNote: "Your goal is a personal practice target, not a pass mark or an official score. Six drills reuse the 100 questions in Practice Test 1. Test 2 has 100 separate questions held out of drills.",
    scoreLabel: "Practice percent correct",
    heroSubs: [
      "Six drills and two full Reading tests. Start with incomplete sentences: grammar.",
      "Review missed questions and keep working through the drills.",
      "Practice Test 1 uses the same questions as the drills.",
      "Try the separate questions in Practice Test 2.",
      "You have completed the drills and reached your chosen practice goal on both tests.",
    ],
    sourceLine: "Original Reading practice based on the standard TOEIC Listening & Reading format. TOEIC is a registered trademark of ETS. ETS is not affiliated with and does not sponsor or endorse Tigertest.",
    scoreNote: "Your result is practice percent correct. On a full 100-question form, this is also your raw number correct out of 100. The Reading card shows your actual correct count and total. Optional half-length practice has 50 questions and reports the percentage correct. No official TOEIC score conversion, pass mark or readiness prediction is provided. Reading Parts 5 to 7 only; Listening, Speaking, Writing and adaptive institutional testing are not modelled.",
  },
};
