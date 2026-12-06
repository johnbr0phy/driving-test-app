import { ExamV2Config } from "../types";
import { percentScale, overallPercent } from "../scales";

// AWS Certified Solutions Architect - Professional SAP-C03 (in use from
// November 17, 2026; SAP-C02 was retired after November 16, 2026). 75 items
// (65 scored) in 180 minutes, multiple choice and multiple response, scaled
// 100 to 1000 with 750 to pass. Weighted to the SAP-C03 exam guide:
// Architecture Design and Implementation Built for the Cloud 25%, Security,
// Compliance, and Governance 25%, Cost-Optimized Architecture Design 15%,
// Resilience, Migration, and Business Continuity 15%, Operational Excellence
// and Automation 20% (19/19/11/11/15 per test). Domains 1 and 2 are split by
// task statement into drills so the dashboard has 10 steps: D1 7/6/6 (1.1
// cloud native, 1.2-1.3 AI and hybrid, 1.4-1.5 network and data), D2 10/9
// (2.1-2.2 identity and encryption, 2.3-2.5 governance, compliance and
// responsible AI). Sources: tools/awssap/sources.md.
const minutes = (n: number) => n * 60;

export const AWSSAP: ExamV2Config = {
  id: "awssap",
  slug: "/aws-solutions-architect-professional",
  landingPath: "/aws-solutions-architect-professional-practice-test",
  name: "AWS Solutions Architect Professional Practice Test",
  shortName: "AWS SAP",
  fullName: "AWS Certified Solutions Architect - Professional (SAP-C03) exam",
  tagline: "75 scenario questions in 180 minutes with multiple-response items, weighted to SAP-C03.",
  icon: "cloud",
  theme: { brand: "230 70% 54%", brandDark: "230 70% 40%", brandLight: "230 60% 96%" },
  breakSeconds: 0,
  sections: [
    {
      key: "sap",
      name: "Solutions Architect Professional SAP-C03",
      shortName: "SAP-C03",
      modules: [{ module: 1, questionCount: 75, timeLimit: minutes(180) }],
      directions: "75 scenario questions across the five SAP-C03 domains in 180 minutes. Multiple response items say how many to choose. Flag questions and come back to them.",
      scale: percentScale(75),
      domains: ["sapCloudNative", "sapAiHybrid", "sapNetworkData", "sapIdentity", "sapGovernance", "sapCost", "sapResilience", "sapOps"],
    },
  ],
  tests: [
    { number: 1, name: "Practice Test 1" },
    { number: 2, name: "Practice Test 2", heldOut: true },
  ],
  domainLabels: {
    sapCloudNative: "Cloud-Native Design",
    sapAiHybrid: "AI and Hybrid Integration",
    sapNetworkData: "Networks and Data",
    sapIdentity: "Identity and Encryption",
    sapGovernance: "Governance and Compliance",
    sapCost: "Cost Optimization",
    sapResilience: "Migration and Resilience",
    sapOps: "Operations and Automation",
  },
  drills: [
    { key: "cloudNative", name: "Cloud-Native Design", section: "sap", domains: ["sapCloudNative"], blurb: "Event-driven and serverless designs, durable workflows, containers, ingress and multi-tenant isolation." },
    { key: "aiHybrid", name: "AI and Hybrid Integration", section: "sap", domains: ["sapAiHybrid"], blurb: "Bedrock, RAG and agents, SageMaker AI endpoints, hybrid links, hybrid DNS and hybrid compute." },
    { key: "networkData", name: "Networks and Data", section: "sap", domains: ["sapNetworkData"], blurb: "Multi-VPC and inspection designs, global routing, data lakes, database choice and caching." },
    { key: "identity", name: "Identity and Encryption", section: "sap", domains: ["sapIdentity"], blurb: "Federation, least privilege across accounts, data perimeters, KMS, certificates and CloudHSM." },
    { key: "governance", name: "Governance and Compliance", section: "sap", domains: ["sapGovernance"], blurb: "Organizations and Control Tower, SCPs and RCPs, central logging, compliance and responsible AI." },
    { key: "cost", name: "Cost Optimization", section: "sap", domains: ["sapCost"], blurb: "Pricing models, data transfer, cost allocation and visibility, storage and database cost." },
    { key: "resilience", name: "Migration and Resilience", section: "sap", domains: ["sapResilience"], blurb: "Migration strategies, disaster recovery by RTO and RPO, backups, immutability and fault injection." },
    { key: "ops", name: "Operations and Automation", section: "sap", domains: ["sapOps"], blurb: "Infrastructure as code, CI/CD and DevSecOps, observability and automated recovery." },
  ],
  composite: { name: "Percent correct", min: 0, max: 100, combine: overallPercent },
  defaultGoal: 80,
  goalChoices: [75, 80, 85, 90],
  goalNotes: {
    75: "Close to the passing line",
    80: "A safe margin over 750",
    85: "Strong: ready to schedule",
    90: "Top band",
  },
  testLength: "3 hr",
  copy: {
    heroSubs: [
      "Eight drills and two practice tests. Start with Cloud-Native Design.",
      "Master each drill first.",
      "Take Practice Test 1 to see your score.",
      "Hit your goal on both practice tests.",
      "Goal hit. Book your Solutions Architect Professional exam.",
    ],
    sourceLine: "Weighted to the AWS Certified Solutions Architect - Professional (SAP-C03) exam guide. Service names and features as of December 2026. Not affiliated with Amazon Web Services.",
    scoreNote: "Percent correct. AWS reports a scaled score from 100 to 1000 with 750 to pass, which is not a fixed percent; aim for 80 percent here.",
  },
};
