import { ExamV2Config } from "../types";
import { percentScale, overallPercent } from "../scales";

// NCCPT current outline and August 2026 manual, Appendix 2 (2025 JTA).
// Each representative 100-item block follows the six domain percentages exactly.
// Real exam: 125 scored + 15 unscored items in 120 minutes, scaled scoring.
// Practice: 100 scored items in 86 minutes, raw percentage with no scale conversion.
// Sources: tools/practice/nccptcpt/sources.md.
export const NCCPTCPT: ExamV2Config = {
  id: "nccptcpt",
  slug: "/nccpt-cpt",
  landingPath: "/nccpt-cpt-practice-test",
  name: "NCCPT Certified Personal Trainer Practice Test",
  shortName: "NCCPT-CPT",
  fullName: "NCCPT Certified Personal Trainer certification exam",
  tagline: "Six domain drills and two representative 100-question practice tests.",
  icon: "activity",
  theme: { brand: "308 45% 22%", brandDark: "308 45% 16%", brandLight: "308 45% 96%" },
  breakSeconds: 0,
  sections: [{
    key: "cpt", name: "Certified Personal Trainer", shortName: "CPT",
    modules: [{ module: 1, questionCount: 100, timeLimit: 86 * 60 }],
    directions: "100 original multiple-choice questions in 86 minutes. This shorter practice block follows the six domain weights. The real exam has 140 items in 120 minutes, including 15 unscored items. Your practice percentage is not an official scaled score or pass prediction.",
    scale: percentScale(100),
    domains: ["cptScience", "cptNutrition", "cptIntake", "cptProgram", "cptTechnique", "cptProfessional"],
  }],
  tests: [{ number: 1, name: "Practice Test 1" }, { number: 2, name: "Practice Test 2", heldOut: true }],
  domainLabels: {
    "cptScience": "Applied Science",
    "cptNutrition": "Nutrition",
    "cptIntake": "Intake and Ongoing Evaluation",
    "cptProgram": "Program Design and Implementation",
    "cptTechnique": "Exercise Technique and Instruction",
    "cptProfessional": "Professional Practice and Responsibility"
},
  drills: [
    {
        "key": "science",
        "name": "Applied Science",
        "section": "cpt",
        "domains": [
            "cptScience"
        ],
        "blurb": "Anatomy, muscle actions, movement planes, biomechanics and exercise physiology."
    },
    {
        "key": "nutrition",
        "name": "Nutrition",
        "section": "cpt",
        "domains": [
            "cptNutrition"
        ],
        "blurb": "Energy nutrients, food labels, hydration and nutrition scope of practice."
    },
    {
        "key": "intake",
        "name": "Intake and Ongoing Evaluation",
        "section": "cpt",
        "domains": [
            "cptIntake"
        ],
        "blurb": "Screening, goal setting, measurement procedures and repeatable assessments."
    },
    {
        "key": "program",
        "name": "Program Design and Implementation",
        "section": "cpt",
        "domains": [
            "cptProgram"
        ],
        "blurb": "Training principles, aerobic and resistance programming, progression and adaptation."
    },
    {
        "key": "technique",
        "name": "Exercise Technique and Instruction",
        "section": "cpt",
        "domains": [
            "cptTechnique"
        ],
        "blurb": "Exercise setup, movement corrections, instruction and equipment use."
    },
    {
        "key": "professional",
        "name": "Professional Practice and Responsibility",
        "section": "cpt",
        "domains": [
            "cptProfessional"
        ],
        "blurb": "Professional boundaries, ethics, records and client-service responsibilities."
    }
],
  composite: { name: "Percent correct", min: 0, max: 100, combine: overallPercent },
  defaultGoal: 80,
  goalChoices: [70, 75, 80, 85, 90],
  goalNotes: { 70: "70% study target", 75: "75% study target", 80: "80% study target", 85: "85% study target", 90: "90% study target" },
  testLength: "1 hr 26 min",
  copy: {
    completedTitle: "Practice steps complete",
    progressNote: "Six domain drills and two representative practice tests.",
    scoreLabel: "Practice percentage",
    heroSubs: [
      "Six drills and two practice tests. Start with Applied Science.",
      "Work through each domain and review the explanations.",
      "Take Practice Test 1 to check what you have learned.",
      "Use Practice Test 2 for questions outside the drills.",
      "Keep reviewing the topics you want to strengthen.",
    ],
    sourceLine: "Based on the current NCCPT outline and August 2026 manual. Original representative practice, not affiliated with NCCPT or ISSA.",
    scoreNote: "Percent correct only. NCCPT uses scaled scoring; its current manual does not publish a numeric passing cutoff or raw conversion. The 80% default is a study target, not an official pass rule.",
  },
};
