import { overallPercent, percentScale } from "../scales";
import type { ExamV2Config } from "../types";

// TfL publishes the test length and pass mark, but no topic weights.
// Each mock samples six items from each of the six practice topics.
const topics = [
  { key: "fares", domain: "cabFares", name: "Journeys, fares and payment", blurb: "Accept a hiring, use the meter and take payment when a journey ends." },
  { key: "access", domain: "cabAccess", name: "Accessible taxi journeys", blurb: "Practise wheelchair access, assistance dogs and the timing of the meter." },
  { key: "care", domain: "cabCare", name: "Safeguarding and customer service", blurb: "Recognise concerns, support passengers and handle difficult interactions." },
  { key: "ranks", domain: "cabRanks", name: "Stopping, waiting and ranks", blurb: "Apply kerbside restrictions, red-route signs and taxi rank rules." },
  { key: "driving", domain: "cabDriving", name: "Driver safety and safer driving", blurb: "Work through everyday driving decisions and personal safety." },
  { key: "licensing", domain: "cabLicensing", name: "Licensing and the vehicle", blurb: "Check driver identifiers, reporting duties and responsibilities for a rented or owned taxi." },
];

export const UKCABSERU: ExamV2Config = {
  id: "ukcabseru",
  slug: "/london-taxi-seru",
  landingPath: "/london-taxi-seru-practice-test",
  name: "London Taxi Driver SERU Practice Test",
  shortName: "London Taxi SERU",
  fullName: "London Taxi Driver Safety, Equality and Regulatory Understanding Assessment",
  tagline: "Practise the rules for driving a licensed London black cab.",
  icon: "car",
  theme: { brand: "214 13% 25%", brandDark: "214 13% 18%", brandLight: "214 13% 96%" },
  breakSeconds: 0,
  sections: [{
    key: "cabSeru", name: "Taxi driver SERU", shortName: "SERU",
    modules: [{ module: 1, questionCount: 36, timeLimit: 60 * 60 }],
    directions: "Answer all 36 questions. Some ask you to choose two answers, read a passage or fill in a missing word. You can refer to the TfL Taxi Driver Handbook as you work.",
    scale: percentScale(36),
    domains: topics.map((topic) => topic.domain),
  }],
  tests: [
    { number: 1, name: "Practice Test 1" },
    { number: 2, name: "Practice Test 2", heldOut: true },
  ],
  domainLabels: Object.fromEntries(topics.map((topic) => [topic.domain, topic.name])),
  drills: topics.map(({ key, domain, name, blurb }) => ({ key, name, section: "cabSeru", domains: [domain], blurb })),
  composite: { name: "Practice percentage", min: 0, max: 100, combine: overallPercent },
  defaultGoal: 60,
  goalChoices: [60, 70, 80, 90, 100],
  goalNotes: { 60: "TfL pass mark", 70: "70% practice target", 80: "80% practice target", 90: "90% practice target", 100: "Every item correct" },
  testLength: "1 hour",
  copy: {
    completedTitle: "Practice steps complete",
    progressNote: "Work through the six topics, then take a timed mock.",
    scoreLabel: "Practice percentage",
    heroSubs: ["Choose a topic to start.", "Review the explanations for your missed questions.", "Try Practice Test 1.", "Take the second test with fresh questions.", "Review your results by topic."],
    sourceLine: "Original practice based on Transport for London's Taxi Driver Handbook for licensed black-cab drivers.",
    scoreNote: "TfL's pass mark is 60%. Each practice question is worth one mark. A full practice test requires 22 of 36 correct to reach 60%.",
  },
};
