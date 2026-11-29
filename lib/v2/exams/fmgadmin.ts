import { ExamV2Config } from "../types";
import { percentScale, overallPercent } from "../scales";

// Fortinet NSE 6 FortiManager 7.6 Administrator, current outline checked November 2026.
// Each 40-item test: Administration 7, Device manager 9, Policy and objects 10,
// Advanced configuration 5, Troubleshooting 9, within the five published ranges.
// Policy and objects is split into two disjoint drills. Matching is an editorial
// representation of drag-and-drop concepts, not a reproduction of the vendor interface.
// Sources: tools/practice/fmgadmin/sources.md.
export const FMGADMIN: ExamV2Config = {
  id: "fmgadmin",
  slug: "/fortimanager-administrator",
  landingPath: "/fortimanager-administrator-practice-test",
  name: "FortiManager Administrator Practice Test",
  shortName: "FortiManager Administrator",
  fullName: "Fortinet NSE 6 FortiManager 7.6 Administrator exam",
  tagline: "Six domain drills and two 40-question practice tests in 70 minutes each.",
  icon: "lock",
  theme: { brand: "241 70% 46%", brandDark: "241 70% 34%", brandLight: "241 65% 96%" },
  breakSeconds: 0,
  sections: [{
    key: "fmg", name: "FortiManager Administrator", shortName: "FortiManager",
    modules: [{ module: 1, questionCount: 40, timeLimit: 70 * 60 }],
    directions: "40 original questions in 70 minutes: 36 single-choice questions and four tap-based matching items. This editorial mix represents drag-and-drop concepts without reproducing the vendor interface or actual format mix. Each item earns credit only when fully correct. Your percentage and study goal are not an official passing score.",
    scale: percentScale(40),
    domains: ["fmgAdmin", "fmgDevices", "fmgPolicy", "fmgObjects", "fmgAdvanced", "fmgTrouble"],
  }],
  tests: [{ number: 1, name: "Practice Test 1" }, { number: 2, name: "Practice Test 2", heldOut: true }],
  domainLabels: {
    fmgAdmin: "Administration",
    fmgDevices: "Device manager",
    fmgPolicy: "Policy management",
    fmgObjects: "Objects and imports",
    fmgAdvanced: "Advanced configuration",
    fmgTrouble: "Troubleshooting",
  },
  drills: [
    { key: "administration", name: "Administration", section: "fmg", domains: ["fmgAdmin"], blurb: "Initial setup, ADOMs, administrator access, backups and workspace modes." },
    { key: "devices", name: "Device manager", section: "fmg", domains: ["fmgDevices"], blurb: "Device registration, provisioning, scripts and configuration revisions." },
    { key: "policy", name: "Policy management", section: "fmg", domains: ["fmgPolicy"], blurb: "Policy packages, targets, locks, workflow sessions and ADOM revisions." },
    { key: "objects", name: "Objects and imports", section: "fmg", domains: ["fmgObjects"], blurb: "Dynamic objects, interface mappings, policy imports and installations." },
    { key: "advanced", name: "Advanced configuration", section: "fmg", domains: ["fmgAdvanced"], blurb: "High availability, FortiGuard services and global policy management." },
    { key: "troubleshooting", name: "Troubleshooting", section: "fmg", domains: ["fmgTrouble"], blurb: "Connectivity, import and installation faults, databases and system resources." },
  ],
  composite: { name: "Percent correct", min: 0, max: 100, combine: overallPercent },
  defaultGoal: 70,
  goalChoices: [60, 65, 70, 75, 80, 85, 90],
  goalNotes: { 60: "60% study target", 65: "65% study target", 70: "70% study target", 75: "75% study target", 80: "80% study target", 85: "85% study target", 90: "90% study target" },
  testLength: "1 hr 10 min",
  copy: {
    completedTitle: "Practice steps complete",
    progressNote: "Six domain drills and two 40-question practice tests.",
    scoreLabel: "Practice percentage",
    heroSubs: [
      "Six drills and two practice tests. Start with Administration.",
      "Work through each domain and review the explanations.",
      "Take Practice Test 1 to check what you have learned.",
      "Use Practice Test 2 for questions outside the drills.",
      "Keep reviewing the topics you want to strengthen.",
    ],
    sourceLine: "Based on the current NSE 6 FortiManager Administrator outline, FortiManager 7.6.1 and FortiOS 7.6. Original practice, not affiliated with Fortinet.",
    scoreNote: "Percent correct with all-or-nothing credit per item. Fortinet reports pass or fail without a published numeric cutoff. The 70% default is an editorial study target, not an official pass rule or prediction.",
  },
};
